import { useLanguage } from '../../context/LanguageContext';
import { Search, Compass, Headset } from '../icons';

interface Props {
  onConsult: () => void;
}

export default function Hero({ onConsult }: Props) {
  const { t } = useLanguage();
  return (
    <section
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#0a1a36',
      }}
    >
      <img
        src="/images/headimage1.png"
        alt="대전의 도시 풍경과 시민들이 함께하는 야경"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(90deg,rgba(10,26,54,.80) 0%,rgba(10,26,54,.52) 45%,rgba(10,26,54,.18) 78%,rgba(10,26,54,0) 100%)',
        }}
      />
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 1280,
          margin: '0 auto',
          padding: '64px 24px 104px',
        }}
      >
        <h1
          style={{
            margin: 0,
            color: '#fff',
            fontWeight: 800,
            fontSize: 'clamp(30px,5vw,52px)',
            lineHeight: 1.15,
            maxWidth: 740,
            textWrap: 'balance',
          }}
        >
          {t.hero_title}
        </h1>
        <p
          style={{
            margin: '16px 0 28px',
            color: 'rgba(255,255,255,.92)',
            fontSize: 'clamp(15px,1.6vw,19px)',
            maxWidth: 600,
            lineHeight: 1.5,
          }}
        >
          {t.hero_sub}
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: '#fff',
            borderRadius: 14,
            padding: '8px 8px 8px 18px',
            maxWidth: 640,
            boxShadow: '0 14px 34px rgba(10,26,54,.22)',
          }}
        >
          <span style={{ color: '#98A2B3', display: 'flex', flexShrink: 0 }}>
            <Search size={20} />
          </span>
          <input
            placeholder={t.search_ph}
            style={{
              flex: 1,
              minWidth: 0,
              border: 'none',
              outline: 'none',
              fontSize: 15,
              background: 'none',
              color: '#172033',
              height: 38,
            }}
          />
          <button
            className="btn"
            aria-label="search"
            style={{
              flexShrink: 0,
              height: 42,
              padding: '0 20px',
              border: 'none',
              borderRadius: 10,
              background: '#1E5FD8',
              color: '#fff',
              fontWeight: 700,
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            <Search size={18} strokeWidth={2.2} />
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 20 }}>
          <button
            className="btn"
            onClick={() =>
              window.open(
                'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('대전광역시'),
                '_blank',
                'noopener,noreferrer'
              )
            }
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              height: 52,
              padding: '0 22px',
              border: 'none',
              borderRadius: 12,
              background: '#1E5FD8',
              color: '#fff',
              fontSize: 16,
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(30,95,216,.35)',
            }}
          >
            <Compass size={20} />
            {t.cta_explore}
          </button>
          <button
            className="btn"
            onClick={onConsult}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              height: 52,
              padding: '0 22px',
              border: 'none',
              borderRadius: 12,
              background: '#159A60',
              color: '#fff',
              fontSize: 16,
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(21,154,96,.35)',
            }}
          >
            <Headset size={20} />
            {t.cta_consult}
          </button>
        </div>
      </div>
    </section>
  );
}
