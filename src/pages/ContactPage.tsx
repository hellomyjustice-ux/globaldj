import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/layout/Layout';
import PageHero from '../components/layout/PageHero';
import { PAGE_HEROES } from '../data/pageHeroes';
import { consultTypes, prefLangOptions, siteContact } from '../data/home';
import { submitConsultation } from '../services/consultations';
import type { LangCode } from '../i18n';

type FormState = {
  name: string;
  contact: string;
  prefLang: LangCode;
  type: string;
  message: string;
  consent: boolean;
};

type Errors = Partial<Record<keyof FormState, string>>;

const INIT: FormState = { name: '', contact: '', prefLang: 'ko', type: '', message: '', consent: false };

export default function ContactPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState<FormState>(INIT);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const set = (k: keyof FormState, v: string | boolean) =>
    setForm((prev) => ({ ...prev, [k]: v }));

  function validate(): boolean {
    const e: Errors = {};
    if (!form.name.trim()) e.name = t.err_name;
    if (!form.contact.trim()) e.contact = t.err_contact;
    if (!form.type) e.type = t.err_type;
    if (!form.consent) e.consent = t.err_consent;
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setSubmitError('');
    try {
      await submitConsultation(form);
      setSubmitted(true);
    } catch {
      setSubmitError(t.form_error ?? '제출 중 오류가 발생했습니다. 다시 시도해 주세요.');
    } finally {
      setLoading(false);
    }
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    height: 46,
    padding: '0 14px',
    border: '1.5px solid #E4E7EC',
    borderRadius: 10,
    fontSize: 14,
    color: '#172033',
    outline: 'none',
    background: '#fff',
    boxSizing: 'border-box',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    marginBottom: 6,
    fontSize: 13,
    fontWeight: 600,
    color: '#344054',
  };

  const errStyle: React.CSSProperties = {
    fontSize: 12,
    color: '#E8443B',
    marginTop: 4,
  };

  return (
    <Layout>
      <PageHero title={t.contact_p_title} subtitle={t.contact_p_sub} {...PAGE_HEROES.contact} />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px 72px' }}>
        <div
          className="contact-layout"
          style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 40, alignItems: 'start' }}
        >
          {/* 왼쪽: 폼 */}
          <div
            style={{
              background: '#fff',
              borderRadius: 20,
              padding: '36px 32px',
              border: '1px solid #E4E7EC',
              boxShadow: '0 4px 20px rgba(15,43,91,.06)',
            }}
          >
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '32px 0' }}>
                <div style={{ fontSize: 56, marginBottom: 20 }}>✅</div>
                <h2 style={{ margin: '0 0 12px', fontSize: 20, fontWeight: 800, color: '#172033' }}>
                  {t.f_success_t}
                </h2>
                <p style={{ margin: '0 0 28px', fontSize: 15, color: '#667085', lineHeight: 1.6 }}>
                  {t.f_success_d}
                </p>
                <button
                  onClick={() => { setForm(INIT); setSubmitted(false); }}
                  style={{
                    height: 48,
                    padding: '0 28px',
                    borderRadius: 12,
                    border: 'none',
                    background: '#1E5FD8',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: 15,
                    cursor: 'pointer',
                  }}
                >
                  {t.f_done}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h2 style={{ margin: '0 0 6px', fontSize: 20, fontWeight: 800, color: '#172033' }}>
                  {t.form_title}
                </h2>
                <p style={{ margin: '0 0 28px', fontSize: 14, color: '#667085' }}>{t.form_sub}</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  {/* 이름 */}
                  <div>
                    <label style={labelStyle}>{t.f_name} *</label>
                    <input
                      style={{ ...inputStyle, borderColor: errors.name ? '#E8443B' : '#E4E7EC' }}
                      placeholder={t.f_name_ph}
                      value={form.name}
                      onChange={(e) => set('name', e.target.value)}
                    />
                    {errors.name && <p style={errStyle}>{errors.name}</p>}
                  </div>

                  {/* 연락처 */}
                  <div>
                    <label style={labelStyle}>{t.f_contact} *</label>
                    <input
                      style={{ ...inputStyle, borderColor: errors.contact ? '#E8443B' : '#E4E7EC' }}
                      placeholder={t.f_contact_ph}
                      value={form.contact}
                      onChange={(e) => set('contact', e.target.value)}
                    />
                    {errors.contact && <p style={errStyle}>{errors.contact}</p>}
                  </div>

                  {/* 선호 언어 + 상담 종류 */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                    <div>
                      <label style={labelStyle}>{t.f_preflang}</label>
                      <select
                        style={{ ...inputStyle }}
                        value={form.prefLang}
                        onChange={(e) => set('prefLang', e.target.value)}
                      >
                        {prefLangOptions.map((o) => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label style={labelStyle}>{t.f_type} *</label>
                      <select
                        style={{ ...inputStyle, borderColor: errors.type ? '#E8443B' : '#E4E7EC' }}
                        value={form.type}
                        onChange={(e) => set('type', e.target.value)}
                      >
                        <option value="">{t.f_type_ph}</option>
                        {consultTypes.map((c) => (
                          <option key={c.value} value={c.value}>{t[c.labelKey as keyof typeof t]}</option>
                        ))}
                      </select>
                      {errors.type && <p style={errStyle}>{errors.type}</p>}
                    </div>
                  </div>

                  {/* 문의 내용 */}
                  <div>
                    <label style={labelStyle}>{t.f_msg}</label>
                    <textarea
                      style={{
                        ...inputStyle,
                        height: 120,
                        padding: '12px 14px',
                        resize: 'vertical',
                      }}
                      placeholder={t.f_msg_ph}
                      value={form.message}
                      onChange={(e) => set('message', e.target.value)}
                    />
                  </div>

                  {/* 개인정보 동의 */}
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10,
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => set('consent', e.target.checked)}
                      style={{ marginTop: 2, accentColor: '#1E5FD8', width: 16, height: 16 }}
                    />
                    <span style={{ fontSize: 13, color: '#344054', lineHeight: 1.5 }}>
                      {t.f_consent}
                    </span>
                  </label>
                  {errors.consent && <p style={{ ...errStyle, marginTop: -10 }}>{errors.consent}</p>}

                  {submitError && (
                    <p style={{ margin: 0, fontSize: 13, color: '#E8443B', background: 'rgba(232,68,59,.08)', borderRadius: 8, padding: '10px 14px' }}>
                      {submitError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn"
                    style={{
                      height: 52,
                      border: 'none',
                      borderRadius: 12,
                      background: loading ? '#98A2B3' : '#159A60',
                      color: '#fff',
                      fontSize: 16,
                      fontWeight: 700,
                      cursor: loading ? 'not-allowed' : 'pointer',
                      marginTop: 4,
                    }}
                  >
                    {loading ? (t.form_sending ?? '전송 중...') : t.f_submit}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* 오른쪽: 연락처 정보 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div
              style={{
                background: '#fff',
                borderRadius: 16,
                padding: '28px 26px',
                border: '1px solid #E4E7EC',
              }}
            >
              <h3 style={{ margin: '0 0 20px', fontSize: 16, fontWeight: 800, color: '#172033' }}>
                {t.contact_info_t}
              </h3>
              {[
                { icon: '🕐', label: t.contact_office_hours, val: t.contact_office_hours_val },
                { icon: '📞', label: '전화', val: siteContact.phone },
                { icon: '📧', label: '이메일', val: siteContact.email },
                { icon: '🌏', label: t.contact_lang_support, val: t.contact_lang_val },
                { icon: '📍', label: t.contact_addr, val: t.contact_addr_val },
                { icon: '💬', label: t.contact_kakao, val: t.contact_kakao_val },
              ].map((row) => (
                <div
                  key={row.label}
                  style={{
                    display: 'flex',
                    gap: 12,
                    paddingBottom: 14,
                    marginBottom: 14,
                    borderBottom: '1px solid #F2F4F7',
                  }}
                >
                  <span style={{ fontSize: 18, lineHeight: 1 }}>{row.icon}</span>
                  <div>
                    <p style={{ margin: 0, fontSize: 11, fontWeight: 700, color: '#98A2B3', textTransform: 'uppercase', letterSpacing: '.04em' }}>
                      {row.label}
                    </p>
                    <p style={{ margin: '2px 0 0', fontSize: 14, color: '#172033', fontWeight: 500 }}>
                      {row.val}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                background: 'linear-gradient(135deg,#0F2B5B,#1E5FD8)',
                borderRadius: 16,
                padding: '24px 26px',
                color: '#fff',
              }}
            >
              <p style={{ margin: '0 0 8px', fontSize: 13, fontWeight: 700, opacity: .85 }}>
                {t.consult_hours}
              </p>
              <p style={{ margin: '0 0 16px', fontSize: 13, opacity: .75 }}>{t.consult_langs}</p>
              <p style={{ margin: 0, fontSize: 13, opacity: .7, lineHeight: 1.5 }}>
                {t.foot_disclaimer}
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .contact-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Layout>
  );
}
