import { useLanguage } from '../../context/LanguageContext';
import { livingShortcuts } from '../../data/home';
import { Bus, Trash, Cross, Building } from '../icons';
import type { IconProps } from '../icons';

const ICONS: Record<string, (p: IconProps) => JSX.Element> = {
  bus: Bus,
  trash: Trash,
  cross: Cross,
  building: Building,
};

export default function LivingShortcuts() {
  const { t } = useLanguage();
  return (
    <div>
      <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 800, color: '#0F2B5B' }}>
        {t.sec_living}
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {livingShortcuts.map((s) => {
          const Icon = ICONS[s.icon];
          return (
            <a
              key={s.labelKey}
              href="#"
              className="living-card card-hover"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 9,
                padding: '18px 10px',
                background: '#fff',
                border: '1px solid #EEF1F5',
                borderRadius: 12,
              }}
            >
              <span
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 13,
                  background: s.bg,
                  color: s.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon size={24} />
              </span>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#344054' }}>
                {t[s.labelKey as keyof typeof t]}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
