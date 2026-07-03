import { useLanguage } from '../../context/LanguageContext';
import { Headset } from '../icons';

interface Props {
  onConsult: () => void;
}

export default function MobileConsultBar({ onConsult }: Props) {
  const { t } = useLanguage();
  return (
    <div
      className="mobile-bar"
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 60,
        padding: '10px 16px calc(10px + env(safe-area-inset-bottom))',
        background: 'rgba(255,255,255,.96)',
        borderTop: '1px solid #E4E7EC',
        backdropFilter: 'blur(8px)',
      }}
    >
      <button
        onClick={onConsult}
        style={{
          width: '100%',
          height: 52,
          border: 'none',
          borderRadius: 12,
          background: '#159A60',
          color: '#fff',
          fontSize: 16,
          fontWeight: 800,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        <Headset size={20} />
        {t.mobile_consult}
      </button>
    </div>
  );
}
