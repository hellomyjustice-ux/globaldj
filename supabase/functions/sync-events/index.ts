/**
 * Supabase Edge Function: sync-events
 *
 * TourAPI에서 대전 축제·행사 데이터를 가져와 events 테이블에 upsert합니다.
 * Supabase Cron (pg_cron)으로 1시간마다 실행하거나 수동으로 호출하세요.
 *
 * 환경변수:
 *   TOUR_API_SERVICE_KEY   한국관광공사 API 서비스 키 (data.go.kr에서 발급)
 *   SUPABASE_URL           자동 주입
 *   SUPABASE_SERVICE_ROLE_KEY 자동 주입
 *
 * pg_cron 등록 예시 (Supabase SQL Editor):
 *   SELECT cron.schedule('sync-events', '0 * * * *',
 *     $$SELECT net.http_post(url:='https://<project>.supabase.co/functions/v1/sync-events',
 *       headers:='{"Authorization":"Bearer <anon-key>"}')$$);
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SERVICE_KEY = Deno.env.get('TOUR_API_SERVICE_KEY') ?? '';
const BASE = 'https://apis.data.go.kr/B551011/KorService2';
const AREA_CODE = '3'; // 대전

interface FestivalItem {
  contentid: string;
  title: string;
  addr1?: string;
  addr2?: string;
  firstimage?: string;
  firstimage2?: string;
  mapx?: string;
  mapy?: string;
  tel?: string;
  eventstartdate: string;
  eventenddate: string;
  cpyrhtDivCd?: string;
}

function toDate(s: string) {
  return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;
}

function getDateRange() {
  const now = new Date();
  const start = new Date(now);
  start.setDate(now.getDate() - 1);
  const end = new Date(now);
  end.setDate(now.getDate() + 30);
  const fmt = (d: Date) => d.toISOString().split('T')[0].replace(/-/g, '');
  return { start: fmt(start), end: fmt(end) };
}

async function fetchFestivals(eventStartDate: string, eventEndDate: string): Promise<FestivalItem[]> {
  const params = new URLSearchParams({
    serviceKey: SERVICE_KEY,
    numOfRows: '50',
    pageNo: '1',
    MobileOS: 'ETC',
    MobileApp: 'DaejeonGlobalGuide',
    _type: 'json',
    areaCode: AREA_CODE,
    eventStartDate,
    eventEndDate,
  });

  const res = await fetch(`${BASE}/searchFestival2?${params}`);
  if (!res.ok) throw new Error(`TourAPI error: ${res.status}`);

  const json = await res.json();
  const items = json?.response?.body?.items?.item;
  if (!items) return [];
  return Array.isArray(items) ? items : [items];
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

    const { start, end } = getDateRange();
    const items = await fetchFestivals(start, end);

    let upserted = 0;
    for (const item of items) {
      const imageStatus = item.cpyrhtDivCd === 'A1' ? 'approved' : 'review_required';

      const { error } = await supabase.from('events').upsert(
        {
          external_id: `tourapi_${item.contentid}`,
          source: 'tourapi',
          title: item.title,
          event_start_date: toDate(item.eventstartdate),
          event_end_date: toDate(item.eventenddate),
          addr1: item.addr1 ?? null,
          addr2: item.addr2 ?? null,
          map_x: item.mapx ? parseFloat(item.mapx) : null,
          map_y: item.mapy ? parseFloat(item.mapy) : null,
          tel: item.tel ?? null,
          first_image: item.firstimage ?? null,
          first_image2: item.firstimage2 ?? null,
          cpyrht_div_cd: item.cpyrhtDivCd ?? null,
          image_status: imageStatus,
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
