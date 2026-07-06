import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/layout/Layout';
import PageHeader from '../components/layout/PageHeader';

const FILTERS = [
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

export default function WeekendPage() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filtered = activeFilter === 'all' ? SPOTS : SPOTS.filter((s) => s.cat === activeFilter);

  return (
    <Layout>
      <PageHeader title={t.wk_p_title} subtitle={t.wk_p_sub} color="#159A60" />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px 64px' }}>
        {/* 필터 */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              style={{
                padding: '8px 18px',
                borderRadius: 999,
                border: activeFilter === f.value ? 'none' : '1px solid #E4E7EC',
                background: activeFilter === f.value ? '#159A60' : '#fff',
                color: activeFilter === f.value ? '#fff' : '#344054',
                fontWeight: activeFilter === f.value ? 700 : 500,
                fontSize: 14,
                cursor: 'pointer',
              }}
            >
              {t[f.key]}
            </button>
          ))}
        </div>

        {/* 스팟 그리드 */}
        <div
          className="spot-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}
        >
          {filtered.map((spot) => (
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
              {/* 이미지 영역 */}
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
                <p style={{ margin: '0 0 12px', fontSize: 13, color: '#667085', lineHeight: 1.6 }}>
                  {spot.desc}
                </p>
                <p style={{ margin: 0, fontSize: 12, color: '#98A2B3' }}>📍 {spot.addr}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .spot-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 580px) { .spot-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </Layout>
  );
}
