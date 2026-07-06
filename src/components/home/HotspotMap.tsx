import { useLanguage } from '../../context/LanguageContext';
import { mapPins } from '../../data/home';
import { ChevronRight, MapPin } from '../icons';

export default function HotspotMap() {
  const { t } = useLanguage();
  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 14,
        }}
      >
        <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: '#0F2B5B' }}>{t.sec_map}</h2>
        <a
          href="#"
          style={{ display: 'flex', alignItems: 'center', gap: 2, fontSize: 13, fontWeight: 700, color: '#1E5FD8' }}
        >
          {t.map_view}
          <ChevronRight size={15} strokeWidth={2.2} />
        </a>
      </div>
      <div
        style={{
          position: 'relative',
          height: 236,
          borderRadius: 14,
          border: '1px solid #EEF1F5',
          overflow: 'hidden',
          background: '#edf3ee',
          backgroundImage:
            'repeating-linear-gradient(0deg,rgba(21,154,96,.07) 0 1px,transparent 1px 42px),repeating-linear-gradient(90deg,rgba(30,95,216,.07) 0 1px,transparent 1px 42px)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '44%',
            left: 0,
            right: 0,
            height: 26,
            background: 'rgba(30,95,216,.10)',
            transform: 'rotate(-4deg)',
          }}
        />
        {mapPins.map((p) => (
          <div
            key={p.labelKey}
            style={{
              position: 'absolute',
              top: p.top,
              left: p.left,
              transform: 'translate(-50%,-100%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <span style={{ display: 'flex', filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.22))' }}>
              <MapPin size={22} />
            </span>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: '#344054',
                background: 'rgba(255,255,255,.88)',
                padding: '1px 6px',
                borderRadius: 5,
                whiteSpace: 'nowrap',
                boxShadow: '0 1px 3px rgba(0,0,0,.08)',
              }}
            >
              {t[p.labelKey as keyof typeof t]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
