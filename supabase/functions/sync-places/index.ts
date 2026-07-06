/**
 * Edge Function: sync-places
 * TourAPI areaBasedList2 에서 대전 관광지·문화시설·레포츠를 수집합니다.
 * 매주 월요일 11:00 KST (02:00 UTC) 에 pg_cron으로 자동 실행됩니다.
 *
 * 필요 환경변수 (Supabase Dashboard > Functions > sync-places > Secrets):
 *   TOUR_API_SERVICE_KEY   한국관광공사 API 키 (data.go.kr 무료 발급)
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const TOUR_BASE = 'https://apis.data.go.kr/B551011/KorService2/areaBasedList2';
const AREA_CODE = '3'; // 대전광역시

// TourAPI contentTypeId → 우리 카테고리 매핑
const TYPE_CATEGORY: Record<string, string> = {
  '12': 'nature',   // 관광지 (공원·산·호수 등)
  '14': 'culture',  // 문화시설 (박물관·미술관 등)
  '28': 'sports',   // 레포츠
};

interface TourItem {
  contentid: string;
  contenttypeid: string;
  title: string;
  addr1?: string;
  tel?: string;
  firstimage?: string;
  firstimage2?: string;
  mapx?: string;
  mapy?: string;
  cpyrhtDivCd?: string;
}

function imageStatus(cpyrht?: string): string {
  if (!cpyrht) return 'fallback';
  if (cpyrht === 'Type1' || cpyrht === 'Type3') return 'approved';
  return 'pending';
}

async function fetchByType(serviceKey: string, contentTypeId: string): Promise<TourItem[]> {
  const params = new URLSearchParams({
    serviceKey,
    numOfRows: '100',
    pageNo: '1',
    MobileOS: 'ETC',
    MobileApp: 'DaejeonGlobalGuide',
    _type: 'json',
    listYN: 'Y',
    arrange: 'Q',
    contentTypeId,
    areaCode: AREA_CODE,
  });

  const res = await fetch(`${TOUR_BASE}?${params}`, {
    headers: { 'User-Agent': 'DaejeonGlobalGuide/1.0' },
  });
  if (!res.ok) {
    console.warn(`TourAPI ${contentTypeId} failed: ${res.status}`);
    return [];
  }

  const json = await res.json();
  const raw = json?.response?.body?.items?.item ?? [];
  return Array.isArray(raw) ? raw : [raw];
}

Deno.serve(async (req) => {
  if (req.method !== 'POST' && req.method !== 'GET') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  const serviceKey = Deno.env.get('TOUR_API_SERVICE_KEY');
  if (!serviceKey) {
    return new Response(JSON.stringify({ ok: false, error: 'TOUR_API_SERVICE_KEY not set' }), {
      status: 500, headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    const counts = { fetched: 0, upserted: 0, errors: 0 };

    for (const [typeId, category] of Object.entries(TYPE_CATEGORY)) {
      const items = await fetchByType(serviceKey, typeId);
      counts.fetched += items.length;

      for (const item of items) {
        const imageUrl = item.firstimage || item.firstimage2 || null;

        const { error } = await supabase.from('places').upsert({
          external_id:     `tourapi_${item.contentid}`,
          source:          'tourapi',
          content_type_id: typeId,
          title:           item.title,
          addr:            item.addr1 || null,
          tel:             item.tel || null,
          image_url:       imageUrl,
          image_status:    imageStatus(item.cpyrhtDivCd),
          map_x:           item.mapx ? Number(item.mapx) : null,
          map_y:           item.mapy ? Number(item.mapy) : null,
          category,
          is_active:       true,
          last_synced_at:  new Date().toISOString(),
        }, { onConflict: 'external_id', ignoreDuplicates: false });

        if (error) { counts.errors++; console.error('upsert:', error.message); }
        else counts.upserted++;
      }
    }

    return new Response(JSON.stringify({ ok: true, ...counts }), {
      status: 200, headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('sync-places fatal:', err);
    return new Response(JSON.stringify({ ok: false, error: String(err) }), { status: 500 });
  }
});
