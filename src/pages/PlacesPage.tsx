import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/layout/Layout';
import PageHero from '../components/layout/PageHero';
import { PAGE_HEROES } from '../data/pageHeroes';

const SPOT_FILTERS = [
  { key: 'filter_all', value: 'all' },
  { key: 'wk_cat_nature', value: 'nature' },
  { key: 'wk_cat_drive', value: 'drive' },
  { key: 'wk_cat_family', value: 'family' },
  { key: 'wk_cat_culture_art', value: 'culture' },
] as const;

const SPOTS = [
  { id: 1, cat: 'nature', emoji: '🌿', tagKey: 'wk_cat_nature', name: '한빛탑 & 엑스포시민광장', desc: '대전 엑스포과학공원의 상징인 한빛탑과 넓은 광장을 산책하기 좋은 코스. 봄·가을에 특히 아름답습니다.', addr: '대전광역시 유성구 대덕대로 480', color: '#159A60', bg: 'rgba(21,154,96,.10)', gradient: 'linear-gradient(135deg,#cfe0d6,#e9f2ec)' },
  { id: 2, cat: 'drive', emoji: '🚗', tagKey: 'wk_cat_drive', name: '대청호 오백리길', desc: '대청호 주변을 따라 이어지는 드라이브 코스. 호수 전망과 함께 힐링 드라이브를 즐길 수 있습니다.', addr: '대전광역시 동구 대청로 일대', color: '#1E5FD8', bg: 'rgba(30,95,216,.10)', gradient: 'linear-gradient(135deg,#cddcf0,#e8eff7)' },
  { id: 3, cat: 'family', emoji: '🔬', tagKey: 'wk_cat_family', name: '국립중앙과학관', desc: '아이와 함께하기 좋은 과학 체험 공간. 자연·과학·기술 관련 전시가 풍성하게 마련되어 있습니다.', addr: '대전광역시 유성구 대덕대로 481', color: '#E8833A', bg: 'rgba(232,131,58,.12)', gradient: 'linear-gradient(135deg,#fde8cc,#fdf3e7)' },
  { id: 4, cat: 'nature', emoji: '🏔️', tagKey: 'wk_cat_nature', name: '보문산 등산 코스', desc: '대전 시내 중심에 위치한 보문산. 다양한 난이도의 등산로가 있어 가볍게 즐길 수 있습니다.', addr: '대전광역시 중구 보문산공원로', color: '#159A60', bg: 'rgba(21,154,96,.10)', gradient: 'linear-gradient(135deg,#cfe0d6,#dff0e8)' },
  { id: 5, cat: 'culture', emoji: '🍞', tagKey: 'wk_cat_culture_art', name: '성심당 본점 & 원도심 투어', desc: '대전의 명물 빵집 성심당에서 튀김소보로를 맛보고, 근처 원도심 골목 투어를 즐겨보세요.', addr: '대전광역시 중구 대종로 480번길 15', color: '#D8931E', bg: 'rgba(216,147,30,.12)', gradient: 'linear-gradient(135deg,#fde8cc,#faeede)' },
  { id: 6, cat: 'family', emoji: '🎪', tagKey: 'wk_cat_family', name: '오월드(O-World) 테마파크', desc: '동물원·식물원·놀이시설을 갖춘 복합 테마파크. 가족 나들이 장소로 인기가 많습니다.', addr: '대전광역시 중구 사정공원로 70', color: '#E8833A', bg: 'rgba(232,131,58,.12)', gradient: 'linear-gradient(135deg,#fde8cc,#fdf2e8)' },
  { id: 7, cat: 'drive', emoji: '🌊', tagKey: 'wk_cat_drive', name: '계룡산 드라이브', desc: '국립공원 계룡산 자락을 따라 드라이브 코스. 계절별로 다른 풍경을 선물합니다.', addr: '충청남도 공주시 계룡면 (대전 인근)', color: '#1E5FD8', bg: 'rgba(30,95,216,.10)', gradient: 'linear-gradient(135deg,#cddcf0,#dceaf7)' },
  { id: 8, cat: 'culture', emoji: '☕', tagKey: 'wk_cat_culture_art', name: '둔산동 카페거리', desc: '개성 있는 카페와 디저트숍이 밀집한 거리. 인스타 감성 카페부터 조용한 북카페까지 다양합니다.', addr: '대전광역시 서구 둔산동 일대', color: '#D8931E', bg: 'rgba(216,147,30,.12)', gradient: 'linear-gradient(135deg,#d9d3ee,#eae5f5)' },
  { id: 9, cat: 'nature', emoji: '🌸', tagKey: 'wk_cat_nature', name: '갑천 자연공원 산책로', desc: '갑천을 따라 이어지는 산책로. 자전거 라이딩과 조깅에 최적화되어 있으며 벚꽃 명소로도 유명합니다.', addr: '대전광역시 서구 갑천로 일대', color: '#159A60', bg: 'rgba(21,154,96,.10)', gradient: 'linear-gradient(135deg,#cfe0d6,#e4f1ea)' },
];

const FOOD_FILTERS = [
  { key: 'filter_all', value: 'all' },
  { key: 'food_cat_korean', value: 'korean' },
  { key: 'food_cat_chinese', value: 'chinese' },
  { key: 'food_cat_japanese', value: 'japanese' },
  { key: 'food_cat_western', value: 'western' },
  { key: 'food_cat_cafe', value: 'cafe' },
] as const;

const RESTAURANTS = [
  { id: 1, cat: 'korean', emoji: '🍖', name: '성심당 본점', cuisine: '한식·빵', addr: '중구 대종로 480번길 15', hours: '08:00 - 22:00', open: true, color: '#E8443B', bg: 'rgba(232,68,59,.10)', desc: '대전의 명물 빵집. 튀김소보로와 부추빵이 유명하며 외국인 관광객도 반드시 들르는 필수 명소입니다.' },
  { id: 2, cat: 'korean', emoji: '🥩', name: '우리집갈비', cuisine: '한식·갈비', addr: '서구 둔산로 일대', hours: '11:30 - 22:00', open: true, color: '#E8443B', bg: 'rgba(232,68,59,.10)', desc: '외국인도 즐기기 좋은 한국식 갈비 전문점. 직원들이 영어로 소통 가능하며 고기 굽는 것도 도와줍니다.' },
  { id: 3, cat: 'chinese', emoji: '🥟', name: '대전 중화루', cuisine: '중식', addr: '중구 은행동 일대', hours: '11:00 - 21:00', open: true, color: '#E8833A', bg: 'rgba(232,131,58,.12)', desc: '정통 중국 가정식 요리를 맛볼 수 있는 식당. 중국인 운영 식당으로 현지 맛을 그대로 느낄 수 있습니다.' },
  { id: 4, cat: 'japanese', emoji: '🍜', name: '하카타 라멘 대전점', cuisine: '일식·라멘', addr: '유성구 봉명동 일대', hours: '11:00 - 22:00', open: true, color: '#D8931E', bg: 'rgba(216,147,30,.12)', desc: '진한 돈코츠 육수의 정통 하카타 라멘 전문점. 일본인 요리사가 직접 운영하여 본고장 맛을 자랑합니다.' },
  { id: 5, cat: 'western', emoji: '🍕', name: '피자마루 은행점', cuisine: '양식·피자', addr: '중구 은행동 일대', hours: '12:00 - 22:00', open: true, color: '#1E5FD8', bg: 'rgba(30,95,216,.10)', desc: '도우부터 수제로 만드는 정통 이탈리안 피자. 다양한 메뉴에 채식 옵션도 제공합니다.' },
  { id: 6, cat: 'cafe', emoji: '☕', name: '둔산동 스페셜티 카페', cuisine: '카페', addr: '서구 둔산동 카페거리', hours: '09:00 - 22:00', open: true, color: '#159A60', bg: 'rgba(21,154,96,.10)', desc: '스페셜티 커피와 디저트를 즐길 수 있는 감성 카페. 외국인 방문객도 편안하게 이용 가능합니다.' },
  { id: 7, cat: 'korean', emoji: '🍣', name: '대전 한정식 궁', cuisine: '한식·한정식', addr: '서구 월평동 일대', hours: '12:00 - 21:00', open: false, color: '#E8443B', bg: 'rgba(232,68,59,.10)', desc: '전통 한정식으로 한국 음식 문화를 경험할 수 있습니다. 예약 필수이며 다국어 메뉴판을 제공합니다.' },
  { id: 8, cat: 'japanese', emoji: '🍱', name: '스시 오마카세 대전', cuisine: '일식·스시', addr: '서구 둔산동 일대', hours: '12:00 - 22:00', open: true, color: '#D8931E', bg: 'rgba(216,147,30,.12)', desc: '신선한 해산물로 만든 오마카세 코스 요리. 소규모 운영으로 예약 후 방문을 권장합니다.' },
  { id: 9, cat: 'western', emoji: '🍔', name: '버거비 대전', cuisine: '양식·버거', addr: '유성구 봉명동 일대', hours: '11:00 - 22:00', open: true, color: '#1E5FD8', bg: 'rgba(30,95,216,.10)', desc: '수제 패티와 신선한 재료로 만든 프리미엄 버거. 영어 메뉴판이 있어 외국인도 편리하게 주문 가능합니다.' },
  { id: 10, cat: 'cafe', emoji: '🧁', name: '대전 베이커리 카페 모리', cuisine: '카페·베이커리', addr: '중구 선화동 일대', hours: '08:00 - 21:00', open: true, color: '#159A60', bg: 'rgba(21,154,96,.10)', desc: '매일 직접 구운 빵과 케이크를 판매하는 베이커리 카페. 아늑한 분위기로 현지인들에게도 사랑받습니다.' },
  { id: 11, cat: 'chinese', emoji: '🫕', name: '마라탕 대전 본점', cuisine: '중식·마라탕', addr: '유성구 관평동 일대', hours: '11:00 - 22:00', open: true, color: '#E8833A', bg: 'rgba(232,131,58,.12)', desc: '중국 본토 스타일의 마라탕 전문점. 맵기를 조절할 수 있어 처음 마라탕에 도전하는 분들에게도 추천합니다.' },
  { id: 12, cat: 'western', emoji: '🥗', name: '대전 샐러드 팩토리', cuisine: '양식·샐러드', addr: '서구 갈마동 일대', hours: '10:00 - 21:00', open: true, color: '#1E5FD8', bg: 'rgba(30,95,216,.10)', desc: '건강한 식재료로 만드는 신선한 샐러드 전문점. 채식주의자와 글루텐 프리 옵션도 제공합니다.' },
];

type PlacesTab = 'spots' | 'food';

const tabBtnBase: React.CSSProperties = {
  flex: 1,
  height: 48,
  border: 'none',
  borderRadius: 12,
  fontSize: 15,
  fontWeight: 700,
  cursor: 'pointer',
  transition: 'background .15s, color .15s',
};

export default function PlacesPage() {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const initialTab: PlacesTab = searchParams.get('tab') === 'food' ? 'food' : 'spots';
  const [mainTab, setMainTab] = useState<PlacesTab>(initialTab);
  const [spotFilter, setSpotFilter] = useState<string>('all');
  const [foodFilter, setFoodFilter] = useState<string>('all');

  const filteredSpots = spotFilter === 'all' ? SPOTS : SPOTS.filter((s) => s.cat === spotFilter);
  const filteredFood = foodFilter === 'all' ? RESTAURANTS : RESTAURANTS.filter((r) => r.cat === foodFilter);
  const hero = PAGE_HEROES.places;

  return (
    <Layout>
      <PageHero
        title={t.places_p_title ?? '가볼 만한 곳'}
        subtitle={t.places_p_sub ?? '대전에서 즐길 수 있는 명소와 맛집을 탐색하세요'}
        {...hero}
      />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px 72px' }}>
        {/* Main tab switcher */}
        <div
          style={{
            display: 'flex',
            gap: 8,
            marginBottom: 36,
            background: '#F5F7FA',
            borderRadius: 16,
            padding: 6,
          }}
        >
          <button
            style={{
              ...tabBtnBase,
              background: mainTab === 'spots' ? '#159A60' : 'transparent',
              color: mainTab === 'spots' ? '#fff' : '#667085',
            }}
            onClick={() => setMainTab('spots')}
          >
            {t.places_tab_spots ?? '이번 주말 가볼 곳'}
          </button>
          <button
            style={{
              ...tabBtnBase,
              background: mainTab === 'food' ? '#E8833A' : 'transparent',
              color: mainTab === 'food' ? '#fff' : '#667085',
            }}
            onClick={() => setMainTab('food')}
          >
            {t.places_tab_food ?? '맛집 & 카페'}
          </button>
        </div>

        {/* ── 가볼 곳 ─────────────────────────────────────── */}
        {mainTab === 'spots' && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
              {SPOT_FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setSpotFilter(f.value)}
                  style={{
                    padding: '8px 18px',
                    borderRadius: 999,
                    border: spotFilter === f.value ? 'none' : '1px solid #E4E7EC',
                    background: spotFilter === f.value ? '#159A60' : '#fff',
                    color: spotFilter === f.value ? '#fff' : '#344054',
                    fontWeight: spotFilter === f.value ? 700 : 500,
                    fontSize: 14,
                    cursor: 'pointer',
                  }}
                >
                  {t[f.key]}
                </button>
              ))}
            </div>

            <div
              className="spot-grid"
              style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}
            >
              {filteredSpots.map((spot) => (
                <div
                  key={spot.id}
                  className="btn"
                  style={{
                    background: '#fff',
                    borderRadius: 16,
                    overflow: 'hidden',
                    border: '1px solid #E4E7EC',
                    boxShadow: '0 2px 8px rgba(15,43,91,.06)',
                    cursor: 'pointer',
                    transition: 'transform .15s, box-shadow .15s',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(15,43,91,.12)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = '';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(15,43,91,.06)';
                  }}
                >
                  <div
                    style={{
                      height: 150,
                      background: spot.gradient,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 48,
                    }}
                  >
                    {spot.emoji}
                  </div>
                  <div style={{ padding: '18px 20px 22px' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        padding: '3px 10px',
                        borderRadius: 999,
                        background: spot.bg,
                        color: spot.color,
                        fontSize: 12,
                        fontWeight: 700,
                        marginBottom: 10,
                      }}
                    >
                      {t[spot.tagKey as keyof typeof t]}
                    </span>
                    <h3 style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 700, color: '#172033' }}>
                      {spot.name}
                    </h3>
                    <p style={{ margin: '0 0 10px', fontSize: 13, color: '#667085', lineHeight: 1.6 }}>
                      {spot.desc}
                    </p>
                    <p style={{ margin: 0, fontSize: 12, color: '#98A2B3' }}>📍 {spot.addr}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── 맛집 & 카페 ───────────────────────────────────── */}
        {mainTab === 'food' && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
              {FOOD_FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setFoodFilter(f.value)}
                  style={{
                    padding: '8px 18px',
                    borderRadius: 999,
                    border: foodFilter === f.value ? 'none' : '1px solid #E4E7EC',
                    background: foodFilter === f.value ? '#E8833A' : '#fff',
                    color: foodFilter === f.value ? '#fff' : '#344054',
                    fontWeight: foodFilter === f.value ? 700 : 500,
                    fontSize: 14,
                    cursor: 'pointer',
                  }}
                >
                  {t[f.key]}
                </button>
              ))}
            </div>

            <div
              className="food-grid"
              style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}
            >
              {filteredFood.map((r) => (
                <div
                  key={r.id}
                  className="btn"
                  style={{
                    background: '#fff',
                    borderRadius: 16,
                    overflow: 'hidden',
                    border: '1px solid #E4E7EC',
                    boxShadow: '0 2px 8px rgba(15,43,91,.06)',
                    cursor: 'pointer',
                    transition: 'transform .15s, box-shadow .15s',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(15,43,91,.12)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = '';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(15,43,91,.06)';
                  }}
                >
                  <div
                    style={{
                      height: 120,
                      background: r.bg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 48,
                    }}
                  >
                    {r.emoji}
                  </div>
                  <div style={{ padding: '16px 18px 20px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 8,
                      }}
                    >
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: 999,
                          background: r.bg,
                          color: r.color,
                          fontSize: 11,
                          fontWeight: 700,
                        }}
                      >
                        {r.cuisine}
                      </span>
                      <span
                        style={{ fontSize: 11, fontWeight: 700, color: r.open ? '#159A60' : '#98A2B3' }}
                      >
                        {r.open ? t.food_open : t.food_closed}
                      </span>
                    </div>
                    <h3 style={{ margin: '0 0 6px', fontSize: 16, fontWeight: 700, color: '#172033' }}>
                      {r.name}
                    </h3>
                    <p style={{ margin: '0 0 10px', fontSize: 13, color: '#667085', lineHeight: 1.55 }}>
                      {r.desc}
                    </p>
                    <div style={{ fontSize: 12, color: '#98A2B3', lineHeight: 1.8 }}>
                      <div>📍 {r.addr}</div>
                      <div>🕐 {r.hours}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .spot-grid, .food-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 580px) {
          .spot-grid, .food-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Layout>
  );
}
