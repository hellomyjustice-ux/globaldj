import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/layout/Layout';
import PageHero from '../components/layout/PageHero';
import { PAGE_HEROES } from '../data/pageHeroes';
import { getPlaces, type PlaceItem } from '../services/places';
import { getRestaurants, type RestaurantItem } from '../services/restaurants';

// ── 카테고리 메타 (이미지 없을 때 fallback) ──────────────────────
const SPOT_META: Record<string, { emoji: string; gradient: string; color: string; bg: string }> = {
  nature:  { emoji: '🌿', gradient: 'linear-gradient(135deg,#cfe0d6,#e9f2ec)', color: '#159A60', bg: 'rgba(21,154,96,.10)' },
  culture: { emoji: '🏛️', gradient: 'linear-gradient(135deg,#d9d3ee,#efeaf7)', color: '#7B5EA7', bg: 'rgba(123,94,167,.10)' },
  family:  { emoji: '🎪', gradient: 'linear-gradient(135deg,#fde8cc,#fdf3e7)', color: '#E8833A', bg: 'rgba(232,131,58,.12)' },
  drive:   { emoji: '🚗', gradient: 'linear-gradient(135deg,#cddcf0,#e8eff7)', color: '#1E5FD8', bg: 'rgba(30,95,216,.10)' },
  sports:  { emoji: '⛳', gradient: 'linear-gradient(135deg,#cfe0d6,#dff0e8)', color: '#159A60', bg: 'rgba(21,154,96,.10)' },
};

const FOOD_META: Record<string, { emoji: string; label: string; color: string; bg: string; gradient: string }> = {
  korean:   { emoji: '🍖', label: '한식',  color: '#E8443B', bg: 'rgba(232,68,59,.10)',   gradient: 'linear-gradient(135deg,#f5d8d8,#f9e8e8)' },
  chinese:  { emoji: '🥟', label: '중식',  color: '#E8833A', bg: 'rgba(232,131,58,.12)',  gradient: 'linear-gradient(135deg,#fde8cc,#fdf3e7)' },
  japanese: { emoji: '🍜', label: '일식',  color: '#D8931E', bg: 'rgba(216,147,30,.12)',  gradient: 'linear-gradient(135deg,#faecd8,#fdf3e7)' },
  western:  { emoji: '🍕', label: '양식',  color: '#1E5FD8', bg: 'rgba(30,95,216,.10)',   gradient: 'linear-gradient(135deg,#cddcf0,#e8eff7)' },
  cafe:     { emoji: '☕', label: '카페',  color: '#159A60', bg: 'rgba(21,154,96,.10)',   gradient: 'linear-gradient(135deg,#cfe0d6,#e9f2ec)' },
};

// ── 정적 fallback 데이터 (API 키 미설정 시 표시) ────────────────
const SPOTS_FALLBACK = [
  { id: 1, cat: 'nature',  emoji: '🌿', tagKey: 'wk_cat_nature',       name: '한빛탑 & 엑스포시민광장', desc: '대전 엑스포과학공원의 상징인 한빛탑과 넓은 광장을 산책하기 좋은 코스.', addr: '유성구 대덕대로 480' },
  { id: 2, cat: 'drive',   emoji: '🚗', tagKey: 'wk_cat_drive',        name: '대청호 오백리길',         desc: '대청호 주변을 따라 이어지는 드라이브 코스. 호수 전망과 함께 힐링 드라이브를 즐길 수 있습니다.', addr: '동구 대청로 일대' },
  { id: 3, cat: 'family',  emoji: '🔬', tagKey: 'wk_cat_family',       name: '국립중앙과학관',          desc: '아이와 함께하기 좋은 과학 체험 공간.', addr: '유성구 대덕대로 481' },
  { id: 4, cat: 'nature',  emoji: '🏔️', tagKey: 'wk_cat_nature',       name: '보문산 등산 코스',        desc: '대전 시내 중심에 위치한 보문산.', addr: '중구 보문산공원로' },
  { id: 5, cat: 'culture', emoji: '🍞', tagKey: 'wk_cat_culture_art',  name: '성심당 & 원도심 투어',    desc: '대전의 명물 빵집 성심당과 근처 원도심 골목 투어.', addr: '중구 대종로 480번길 15' },
  { id: 6, cat: 'family',  emoji: '🎪', tagKey: 'wk_cat_family',       name: '오월드 테마파크',         desc: '동물원·식물원·놀이시설을 갖춘 복합 테마파크.', addr: '중구 사정공원로 70' },
];

const RESTAURANTS_FALLBACK = [
  { id: 1, cat: 'korean',   emoji: '🍖', name: '성심당 본점',        cuisine: '한식·빵',   addr: '중구 대종로 480번길 15', desc: '대전의 명물 빵집. 튀김소보로와 부추빵이 유명합니다.' },
  { id: 2, cat: 'korean',   emoji: '🥩', name: '우리집갈비',         cuisine: '한식·갈비', addr: '서구 둔산로 일대',       desc: '외국인도 즐기기 좋은 한국식 갈비 전문점.' },
  { id: 3, cat: 'chinese',  emoji: '🥟', name: '대전 중화루',        cuisine: '중식',      addr: '중구 은행동 일대',       desc: '정통 중국 가정식 요리를 맛볼 수 있는 식당.' },
  { id: 4, cat: 'japanese', emoji: '🍜', name: '하카타 라멘 대전점', cuisine: '일식·라멘', addr: '유성구 봉명동 일대',     desc: '진한 돈코츠 육수의 정통 하카타 라멘 전문점.' },
  { id: 5, cat: 'western',  emoji: '🍕', name: '피자마루 은행점',    cuisine: '양식·피자', addr: '중구 은행동 일대',       desc: '도우부터 수제로 만드는 정통 이탈리안 피자.' },
  { id: 6, cat: 'cafe',     emoji: '☕', name: '둔산동 스페셜티 카페', cuisine: '카페',    addr: '서구 둔산동 카페거리',   desc: '스페셜티 커피와 디저트를 즐길 수 있는 감성 카페.' },
];

const SPOT_FILTERS  = [
  { key: 'filter_all',         value: 'all' },
  { key: 'wk_cat_nature',      value: 'nature' },
  { key: 'wk_cat_drive',       value: 'drive' },
  { key: 'wk_cat_family',      value: 'family' },
  { key: 'wk_cat_culture_art', value: 'culture' },
] as const;

const FOOD_FILTERS = [
  { key: 'filter_all',      value: 'all'      },
  { key: 'food_cat_korean', value: 'korean'   },
  { key: 'food_cat_chinese', value: 'chinese' },
  { key: 'food_cat_japanese', value: 'japanese'},
  { key: 'food_cat_western', value: 'western' },
  { key: 'food_cat_cafe',   value: 'cafe'     },
] as const;

type PlacesTab = 'spots' | 'food';

const cardStyle: React.CSSProperties = {
  background: '#fff',
  borderRadius: 16,
  overflow: 'hidden',
  border: '1px solid #E4E7EC',
  boxShadow: '0 2px 8px rgba(15,43,91,.06)',
  transition: 'transform .15s, box-shadow .15s',
};

// 이미지 영역 — 실제 이미지 있으면 표시, 없으면 그라디언트+이모지
function PlaceImage({ url, alt, gradient, emoji }: { url: string | null; alt: string; gradient: string; emoji: string }) {
  const [err, setErr] = useState(false);
  return (
    <div style={{ height: 160, overflow: 'hidden', background: gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {url && !err ? (
        <img
          src={url} alt={alt}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          onError={() => setErr(true)}
        />
      ) : (
        <span style={{ fontSize: 48 }}>{emoji}</span>
      )}
    </div>
  );
}

export default function PlacesPage() {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const initialTab: PlacesTab = searchParams.get('tab') === 'food' ? 'food' : 'spots';

  const [mainTab, setMainTab]       = useState<PlacesTab>(initialTab);
  const [spotFilter, setSpotFilter] = useState('all');
  const [foodFilter, setFoodFilter] = useState('all');

  const [livePlaces,      setLivePlaces]      = useState<PlaceItem[] | null>(null);
  const [liveRestaurants, setLiveRestaurants] = useState<RestaurantItem[] | null>(null);

  // 관광지 로드
  useEffect(() => {
    let cancelled = false;
    getPlaces(60).then((data) => {
      if (!cancelled && data.length > 0) setLivePlaces(data);
    }).catch(() => {});
    return () => { cancelled = true; };
  }, []);

  // 맛집 로드
  useEffect(() => {
    let cancelled = false;
    getRestaurants(60).then((data) => {
      if (!cancelled && data.length > 0) setLiveRestaurants(data);
    }).catch(() => {});
    return () => { cancelled = true; };
  }, []);

  // ── 필터 적용 ────────────────────────────────────────────────
  const filteredSpots = livePlaces
    ? (spotFilter === 'all' ? livePlaces : livePlaces.filter((p) => p.category === spotFilter))
    : (spotFilter === 'all' ? SPOTS_FALLBACK : SPOTS_FALLBACK.filter((s) => s.cat === spotFilter));

  const filteredFood = liveRestaurants
    ? (foodFilter === 'all' ? liveRestaurants : liveRestaurants.filter((r) => r.category === foodFilter))
    : (foodFilter === 'all' ? RESTAURANTS_FALLBACK : RESTAURANTS_FALLBACK.filter((r) => r.cat === foodFilter));

  const hero = PAGE_HEROES.places;

  // ── 필터 버튼 공통 렌더 ──────────────────────────────────────
  const FilterBtn = ({ label, active, activeColor, onClick }: { label: string; active: boolean; activeColor: string; onClick: () => void }) => (
    <button onClick={onClick} style={{
      padding: '8px 18px', borderRadius: 999, fontSize: 14, cursor: 'pointer',
      border: active ? 'none' : '1px solid #E4E7EC',
      background: active ? activeColor : '#fff',
      color: active ? '#fff' : '#344054',
      fontWeight: active ? 700 : 500,
    }}>
      {label}
    </button>
  );

  return (
    <Layout>
      <PageHero
        title={t.places_p_title ?? '가볼 만한 곳'}
        subtitle={t.places_p_sub ?? '대전에서 즐길 수 있는 명소와 맛집을 탐색하세요'}
        {...hero}
      />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px 72px' }}>

        {/* 메인 탭 */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 36, background: '#F5F7FA', borderRadius: 16, padding: 6 }}>
          {(['spots', 'food'] as PlacesTab[]).map((tab) => (
            <button key={tab} onClick={() => setMainTab(tab)} style={{
              flex: 1, height: 48, border: 'none', borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: 'pointer',
              background: mainTab === tab ? (tab === 'spots' ? '#159A60' : '#E8833A') : 'transparent',
              color: mainTab === tab ? '#fff' : '#667085',
              transition: 'background .15s, color .15s',
            }}>
              {tab === 'spots' ? (t.places_tab_spots ?? '이번 주말 가볼 곳') : (t.places_tab_food ?? '맛집 & 카페')}
            </button>
          ))}
        </div>

        {/* ── 가볼 곳 탭 ──────────────────────────────────────── */}
        {mainTab === 'spots' && (
          <>
            {livePlaces && (
              <p style={{ margin: '0 0 16px', fontSize: 12, color: '#98A2B3' }}>
                한국관광공사 TourAPI · 총 {livePlaces.length}곳
              </p>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
              {SPOT_FILTERS.map((f) => (
                <FilterBtn
                  key={f.value} label={t[f.key as keyof typeof t] as string}
                  active={spotFilter === f.value} activeColor="#159A60"
                  onClick={() => setSpotFilter(f.value)}
                />
              ))}
            </div>

            <div className="spot-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
              {livePlaces
                ? (filteredSpots as PlaceItem[]).map((item) => {
                    const meta = SPOT_META[item.category] ?? SPOT_META.culture;
                    return (
                      <div key={item.id} className="btn" style={cardStyle}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(15,43,91,.12)'; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(15,43,91,.06)'; }}
                      >
                        <PlaceImage url={item.image_url} alt={item.title} gradient={meta.gradient} emoji={meta.emoji} />
                        <div style={{ padding: '18px 20px 22px' }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 10px', borderRadius: 999, background: meta.bg, color: meta.color, fontSize: 12, fontWeight: 700, marginBottom: 10 }}>
                            {t[`wk_cat_${item.category}` as keyof typeof t] ?? item.category}
                          </span>
                          <h3 style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 700, color: '#172033', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {item.title}
                          </h3>
                          {item.addr && (
                            <p style={{ margin: 0, fontSize: 12, color: '#98A2B3' }}>📍 {item.addr}</p>
                          )}
                        </div>
                      </div>
                    );
                  })
                : (filteredSpots as typeof SPOTS_FALLBACK).map((spot) => {
                    const meta = SPOT_META[spot.cat] ?? SPOT_META.culture;
                    return (
                      <div key={spot.id} className="btn" style={cardStyle}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(15,43,91,.12)'; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(15,43,91,.06)'; }}
                      >
                        <div style={{ height: 160, background: meta.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48 }}>
                          {spot.emoji}
                        </div>
                        <div style={{ padding: '18px 20px 22px' }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 10px', borderRadius: 999, background: meta.bg, color: meta.color, fontSize: 12, fontWeight: 700, marginBottom: 10 }}>
                            {t[spot.tagKey as keyof typeof t]}
                          </span>
                          <h3 style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 700, color: '#172033' }}>{spot.name}</h3>
                          <p style={{ margin: '0 0 10px', fontSize: 13, color: '#667085', lineHeight: 1.6 }}>{spot.desc}</p>
                          <p style={{ margin: 0, fontSize: 12, color: '#98A2B3' }}>📍 {spot.addr}</p>
                        </div>
                      </div>
                    );
                  })}
            </div>
          </>
        )}

        {/* ── 맛집 & 카페 탭 ────────────────────────────────────── */}
        {mainTab === 'food' && (
          <>
            {liveRestaurants && (
              <p style={{ margin: '0 0 16px', fontSize: 12, color: '#98A2B3' }}>
                TourAPI · 카카오 로컬 · Google Places 통합 · 총 {liveRestaurants.length}곳
              </p>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
              {FOOD_FILTERS.map((f) => (
                <FilterBtn
                  key={f.value} label={t[f.key as keyof typeof t] as string}
                  active={foodFilter === f.value} activeColor="#E8833A"
                  onClick={() => setFoodFilter(f.value)}
                />
              ))}
            </div>

            <div className="food-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
              {liveRestaurants
                ? (filteredFood as RestaurantItem[]).map((item) => {
                    const meta = FOOD_META[item.category] ?? FOOD_META.korean;
                    const linkHref = item.place_url || (item.map_x && item.map_y ? `https://map.kakao.com/link/map/${item.name},${item.map_y},${item.map_x}` : undefined);
                    const Wrapper = linkHref ? 'a' : 'div';
                    return (
                      <Wrapper key={item.id} {...(linkHref ? { href: linkHref, target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="btn" style={{ ...cardStyle, textDecoration: 'none', display: 'block' }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(15,43,91,.12)'; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(15,43,91,.06)'; }}
                      >
                        <PlaceImage url={item.image_url} alt={item.name} gradient={meta.gradient} emoji={meta.emoji} />
                        <div style={{ padding: '16px 18px 20px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                            <span style={{ padding: '2px 8px', borderRadius: 999, background: meta.bg, color: meta.color, fontSize: 11, fontWeight: 700 }}>
                              {meta.label}
                            </span>
                            {item.is_daejeon_taste && (
                              <span style={{ fontSize: 11, fontWeight: 700, color: '#E8443B' }}>🏅 대전의 맛</span>
                            )}
                          </div>
                          <h3 style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 700, color: '#172033', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {item.name}
                          </h3>
                          {item.addr && (
                            <p style={{ margin: 0, fontSize: 12, color: '#98A2B3' }}>📍 {item.addr}</p>
                          )}
                          {item.phone && (
                            <p style={{ margin: '4px 0 0', fontSize: 12, color: '#98A2B3' }}>📞 {item.phone}</p>
                          )}
                        </div>
                      </Wrapper>
                    );
                  })
                : (filteredFood as typeof RESTAURANTS_FALLBACK).map((r) => {
                    const meta = FOOD_META[r.cat] ?? FOOD_META.korean;
                    return (
                      <div key={r.id} className="btn" style={cardStyle}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(15,43,91,.12)'; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(15,43,91,.06)'; }}
                      >
                        <div style={{ height: 160, background: meta.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48 }}>
                          {meta.emoji}
                        </div>
                        <div style={{ padding: '16px 18px 20px' }}>
                          <span style={{ padding: '2px 8px', borderRadius: 999, background: meta.bg, color: meta.color, fontSize: 11, fontWeight: 700 }}>
                            {r.cuisine}
                          </span>
                          <h3 style={{ margin: '8px 0 6px', fontSize: 16, fontWeight: 700, color: '#172033' }}>{r.name}</h3>
                          <p style={{ margin: '0 0 8px', fontSize: 13, color: '#667085', lineHeight: 1.55 }}>{r.desc}</p>
                          <p style={{ margin: 0, fontSize: 12, color: '#98A2B3' }}>📍 {r.addr}</p>
                        </div>
                      </div>
                    );
                  })}
            </div>
          </>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) { .spot-grid, .food-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 580px) { .spot-grid, .food-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </Layout>
  );
}
