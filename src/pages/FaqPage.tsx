import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/layout/Layout';
import PageHero from '../components/layout/PageHero';
import { PAGE_HEROES } from '../data/pageHeroes';

const CAT_FILTERS = [
  { key: 'filter_all', value: 'all' },
  { key: 'faq_cat_visa', value: 'visa' },
  { key: 'faq_cat_living', value: 'living' },
  { key: 'faq_cat_medical', value: 'medical' },
  { key: 'faq_cat_transport', value: 'transport' },
] as const;

const FAQ_DATA = [
  { id: 1, cat: 'visa', qKey: 'faq_q1_q', aKey: 'faq_q1_a' },
  { id: 2, cat: 'visa', qKey: 'faq_q2_q', aKey: 'faq_q2_a' },
  { id: 3, cat: 'medical', qKey: 'faq_q3_q', aKey: 'faq_q3_a' },
  { id: 4, cat: 'transport', qKey: 'faq_q4_q', aKey: 'faq_q4_a' },
  { id: 5, cat: 'living', qKey: 'faq_q5_q', aKey: 'faq_q5_a' },
  { id: 6, cat: 'living', qKey: 'faq_q6_q', aKey: 'faq_q6_a' },
  { id: 7, cat: 'transport', qKey: 'faq_q7_q', aKey: 'faq_q7_a' },
  { id: 8, cat: 'visa', qKey: 'faq_q8_q', aKey: 'faq_q8_a' },
  { id: 9, cat: 'visa', qKey: 'faq_q9_q', aKey: 'faq_q9_a' },
  { id: 10, cat: 'medical', qKey: 'faq_q10_q', aKey: 'faq_q10_a' },
  { id: 11, cat: 'living', qKey: 'faq_q11_q', aKey: 'faq_q11_a' },
  { id: 12, cat: 'living', qKey: 'faq_q12_q', aKey: 'faq_q12_a' },
] as const;

export default function FaqPage() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [openId, setOpenId] = useState<number | null>(null);

  const filtered = activeFilter === 'all' ? FAQ_DATA : FAQ_DATA.filter((f) => f.cat === activeFilter);

  return (
    <Layout>
      <PageHero title={t.faq_p_title} subtitle={t.faq_p_sub} {...PAGE_HEROES.faq} />

      <div style={{ maxWidth: 820, margin: '0 auto', padding: '32px 24px 64px' }}>
        {/* 카테고리 필터 */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 36 }}>
          {CAT_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => { setActiveFilter(f.value); setOpenId(null); }}
              style={{
                padding: '8px 18px',
                borderRadius: 999,
                border: activeFilter === f.value ? 'none' : '1px solid #E4E7EC',
                background: activeFilter === f.value ? '#0F2B5B' : '#fff',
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

        {/* 아코디언 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                style={{
                  background: '#fff',
                  borderRadius: 14,
                  border: isOpen ? '1.5px solid #1E5FD8' : '1px solid #E4E7EC',
                  overflow: 'hidden',
                  boxShadow: isOpen ? '0 4px 16px rgba(30,95,216,.10)' : '0 1px 4px rgba(15,43,91,.04)',
                  transition: 'border .15s, box-shadow .15s',
                }}
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  style={{
                    width: '100%',
                    background: 'none',
                    border: 'none',
                    padding: '20px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 16,
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <span
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: isOpen ? '#1E5FD8' : '#172033',
                      lineHeight: 1.4,
                    }}
                  >
                    {t[item.qKey]}
                  </span>
                  <span
                    style={{
                      fontSize: 20,
                      color: isOpen ? '#1E5FD8' : '#98A2B3',
                      flexShrink: 0,
                      transform: isOpen ? 'rotate(45deg)' : 'rotate(0)',
                      transition: 'transform .2s',
                      display: 'inline-block',
                    }}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div
                    className="dgg-fade"
                    style={{
                      padding: '0 24px 22px',
                      fontSize: 14,
                      color: '#344054',
                      lineHeight: 1.75,
                      borderTop: '1px solid #F2F4F7',
                      paddingTop: 16,
                    }}
                  >
                    {t[item.aKey]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
