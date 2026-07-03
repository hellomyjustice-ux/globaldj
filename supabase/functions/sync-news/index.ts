/**
 * Supabase Edge Function: sync-news
 *
 * 대전시 공식 보도자료 목록을 크롤링하여 press_releases 테이블에 저장합니다.
 * Supabase Cron으로 10분마다 실행하세요.
 *
 * 환경변수:
 *   SUPABASE_URL              자동 주입
 *   SUPABASE_SERVICE_ROLE_KEY 자동 주입
 *
 * pg_cron 등록 예시 (Supabase SQL Editor):
 *   SELECT cron.schedule('sync-news', '*/10 * * * *',
 *     $$SELECT net.http_post(url:='https://<project>.supabase.co/functions/v1/sync-news',
 *       headers:='{"Authorization":"Bearer <anon-key>"}')$$);
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const BASE_URL = 'https://www.daejeon.go.kr';
const LIST_URL =
  `${BASE_URL}/drh/board/boardNormalList.do?boardId=normal_0189&menuSeq=1632`;

interface PressItem {
  externalId: string;
  title: string;
  department: string;
  publishedAt: string;
  sourceUrl: string;
}

function stripTags(s: string): string {
  return s.replace(/<[^>]+>/g, '').trim();
}

async function scrape(pageNo = 1): Promise<PressItem[]> {
  const url = `${LIST_URL}&pageNo=${pageNo}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'DaejeonGlobalGuide/1.0 (press-release-sync)' },
  });
  if (!res.ok) throw new Error(`Fetch failed: ${res.status} ${url}`);
  const html = await res.text();
  return parseHtml(html);
}

function parseHtml(html: string): PressItem[] {
  const items: PressItem[] = [];
  const rowRe = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
  const linkRe = /href=["']([^"'#][^"']*)["']/i;

  let rowMatch: RegExpExecArray | null;
  while ((rowMatch = rowRe.exec(html)) !== null) {
    const row = rowMatch[1];

    // 각 <td> 추출
    const cells: string[] = [];
    const rawCells: string[] = [];
    const tdRe = /<td[^>]*>([\s\S]*?)<\/td>/gi;
    let tdMatch: RegExpExecArray | null;
    while ((tdMatch = tdRe.exec(row)) !== null) {
      rawCells.push(tdMatch[1]);
      cells.push(stripTags(tdMatch[1]));
    }

    if (cells.length < 4) continue;
    const idStr = cells[0].replace(/\s/g, '');
    if (!idStr || isNaN(Number(idStr))) continue;

    // 두 번째 td에서 제목+링크 추출
    const titleRaw = rawCells[1] ?? '';
    const linkMatch = linkRe.exec(titleRaw);
    const href = linkMatch ? linkMatch[1].trim() : '';
    const title = cells[1] || '';
    if (!title) continue;

    const dept = cells[2] || '';
    const dateRaw = cells[cells.length - 1] || '';
    const published = dateRaw.replace(/\./g, '-').slice(0, 10);
    if (!published.match(/^\d{4}-\d{2}-\d{2}$/)) continue;

    const fullHref = href
      ? href.startsWith('http') ? href : `${BASE_URL}${href}`
      : LIST_URL;

    items.push({
      externalId: `daejeon_${idStr}`,
      title,
      department: dept,
      publishedAt: published,
      sourceUrl: fullHref,
    });
  }

  return items;
}

Deno.serve(async (req) => {
  if (req.method !== 'POST' && req.method !== 'GET') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    const items = await scrape(1);
    let upserted = 0;

    for (const item of items) {
      const { error } = await supabase.from('press_releases').upsert(
        {
          external_id: item.externalId,
          title: item.title,
          department: item.department,
          published_at: item.publishedAt,
          source_url: item.sourceUrl,
          is_active: true,
          last_synced_at: new Date().toISOString(),
        },
        { onConflict: 'external_id', ignoreDuplicates: false },
      );
      if (!error) upserted++;
    }

    return new Response(JSON.stringify({ ok: true, total: items.length, upserted }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: String(err) }), { status: 500 });
  }
});
