import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { categories } from '../../data/home';
import { Newspaper, Calendar, Utensils, Lightbulb, IdCard } from '../icons';
import type { IconProps } from '../icons';

const ICONS: Record<string, (p: IconProps) => JSX.Element> = {
  news: Newspaper,
  calendar: Calendar,
  utensils: Utensils,
  lightbulb: Lightbulb,
  idcard: IdCard,
};

export default function CategoryStrip() {
  const { t } = useLanguage();
  return (
    <div
      style={{
        maxWidth: 1280,
        margin: '-68px auto 0',
        padding: '0 24px',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <div
        className="cat-strip"
        style={{
          background: '#fff',
          borderRadius: 18,
          boxShadow: '0 12px 30px rgba(16,24,40,.10)',
          border: '1px solid #EEF1F5',
          display: 'grid',
          gridTemplateColumns: 'repeat(5,1fr)',
          overflow: 'hidden',
        }}
      >
        {categories.map((c, i) => {
          const Icon = ICONS[c.icon];
          const isExternal = c.href?.startsWith('http');
          const style: React.CSSProperties = {
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            padding: '22px 20px',
            borderRight: i < categories.length - 1 ? '1px solid #EEF1F5' : 'none',
          };
          const content = (
            <>
              <span
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 11,
                  background: c.bg,
                  color: c.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon size={22} />
              </span>
              <div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 15, fontWeight: 800, color: '#0F2B5B' }}>
                    {t[c.titleKey as keyof typeof t]}
                  </span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: c.color }}>
                    {t[c.subKey as keyof typeof t]}
                  </span>
                </div>
                <div style={{ marginTop: 4, fontSize: 12.5, color: '#667085', lineHeight: 1.4 }}>
                  {t[c.descKey as keyof typeof t]}
                </div>
              </div>
            </>
          );

          if (isExternal) {
            return (
              <a
                key={c.titleKey}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="cat-item card-hover"
                style={style}
              >
                {content}
              </a>
            );
          }
          return (
            <Link key={c.titleKey} to={c.href ?? '#'} className="cat-item card-hover" style={style}>
              {content}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
