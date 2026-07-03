/**
 * check-links — 외부 공식 링크 월별 유효성 검사 Edge Function
 *
 * 실행 주기: 월 1회 (Supabase pg_cron 또는 수동 invoke)
 * 트리거 방법:
 *   supabase functions invoke check-links --no-verify-jwt
 *
 * 환경변수: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (자동 주입)
 *
 * 보안 참고:
 * - HEAD/GET 요청만 보내며 응답 본문은 읽지 않습니다.
 * - 외부 서버에 스팸 요청이 되지 않도록 각 요청 사이에 1초 지연을 둡니다.
 * - 점검 결과는 link_check_logs 테이블에 기록되고 external_resources.last_check_status를 업데이트합니다.
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const TIMEOUT_MS = 10_000;
const DELAY_BETWEEN_REQUESTS_MS = 1_000;

interface ResourceRow {
  id: string;
  slug: string;
  official_url: string;
}

async function checkUrl(url: string): Promise<{
  status: 'active' | 'broken' | 'redirected' | 'timeout';
  httpStatus: number | null;
  redirectUrl: string | null;
  responseTimeMs: number;
}> {
  const start = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      method: 'HEAD',
      redirect: 'manual',
      signal: controller.signal,
      headers: { 'User-Agent': 'DaejeonGlobalGuide-LinkChecker/1.0' },
    });
    clearTimeout(timer);
    const responseTimeMs = Date.now() - start;
    const httpStatus = res.status;

    if (httpStatus >= 200 && httpStatus < 300) {
      return { status: 'active', httpStatus, redirectUrl: null, responseTimeMs };
    }
    if (httpStatus >= 300 && httpStatus < 400) {
      const loc = res.headers.get('location');
      return { status: 'redirected', httpStatus, redirectUrl: loc, responseTimeMs };
    }
    return { status: 'broken', httpStatus, redirectUrl: null, responseTimeMs };
  } catch (err) {
    clearTimeout(timer);
    const isTimeout = (err as Error).name === 'AbortError';
    return {
      status: isTimeout ? 'timeout' : 'broken',
      httpStatus: null,
      redirectUrl: null,
      responseTimeMs: Date.now() - start,
    };
  }
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

Deno.serve(async (req) => {
  if (req.method !== 'POST' && req.method !== 'GET') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
  );

  // 활성화된 외부 리소스 목록 조회
  const { data: resources, error: fetchErr } = await supabase
    .from('external_resources')
    .select('id, slug, official_url')
    .eq('is_active', true)
    .order('display_order', { ascending: true });

  if (fetchErr) {
    return new Response(JSON.stringify({ error: fetchErr.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const results: { slug: string; status: string; httpStatus: number | null }[] = [];

  for (const resource of (resources as ResourceRow[]) ?? []) {
    const result = await checkUrl(resource.official_url);

    // 로그 기록
    await supabase.from('link_check_logs').insert({
      resource_id: resource.id,
      url: resource.official_url,
      http_status: result.httpStatus,
      check_status: result.status,
      redirect_url: result.redirectUrl,
      response_time_ms: result.responseTimeMs,
    });

    // 상태 업데이트
    await supabase
      .from('external_resources')
      .update({
        last_check_status: result.status,
        last_checked_at: new Date().toISOString(),
      })
      .eq('id', resource.id);

    results.push({ slug: resource.slug, status: result.status, httpStatus: result.httpStatus });

    // 요청 간격 유지 (서버 부담 최소화)
    await sleep(DELAY_BETWEEN_REQUESTS_MS);
  }

  const broken = results.filter((r) => r.status === 'broken' || r.status === 'timeout');

  return new Response(
    JSON.stringify({
      checked: results.length,
      broken: broken.length,
      results,
      checkedAt: new Date().toISOString(),
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    },
  );
});
