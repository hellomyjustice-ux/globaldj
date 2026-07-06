/**
 * Edge Function: sync-restaurants
 * TourAPI(음식점) + Kakao Local API + Google Places API 조합으로
 * 대전 맛집·카페를 수집합니다.
 * 매주 화요일 11:00 KST (02:00 UTC) 에 pg_cron으로 자동 실행됩니다.
 *
 * 필요 환경변수 (Supabase Dashboard > Functions > sync-restaurants > Secrets):
 *   TOUR_API_SERVICE_KEY    한국관광공사 API 키 (필수 — 이미지 소스)
 *   KAKAO_REST_API_KEY      카카오 REST API 키 (선택 — 맛집 목록 보완)
 *   GOOGLE_PLACES_API_KEY   구글 장소 API 키   (선택 — 글로벌 맛집 보완)
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const TOUR_BASE   = 'https://apis.data.go.kr/B551011/KorService2/areaBasedList2';
const KAKAO_URL   = 'https://dapi.kakao.com/v2/local/search/keyword.json';
const GOOGLE_URL  = 'https://maps.googleapis.com/maps/api/place/textsearch/json';
const AREA_CODE   = '3'; // 대전

// ── 카테고리 분류 ──────────────────────────────────────────────
function kakaoCategory(name: string): string {
  if (/카페|커피|디저트|베이커리|빵/.test(name)) return 'cafe';
  if (/일식|라멘|스시|돈부리|우동/.test(name))  return 'japanese';
  if (/중식|중국|마라|딤섬/.test(name))          return 'chinese';
  if (/양식|이탈리|피자|파스타|버거|스테이크/.test(name)) return 'western';
  return 'korean';
}

function googleCategory(types: string[]): string {
  if (types.includes('cafe') || types.includes('bakery')) return 'cafe';
  if (types.includes('bar')) return 'western';
  return 'korean';
}

// ── TourAPI 음식점 수집 (contentTypeId=39) ─────────────────────
async function fetchTourFood(serviceKey: string) {
  const params = new URLSearchParams({
    serviceKey, numOfRows: '100', pageNo: '1',
    MobileOS: 'ETC', MobileApp: 'DaejeonGlobalGuide',
    _type: 'json', listYN: 'Y', arrange: 'Q',
    contentTypeId: '39', areaCode: AREA_CODE,
  });
  const res = await fetch(`${TOUR_BASE}?${params}`);
  if (!res.ok) return [];
  const json = await res.json();
  const raw = json?.response?.body?.items?.item ?? [];
  return Array.isArray(raw) ? raw : [raw];
}

// ── Kakao Local API 수집 ───────────────────────────────────────
async function fetchKakao(kakaoKey: string, query: string, groupCode: string, page = 1) {
  const params = new URLSearchParams({ query, category_group_code: groupCode, size: '45', page: String(page) });
  const res = await fetch(`${KAKAO_URL}?${params}`, {
    headers: { Authorization: `KakaoAK ${kakaoKey}` },
  });
  if (!res.ok) return { docs: [], isEnd: true };
  const json = await res.json();
  return { docs: json.documents ?? [], isEnd: json.meta?.is_end ?? true };
}

async function fetchAllKakao(kakaoKey: string, query: string, groupCode: string) {
  const all: unknown[] = [];
  for (let page = 1; page <= 3; page++) { // 최대 3페이지 (45×3=135건)
    const { docs, isEnd } = await fetchKakao(kakaoKey, query, groupCode, page);
    all.push(...docs);
    if (isEnd) break;
  }
  return all as Array<{
    id: string; place_name: string; category_name: string;
    category_group_code: string; phone: string;
    road_address_name: string; address_name: string;
    x: string; y: string; place_url: string;
  }>;
}

// ── Google Places API 수집 ─────────────────────────────────────
async function fetchGoogle(apiKey: string, query: string) {
  const params = new URLSearchParams({ query, key: apiKey, language: 'ko' });
  const res = await fetch(`${GOOGLE_URL}?${params}`);
  if (!res.ok) return [];
  const json = await res.json();
  return (json.results ?? []) as Array<{
    place_id: string; name: string; formatted_address: string;
    geometry: { location: { lat: number; lng: number } };
    types: string[]; photos?: Array<{ photo_reference: string }>;
    url?: string;
  }>;
}

function googlePhotoUrl(ref: string, apiKey: string): string {
  return `https://maps.googleapis.com/maps/api/place/photo?maxwidth=800&photo_reference=${ref}&key=${apiKey}`;
}

// ── Edge Function 진입점 ──────────────────────────────────────
Deno.serve(async (req) => {
  if (req.method !== 'POST' && req.method !== 'GET') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  const tourKey   = Deno.env.get('TOUR_API_SERVICE_KEY');
  const kakaoKey  = Deno.env.get('KAKAO_REST_API_KEY');
  const googleKey = Deno.env.get('GOOGLE_PLACES_API_KEY');

  if (!tourKey && !kakaoKey && !googleKey) {
    return new Response(JSON.stringify({ ok: false, error: 'No API keys configured' }), { status: 500 });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );
    const counts = { tourapi: 0, kakao: 0, google: 0, upserted: 0, errors: 0 };

    // 1. TourAPI 음식점 — 이미지 있음
    if (tourKey) {
      const items = await fetchTourFood(tourKey);
      counts.tourapi = items.length;
      for (const item of items) {
        const imageUrl = item.firstimage || item.firstimage2 || null;
        const { error } = await supabase.from('restaurants').upsert({
          external_id:    `tourapi_${item.contentid}`,
          source:         'tourapi',
          name:           item.title,
          category:       'korean',
          addr:           item.addr1 || null,
          phone:          item.tel || null,
          image_url:      imageUrl,
          map_x:          item.mapx ? Number(item.mapx) : null,
          map_y:          item.mapy ? Number(item.mapy) : null,
          is_active:      true,
          last_synced_at: new Date().toISOString(),
        }, { onConflict: 'external_id', ignoreDuplicates: false });
        if (error) counts.errors++; else counts.upserted++;
      }
    }

    // 2. Kakao Local — 음식점(FD6) + 카페(CE7)
    if (kakaoKey) {
      const [foods, cafes] = await Promise.all([
        fetchAllKakao(kakaoKey, '대전 맛집', 'FD6'),
        fetchAllKakao(kakaoKey, '대전 카페', 'CE7'),
      ]);
      counts.kakao = foods.length + cafes.length;

      for (const item of [...foods, ...cafes]) {
        const isCafe = item.category_group_code === 'CE7';
        const { error } = await supabase.from('restaurants').upsert({
          external_id:    `kakao_${item.id}`,
          source:         'kakao',
          name:           item.place_name,
          category:       isCafe ? 'cafe' : kakaoCategory(item.category_name ?? ''),
          addr:           item.road_address_name || item.address_name || null,
          phone:          item.phone || null,
          image_url:      null, // Kakao Local은 이미지 미제공
          map_x:          item.x ? Number(item.x) : null,
          map_y:          item.y ? Number(item.y) : null,
          place_url:      item.place_url || null,
          is_active:      true,
          last_synced_at: new Date().toISOString(),
        }, { onConflict: 'external_id', ignoreDuplicates: false });
        if (error) counts.errors++; else counts.upserted++;
      }
    }

    // 3. Google Places — 외국계·글로벌 음식점 보완
    if (googleKey) {
      const results = await fetchGoogle(googleKey, 'restaurants in Daejeon Korea');
      counts.google = results.length;

      for (const item of results) {
        const photoRef = item.photos?.[0]?.photo_reference;
        const imageUrl = photoRef ? googlePhotoUrl(photoRef, googleKey) : null;

        const { error } = await supabase.from('restaurants').upsert({
          external_id:    `google_${item.place_id}`,
          source:         'google',
          name:           item.name,
          category:       googleCategory(item.types),
          addr:           item.formatted_address || null,
          image_url:      imageUrl,
          map_x:          item.geometry?.location?.lng ?? null,
          map_y:          item.geometry?.location?.lat ?? null,
          place_url:      item.url || null,
          is_active:      true,
          last_synced_at: new Date().toISOString(),
        }, { onConflict: 'external_id', ignoreDuplicates: false });
        if (error) counts.errors++; else counts.upserted++;
      }
    }

    return new Response(JSON.stringify({ ok: true, ...counts }), {
      status: 200, headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('sync-restaurants fatal:', err);
    return new Response(JSON.stringify({ ok: false, error: String(err) }), { status: 500 });
  }
});
