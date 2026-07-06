import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/layout/Layout';
import PageHero from '../components/layout/PageHero';
import { PAGE_HEROES } from '../data/pageHeroes';

type TabKey = 'transport' | 'medical' | 'housing' | 'trash' | 'public';

const TABS: { key: TabKey; labelKey: string; emoji: string }[] = [
  { key: 'transport', labelKey: 'living_tab_transport', emoji: '🚌' },
  { key: 'medical', labelKey: 'living_tab_medical', emoji: '🏥' },
  { key: 'housing', labelKey: 'living_tab_housing', emoji: '🏠' },
  { key: 'trash', labelKey: 'living_tab_trash', emoji: '♻️' },
  { key: 'public', labelKey: 'living_tab_public', emoji: '🏛️' },
];

interface InfoCard {
  titleKey: string;
  descKey: string;
  addrKey?: string;
  emoji: string;
  color: string;
  bg: string;
  slug?: string;       // → /living/[slug] 상세 페이지
  officialUrl?: string; // 공식 외부 사이트
}

type TabContent = Record<TabKey, InfoCard[]>;

const TAB_CONTENT: TabContent = {
  transport: [
    {
      titleKey: 'tr_bus_t', descKey: 'tr_bus_d', emoji: '🚌', color: '#1E5FD8', bg: 'rgba(30,95,216,.08)',
      slug: 'city-bus', officialUrl: 'https://www.livingindaejeon.or.kr/english/citybus',
    },
    {
      titleKey: 'tr_metro_t', descKey: 'tr_metro_d', emoji: '🚇', color: '#0F2B5B', bg: 'rgba(15,43,91,.08)',
      slug: 'subway', officialUrl: 'https://www.livingindaejeon.or.kr/english/subway',
    },
    {
      titleKey: 'tr_taxi_t', descKey: 'tr_taxi_d', emoji: '🚕', color: '#E8833A', bg: 'rgba(232,131,58,.10)',
    },
    {
      titleKey: 'tr_bike_t', descKey: 'tr_bike_d', emoji: '🚲', color: '#159A60', bg: 'rgba(21,154,96,.10)',
    },
  ],
  medical: [
    {
      titleKey: 'med_hosp_t', descKey: 'med_hosp_d', emoji: '🏥', color: '#E8443B', bg: 'rgba(232,68,59,.08)',
      slug: 'medical', officialUrl: 'https://www.livingindaejeon.or.kr/english/medicalservice',
    },
    {
      titleKey: 'med_clinic_t', descKey: 'med_clinic_d', emoji: '👨‍⚕️', color: '#1E5FD8', bg: 'rgba(30,95,216,.08)',
      slug: 'medical', officialUrl: 'https://www.e-gen.or.kr/english/main.do',
    },
    {
      titleKey: 'med_pharm_t', descKey: 'med_pharm_d', emoji: '💊', color: '#159A60', bg: 'rgba(21,154,96,.10)',
    },
    {
      titleKey: 'med_ins_t', descKey: 'med_ins_d', emoji: '🩺', color: '#0F2B5B', bg: 'rgba(15,43,91,.08)',
    },
  ],
  housing: [
    {
      titleKey: 'hs_search_t', descKey: 'hs_search_d', emoji: '🔍', color: '#1E5FD8', bg: 'rgba(30,95,216,.08)',
      slug: 'housing', officialUrl: 'https://www.livingindaejeon.or.kr/english/house',
    },
    {
      titleKey: 'hs_deposit_t', descKey: 'hs_deposit_d', emoji: '🏡', color: '#E8833A', bg: 'rgba(232,131,58,.10)',
      slug: 'housing', officialUrl: 'https://www.livingindaejeon.or.kr/english/house',
    },
    {
      titleKey: 'hs_register_t', descKey: 'hs_register_d', emoji: '📋', color: '#159A60', bg: 'rgba(21,154,96,.10)',
      slug: 'government-offices', officialUrl: 'https://www.livingindaejeon.or.kr/english/administrativeagencies',
    },
    {
      titleKey: 'lv_util_t', descKey: 'lv_util_d', emoji: '💡', color: '#D8931E', bg: 'rgba(216,147,30,.10)',
      slug: 'utilities', officialUrl: 'https://www.livingindaejeon.or.kr/english/eletricitygaswater',
    },
    {
      titleKey: 'lv_telecom_t', descKey: 'lv_telecom_d', emoji: '📱', color: '#7B5EA7', bg: 'rgba(123,94,167,.10)',
      slug: 'telecommunication', officialUrl: 'https://www.livingindaejeon.or.kr/english/communicationservice',
    },
    {
      titleKey: 'lv_banking_t', descKey: 'lv_banking_d', emoji: '🏦', color: '#1E5FD8', bg: 'rgba(30,95,216,.08)',
      slug: 'banking', officialUrl: 'https://www.livingindaejeon.or.kr/english/banking',
    },
  ],
  trash: [
    {
      titleKey: 'trash_sep_t', descKey: 'trash_sep_d', emoji: '🗑️', color: '#159A60', bg: 'rgba(21,154,96,.10)',
      slug: 'waste-recycling', officialUrl: 'https://www.livingindaejeon.or.kr/english/recycling',
    },
    {
      titleKey: 'trash_recycle_t', descKey: 'trash_recycle_d', emoji: '♻️', color: '#1E5FD8', bg: 'rgba(30,95,216,.08)',
      slug: 'waste-recycling', officialUrl: 'https://www.livingindaejeon.or.kr/english/recycling',
    },
    {
      titleKey: 'trash_food_t', descKey: 'trash_food_d', emoji: '🌿', color: '#E8833A', bg: 'rgba(232,131,58,.10)',
      slug: 'waste-recycling', officialUrl: 'https://www.livingindaejeon.or.kr/english/recycling',
    },
    {
      titleKey: 'trash_large_t', descKey: 'trash_large_d', emoji: '📦', color: '#0F2B5B', bg: 'rgba(15,43,91,.08)',
    },
  ],
  public: [
    {
      titleKey: 'pub_immig_t', descKey: 'pub_immig_d', addrKey: 'pub_immig_a', emoji: '🛂', color: '#1E5FD8', bg: 'rgba(30,95,216,.08)',
      slug: 'government-offices', officialUrl: 'https://www.livingindaejeon.or.kr/english/administrativeagencies',
    },
    {
      titleKey: 'pub_support_t', descKey: 'pub_support_d', addrKey: 'pub_support_a', emoji: '🤝', color: '#159A60', bg: 'rgba(21,154,96,.10)',
      slug: 'foreigner-support', officialUrl: 'https://www.dic.or.kr/en/main/',
    },
    {
      titleKey: 'pub_city_t', descKey: 'pub_city_d', addrKey: 'pub_city_a', emoji: '🏛️', color: '#0F2B5B', bg: 'rgba(15,43,91,.08)',
      slug: 'government-offices', officialUrl: 'https://www.livingindaejeon.or.kr/english/administrativeagencies',
    },
    {
      titleKey: 'lv_edu_t', descKey: 'lv_edu_d', emoji: '🇰🇷', color: '#1E5FD8', bg: 'rgba(30,95,216,.08)',
      slug: 'korean-education', officialUrl: 'https://www.livingindaejeon.or.kr/english/koreaneducation',
    },
    {
      titleKey: 'lv_employ_t', descKey: 'lv_employ_d', emoji: '💼', color: '#D8931E', bg: 'rgba(216,147,30,.10)',
      slug: 'employment', officialUrl: 'https://www.livingindaejeon.or.kr/english/employment1',
    },
    {
      titleKey: 'lv_emergency_t', descKey: 'lv_emergency_d', emoji: '🚨', color: '#E8443B', bg: 'rgba(232,68,59,.08)',
      slug: 'emergency-public-services', officialUrl: 'https://www.livingindaejeon.or.kr/english/publicfacilities',
    },
  ],
};

export default function LivingPage() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabKey>('transport');

  const cards = TAB_CONTENT[activeTab];
  const hero = PAGE_HEROES.living;

  const lv = (key: string, fallback: string) => (t as Record<string, string>)[key] ?? fallback;

  return (
    <Layout>
      <PageHero
        title={t.living_p_title}
        subtitle={t.living_p_sub}
        {...hero}
      />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px 64px' }}>
        {/* 탭 */}
        <div
          className="living-tabs"
          style={{
            display: 'flex',
            gap: 4,
            marginBottom: 36,
            background: '#F5F7FA',
            borderRadius: 14,
            padding: 6,
          }}
        >
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                flex: 1,
                padding: '10px 8px',
                borderRadius: 10,
                border: 'none',
                background: activeTab === tab.key ? '#fff' : 'transparent',
                color: activeTab === tab.key ? '#172033' : '#667085',
                fontWeight: activeTab === tab.key ? 700 : 500,
                fontSize: 14,
                cursor: 'pointer',
                boxShadow: activeTab === tab.key ? '0 2px 8px rgba(15,43,91,.10)' : 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
                transition: 'all .15s',
              }}
            >
              <span style={{ fontSize: 20 }}>{tab.emoji}</span>
              <span>{t[tab.labelKey as keyof typeof t]}</span>
            </button>
          ))}
        </div>

        {/* 카드 그리드 */}
        <div
          className="living-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 20,
          }}
        >
          {cards.map((card) => (
            <div
              key={card.titleKey}
              style={{
                background: '#fff',
                borderRadius: 16,
                padding: '24px 26px',
                border: '1px solid #E4E7EC',
                boxShadow: '0 2px 8px rgba(15,43,91,.04)',
                display: 'flex',
                flexDirection: 'column',
                gap: 0,
              }}
            >
              <div style={{ display: 'flex', gap: 18, flex: 1 }}>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 12,
                    background: card.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 24,
                    flexShrink: 0,
                  }}
                >
                  {card.emoji}
                </div>
                <div style={{ flex: 1 }}>
                  <h3
                    style={{
                      margin: '0 0 8px',
                      fontSize: 16,
                      fontWeight: 700,
                      color: card.color,
                    }}
                  >
                    {t[card.titleKey as keyof typeof t]}
                  </h3>
                  <p
                    style={{
                      margin: '0 0 6px',
                      fontSize: 14,
                      color: '#344054',
                      lineHeight: 1.65,
                    }}
                  >
                    {t[card.descKey as keyof typeof t]}
                  </p>
                  {card.addrKey && (
                    <p style={{ margin: 0, fontSize: 12, color: '#667085' }}>
                      📍 {t[card.addrKey as keyof typeof t]}
                    </p>
                  )}
                </div>
              </div>

              {/* 듀얼 버튼 - 공식 링크가 있는 카드에만 표시 */}
              {(card.slug || card.officialUrl) && (
                <div
                  style={{
                    display: 'flex',
                    gap: 8,
                    marginTop: 16,
                    paddingTop: 16,
                    borderTop: '1px solid #F2F4F7',
                  }}
                >
                  {card.slug && (
                    <Link
                      to={`/living/${card.slug}`}
                      style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: 40,
                        borderRadius: 10,
                        border: `1.5px solid ${card.color}`,
                        background: 'transparent',
                        color: card.color,
                        fontSize: 13,
                        fontWeight: 700,
                        textDecoration: 'none',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {lv('lv_detail_btn', '쉽게 보기')}
                    </Link>
                  )}
                  {card.officialUrl && (
                    <a
                      href={card.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        flex: card.slug ? 1.5 : 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: 40,
                        borderRadius: 10,
                        border: 'none',
                        background: card.color,
                        color: '#fff',
                        fontSize: 13,
                        fontWeight: 700,
                        textDecoration: 'none',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        gap: 4,
                      }}
                    >
                      {lv('lv_official_btn', '공식 사이트에서 확인 ↗')}
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .living-tabs { flex-wrap: wrap; }
          .living-tabs button { flex: 1 1 calc(33% - 4px); min-width: 80px; }
          .living-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Layout>
  );
}
