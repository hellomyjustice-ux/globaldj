import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Mail, Check } from '../icons';

export default function Newsletter() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = () => {
    if (!email.trim()) return;
    // TODO(supabase): newsletter_subscribers 테이블에 저장
    setSubscribed(true);
  };

  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #EEF1F5',
        borderRadius: 18,
        padding: 22,
        boxShadow: '0 4px 14px rgba(16,24,40,.05)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
        <span style={{ color: '#159A60', display: 'flex' }}>
          <Mail size={20} />
        </span>
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: '#0F2B5B' }}>{t.nl_t}</h3>
      </div>
      <p style={{ margin: '0 0 14px', fontSize: 13, color: '#667085', lineHeight: 1.5 }}>{t.nl_d}</p>

      {subscribed ? (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: 13,
            background: 'rgba(21,154,96,.10)',
            borderRadius: 10,
            color: '#12864f',
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          <Check size={18} />
          {t.subscribed}
        </div>
      ) : (
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.email_ph}
            style={{
              flex: 1,
              minWidth: 0,
              height: 44,
              border: '1px solid #E4E7EC',
              borderRadius: 10,
              padding: '0 12px',
              fontSize: 14,
              outline: 'none',
            }}
          />
          <button
            onClick={subscribe}
            className="btn"
            style={{
              flexShrink: 0,
              height: 44,
              padding: '0 16px',
              border: 'none',
              borderRadius: 10,
              background: '#159A60',
              color: '#fff',
              fontWeight: 700,
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            {t.subscribe}
          </button>
        </div>
      )}
    </div>
  );
}
