import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/layout/Layout';
import PageHero from '../components/layout/PageHero';
import { PAGE_HEROES } from '../data/pageHeroes';
import ConsultModal from '../components/consult/ConsultModal';

const VISA_TYPES = [
  { codeKey: 'visa_d4_t', descKey: 'visa_d4_d', code: 'D-4', color: '#1E5FD8', bg: 'rgba(30,95,216,.08)' },
  { codeKey: 'visa_d2_t', descKey: 'visa_d2_d', code: 'D-2', color: '#0F2B5B', bg: 'rgba(15,43,91,.08)' },
  { codeKey: 'visa_e7_t', descKey: 'visa_e7_d', code: 'E-7', color: '#E8833A', bg: 'rgba(232,131,58,.10)' },
  { codeKey: 'visa_f6_t', descKey: 'visa_f6_d', code: 'F-6', color: '#E8443B', bg: 'rgba(232,68,59,.08)' },
  { codeKey: 'visa_f4_t', descKey: 'visa_f4_d', code: 'F-4', color: '#D8931E', bg: 'rgba(216,147,30,.10)' },
  { codeKey: 'visa_f5_t', descKey: 'visa_f5_d', code: 'F-5', color: '#159A60', bg: 'rgba(21,154,96,.10)' },
] as const;

const STEPS = [
  { numKey: 'visa_step1', descKey: 'visa_step1_d', num: '01' },
  { numKey: 'visa_step2', descKey: 'visa_step2_d', num: '02' },
  { numKey: 'visa_step3', descKey: 'visa_step3_d', num: '03' },
  { numKey: 'visa_step4', descKey: 'visa_step4_d', num: '04' },
] as const;

export default function VisaPage() {
  const { t } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <Layout>
      <PageHero title={t.visa_p_title} subtitle={t.visa_p_sub} {...PAGE_HEROES.visa} />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '48px 24px 64px' }}>
        {/* 비자 종류 섹션 */}
        <section style={{ marginBottom: 56 }}>
          <h2 style={{ margin: '0 0 28px', fontSize: 22, fontWeight: 800, color: '#172033' }}>
            {t.visa_types_t}
          </h2>
          <div
            className="visa-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}
          >
            {VISA_TYPES.map((v) => (
              <div
                key={v.code}
                style={{
                  background: '#fff',
                  borderRadius: 16,
                  padding: '22px 24px',
                  border: '1px solid #E4E7EC',
                  boxShadow: '0 2px 8px rgba(15,43,91,.04)',
                }}
              >
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '6px 14px',
                    borderRadius: 8,
                    background: v.bg,
                    color: v.color,
                    fontSize: 15,
                    fontWeight: 800,
                    marginBottom: 12,
                  }}
                >
                  {v.code}
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: 15, fontWeight: 700, color: '#172033' }}>
                  {t[v.codeKey]}
                </h3>
                <p style={{ margin: 0, fontSize: 13, color: '#667085', lineHeight: 1.6 }}>
                  {t[v.descKey]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 체류 연장 절차 */}
        <section style={{ marginBottom: 56 }}>
          <h2 style={{ margin: '0 0 28px', fontSize: 22, fontWeight: 800, color: '#172033' }}>
            {t.visa_process_t}
          </h2>
          <div
            className="steps-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}
          >
            {STEPS.map((step, i) => (
              <div
                key={step.num}
                style={{
                  background: '#fff',
                  borderRadius: 14,
                  padding: '22px 20px',
                  border: '1px solid #E4E7EC',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 900,
                    color: i === 0 ? '#1E5FD8' : '#E4E7EC',
                    marginBottom: 8,
                    lineHeight: 1,
                  }}
                >
                  {step.num}
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: 14, fontWeight: 700, color: '#172033' }}>
                  {t[step.numKey]}
                </h3>
                <p style={{ margin: 0, fontSize: 13, color: '#667085', lineHeight: 1.6 }}>
                  {t[step.descKey]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 공식 서비스 링크 */}
        <section style={{ marginBottom: 56 }}>
          <h2 style={{ margin: '0 0 8px', fontSize: 22, fontWeight: 800, color: '#172033' }}>
            {(t as Record<string, string>)['visa_official_t'] ?? '비자 · 체류 공식 서비스'}
          </h2>
          <p style={{ margin: '0 0 24px', fontSize: 15, color: '#667085', lineHeight: 1.6 }}>
            {(t as Record<string, string>)['visa_official_d'] ?? '하이코리아와 출입국·외국인정책본부에서 직접 신청하고 확인하세요.'}
          </p>
          <div
            className="official-links-grid"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }}
          >
            <a
              href="https://www.hikorea.go.kr/cvlapply/CvlApplyMngntMain.pt"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '22px 24px',
                borderRadius: 16,
                border: '1.5px solid #1E5FD8',
                background: 'rgba(30,95,216,.04)',
                textDecoration: 'none',
                transition: 'background .15s',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(30,95,216,.10)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(30,95,216,.04)'; }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 12,
                  background: 'rgba(30,95,216,.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 26,
                  flexShrink: 0,
                }}
              >
                🌐
              </div>
              <div>
                <p style={{ margin: '0 0 4px', fontSize: 16, fontWeight: 800, color: '#1E5FD8' }}>
                  {(t as Record<string, string>)['visa_hikorea'] ?? '하이코리아 방문예약'}
                </p>
                <p style={{ margin: 0, fontSize: 13, color: '#667085' }}>hikorea.go.kr</p>
              </div>
              <span style={{ marginLeft: 'auto', fontSize: 18, color: '#1E5FD8', flexShrink: 0 }}>↗</span>
            </a>

            <a
              href="https://www.immigration.go.kr/immigration/index.do"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '22px 24px',
                borderRadius: 16,
                border: '1.5px solid #0F2B5B',
                background: 'rgba(15,43,91,.04)',
                textDecoration: 'none',
                transition: 'background .15s',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(15,43,91,.10)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(15,43,91,.04)'; }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 12,
                  background: 'rgba(15,43,91,.10)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 26,
                  flexShrink: 0,
                }}
              >
                🏛️
              </div>
              <div>
                <p style={{ margin: '0 0 4px', fontSize: 16, fontWeight: 800, color: '#0F2B5B' }}>
                  {(t as Record<string, string>)['visa_immig_main'] ?? '출입국·외국인정책본부'}
                </p>
                <p style={{ margin: 0, fontSize: 13, color: '#667085' }}>immigration.go.kr</p>
              </div>
              <span style={{ marginLeft: 'auto', fontSize: 18, color: '#0F2B5B', flexShrink: 0 }}>↗</span>
            </a>
          </div>
        </section>

        {/* CTA 배너 */}
        <section
          style={{
            background: 'linear-gradient(135deg, #0F2B5B 0%, #1E5FD8 100%)',
            borderRadius: 20,
            padding: '40px 40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 24,
          }}
        >
          <div>
            <h2 style={{ margin: '0 0 10px', fontSize: 22, fontWeight: 800, color: '#fff' }}>
              {t.visa_cta_t}
            </h2>
            <p style={{ margin: 0, fontSize: 15, color: 'rgba(255,255,255,.85)', maxWidth: 480 }}>
              {t.visa_cta_d}
            </p>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="btn"
            style={{
              height: 52,
              padding: '0 28px',
              borderRadius: 12,
              border: 'none',
              background: '#159A60',
              color: '#fff',
              fontSize: 16,
              fontWeight: 700,
              cursor: 'pointer',
              flexShrink: 0,
              boxShadow: '0 8px 20px rgba(21,154,96,.4)',
            }}
          >
            {t.visa_cta_btn}
          </button>
        </section>
      </div>

      <ConsultModal open={modalOpen} onClose={() => setModalOpen(false)} />

      <style>{`
        @media (max-width: 900px) {
          .visa-grid { grid-template-columns: repeat(2,1fr) !important; }
          .steps-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 620px) {
          .official-links-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .visa-grid { grid-template-columns: 1fr !important; }
          .steps-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Layout>
  );
}
