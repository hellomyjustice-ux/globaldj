import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/layout/Layout';
import PageHeader from '../components/layout/PageHeader';

const FILTERS = [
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
  { id: 6, cat: 'cafe', emoji: '☕', name: '둔산동 블루보틀 스타일 카페', cuisine: '카페', addr: '서구 둔산동 카페거리', hours: '09:00 - 22:00', open: true, color: '#159A60', bg: 'rgba(21,154,96,.10)', desc: '스페셜티 커피와 디저트를 즐길 수 있는 감성 카페. 외국인 방문객도 편안하게 이용 가능합니다.' },
  { id: 7, cat: 'korean', emoji: '🍣', name: '대전 한정식 궁', cuisine: '한식·한정식', addr: '서구 월평동 일대', hours: '12:00 - 21:00', open: false, color: '#E8443B', bg: 'rgba(232,68,59,.10)', desc: '전통 한정식으로 한국 음식 문화를 경험할 수 있습니다. 예약 필수이며 다국어 메뉴판을 제공합니다.' },
  { id: 8, cat: 'japanese', emoji: '🍱', name: '스시 오마카세 대전', cuisine: '일식·스시', addr: '서구 둔산동 일대', hours: '12:00 - 22:00', open: true, color: '#D8931E', bg: 'rgba(216,147,30,.12)', desc: '신선한 해산물로 만든 오마카세 코스 요리. 소규모 운영으로 예약 후 방문을 권장합니다.' },
  { id: 9, cat: 'western', emoji: '🍔', name: '버거비 대전', cuisine: '양식·버거', addr: '유성구 봉명동 일대', hours: '11:00 - 22:00', open: true, color: '#1E5FD8', bg: 'rgba(30,95,216,.10)', desc: '수제 패티와 신선한 재료로 만든 프리미엄 버거. 영어 메뉴판이 있어 외국인도 편리하게 주문 가능합니다.' },
  { id: 10, cat: 'cafe', emoji: '🧁', name: '대전 베이커리 카페 모리', cuisine: '카페·베이커리', addr: '중구 선화동 일대', hours: '08:00 - 21:00', open: true, color: '#159A60', bg: 'rgba(21,154,96,.10)', desc: '매일 직접 구운 빵과 케이크를 판매하는 베이커리 카페. 아늑한 분위기로 현지인들에게도 사랑받습니다.' },
  { id: 11, cat: 'chinese', emoji: '🫕', name: '마라탕 대전 본점', cuisine: '중식·마라탕', addr: '유성구 관평동 일대', hours: '11:00 - 22:00', open: true, color: '#E8833A', bg: 'rgba(232,131,58,.12)', desc: '중국 본토 스타일의 마라탕 전문점. 맵기를 조절할 수 있어 처음 마라탕에 도전하는 분들에게도 추천합니다.' },
  { id: 12, cat: 'western', emoji: '🥗', name: '대전 샐러드 팩토리', cuisine: '양식·샐러드', addr: '서구 갈마동 일대', hours: '10:00 - 21:00', open: true, color: '#1E5FD8', bg: 'rgba(30,95,216,.10)', desc: '건강한 식재료로 만드는 신선한 샐러드 전문점. 채식주의자와 글루텐 프리 옵션도 제공합니다.' },
];

export default function FoodPage() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filtered = activeFilter === 'all' ? RESTAURANTS : RESTAURANTS.filter((r) => r.cat === activeFilter);

  return (
    <Layout>
      <PageHeader title={t.food_p_title} subtitle={t.food_p_sub} color="#E8833A" />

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
                background: activeFilter === f.value ? '#E8833A' : '#fff',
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

        {/* 레스토랑 그리드 */}
        <div
          className="food-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}
        >
          {filtered.map((r) => (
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
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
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
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: r.open ? '#159A60' : '#98A2B3',
                    }}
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
      </div>

      <style>{`
        @media (max-width: 900px) { .food-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 580px) { .food-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </Layout>
  );
}
