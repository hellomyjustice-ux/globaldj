import { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { consultTypes, prefLangOptions } from '../../data/home';
import { submitConsultation } from '../../services/consultations';
import type { ConsultationForm } from '../../types';
import type { LangCode } from '../../i18n';
import { X, Check } from '../icons';

interface Props {
  open: boolean;
  onClose: () => void;
}

const EMPTY = (lang: LangCode): ConsultationForm => ({
  name: '',
  contact: '',
  prefLang: lang,
  type: '',
  message: '',
  consent: false,
});

type Errors = Partial<Record<'name' | 'contact' | 'type' | 'consent', string>>;

export default function ConsultModal({ open, onClose }: Props) {
  const { t, lang } = useLanguage();
  const [form, setForm] = useState<ConsultationForm>(() => EMPTY(lang));
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  // 모달 열릴 때 폼 초기화 + 배경 스크롤 잠금
  useEffect(() => {
    if (open) {
      setForm(EMPTY(lang));
      setErrors({});
      setSubmitted(false);
    }
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  const set = <K extends keyof ConsultationForm>(k: K, v: ConsultationForm[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = async () => {
    const errs: Errors = {};
    if (!form.name.trim()) errs.name = t.err_name;
    if (!form.contact.trim()) errs.contact = t.err_contact;
    if (!form.type) errs.type = t.err_type;
    if (!form.consent) errs.consent = t.err_consent;
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    try {
      setSending(true);
      await submitConsultation(form); // Supabase 미설정 시 콘솔 경고 후 통과
      setSubmitted(true);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('상담 신청 저장 실패:', err);
      setSubmitted(true); // 데모에서는 완료 화면 표시. 운영 시 오류 UI 로 교체.
    } finally {
      setSending(false);
    }
  };

  const label: React.CSSProperties = {
    display: 'block',
    fontSize: 13,
    fontWeight: 700,
    color: '#344054',
    marginBottom: 6,
  };
  const field: React.CSSProperties = {
    width: '100%',
    height: 46,
    border: '1px solid #E4E7EC',
    borderRadius: 10,
    padding: '0 14px',
    fontSize: 14,
    outline: 'none',
  };
  const errText: React.CSSProperties = { marginTop: 5, fontSize: 12, color: '#E8443B' };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: 'rgba(10,26,54,.55)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '32px 16px',
        overflow: 'auto',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="dgg-fade"
        style={{
          width: '100%',
          maxWidth: 520,
          background: '#fff',
          borderRadius: 18,
          boxShadow: '0 24px 60px rgba(10,26,54,.35)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 12,
            padding: '22px 24px 0',
          }}
        >
          <div>
            <h3 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: '#0F2B5B' }}>{t.form_title}</h3>
            <p style={{ margin: '6px 0 0', fontSize: 13, color: '#667085', lineHeight: 1.5 }}>
              {t.form_sub}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="close"
            style={{
              flexShrink: 0,
              width: 36,
              height: 36,
              borderRadius: 9,
              border: '1px solid #E4E7EC',
              background: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#667085',
              cursor: 'pointer',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {submitted ? (
          <div
            style={{
              padding: '28px 24px 32px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 12,
            }}
          >
            <span
              style={{
                width: 64,
                height: 64,
                borderRadius: 999,
                background: 'rgba(21,154,96,.12)',
                color: '#159A60',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Check size={32} />
            </span>
            <h3 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: '#0F2B5B' }}>
              {t.f_success_t}
            </h3>
            <p style={{ margin: 0, fontSize: 14, color: '#667085', lineHeight: 1.6, maxWidth: 360 }}>
              {t.f_success_d}
            </p>
            <button
              onClick={onClose}
              style={{
                marginTop: 8,
                height: 48,
                padding: '0 30px',
                border: 'none',
                borderRadius: 12,
                background: '#0F2B5B',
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
          <div style={{ padding: '18px 24px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={label}>
                {t.f_name} <span style={{ color: '#E8443B' }}>*</span>
              </label>
              <input
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
                placeholder={t.f_name_ph}
                style={field}
              />
              {errors.name && <div style={errText}>{errors.name}</div>}
            </div>

            <div>
              <label style={label}>
                {t.f_contact} <span style={{ color: '#E8443B' }}>*</span>
              </label>
              <input
                value={form.contact}
                onChange={(e) => set('contact', e.target.value)}
                placeholder={t.f_contact_ph}
                style={field}
              />
              {errors.contact && <div style={errText}>{errors.contact}</div>}
            </div>

            <div>
              <label style={label}>
                {t.f_type} <span style={{ color: '#E8443B' }}>*</span>
              </label>
              <select
                value={form.type}
                onChange={(e) => set('type', e.target.value)}
                style={{ ...field, padding: '0 12px', background: '#fff', color: form.type ? '#172033' : '#98A2B3' }}
              >
                <option value="">{t.f_type_ph}</option>
                {consultTypes.map((o) => (
                  <option key={o.value} value={o.value}>
                    {t[o.labelKey as keyof typeof t]}
                  </option>
                ))}
              </select>
              {errors.type && <div style={errText}>{errors.type}</div>}
            </div>

            <div>
              <label style={label}>{t.f_preflang}</label>
              <select
                value={form.prefLang}
                onChange={(e) => set('prefLang', e.target.value as LangCode)}
                style={{ ...field, padding: '0 12px', background: '#fff', color: '#172033' }}
              >
                {prefLangOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={label}>{t.f_msg}</label>
              <textarea
                value={form.message}
                onChange={(e) => set('message', e.target.value)}
                placeholder={t.f_msg_ph}
                rows={4}
                style={{
                  ...field,
                  height: 'auto',
                  minHeight: 96,
                  padding: '12px 14px',
                  resize: 'vertical',
                }}
              />
            </div>

            <label
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 10,
                cursor: 'pointer',
                fontSize: 13,
                color: '#344054',
                lineHeight: 1.5,
              }}
            >
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => set('consent', e.target.checked)}
                style={{ width: 18, height: 18, marginTop: 2, accentColor: '#1E5FD8', cursor: 'pointer', flexShrink: 0 }}
              />
              <span>
                {t.f_consent} <span style={{ color: '#E8443B' }}>*</span>
              </span>
            </label>
            {errors.consent && <div style={{ ...errText, marginTop: -6 }}>{errors.consent}</div>}

            <button
              onClick={submit}
              disabled={sending}
              className="btn"
              style={{
                marginTop: 4,
                width: '100%',
                height: 52,
                border: 'none',
                borderRadius: 12,
                background: '#1E5FD8',
                color: '#fff',
                fontSize: 16,
                fontWeight: 800,
                cursor: sending ? 'default' : 'pointer',
                opacity: sending ? 0.7 : 1,
              }}
            >
              {t.f_submit}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
