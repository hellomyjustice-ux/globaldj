import { useLanguage } from '../../context/LanguageContext';
import DJLogo from '../brand/DJLogo';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer
      className="site-footer"
      style={{ background: '#0F2B5B', color: 'rgba(255,255,255,.75)', padding: '40px 24px' }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#fff' }}>
          <span style={{ display: 'flex' }}>
            <DJLogo size={26} variant="white" />
          </span>
          <span style={{ fontSize: 16, fontWeight: 800 }}>{t.brand}</span>
          <span style={{ fontSize: 12, color: '#8fb0e0' }}>{t.tagline}</span>
        </div>
        <p
          style={{
            margin: 0,
            fontSize: 12.5,
            lineHeight: 1.6,
            maxWidth: 860,
            color: 'rgba(255,255,255,.7)',
          }}
        >
          {t.foot_disclaimer}
        </p>
        <p style={{ margin: 0, fontSize: 12, color: 'rgba(255,255,255,.5)' }}>{t.foot_source}</p>
      </div>
    </footer>
  );
}
