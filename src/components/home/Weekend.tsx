import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { weekendItems } from '../../data/home';
import { ArrowRight } from '../icons';

function getWeekendLabel(): string {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 6=Sat
  const diff = day === 0 ? 0 : 6 - day;
  const sat = new Date(now);
  sat.setDate(now.getDate() + diff);
  const sun = new Date(sat);
  sun.setDate(sat.getDate() + 1);
  const fmt = (d: Date) => `${d.getMonth() + 1}/${d.getDate()}`;
  return `${fmt(sat)} – ${fmt(sun)}`;
}

export default function Weekend() {
  const { t } = useLanguage();
  const featured = weekendItems[0];
  const small = weekendItems.slice(1, 4);

  return (
    <div>
      {/* 헤더 */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: '#0F2B5B' }}>{t.sec_weekend}</h2>
          <span style={{ fontSize: 12, color: '#667085', fontWeight: 500 }}>{getWeekendLabel()}</span>
        </div>
        <Link
          to="/weekend"
          style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 700, color: '#1E5FD8', textDecoration: 'none' }}
        >
          {t.wk_view_all ?? t.more}
          <ArrowRight size={14} strokeWidth={2.5} />
        </Link>
      </div>

      {/* 대표 카드 */}
      <Link
        to="/weekend"
        style={{ display: 'block', textDecoration: 'none', marginBottom: 12 }}
      >
        <div
          className="card-hover"
          style={{
            position: 'relative',
            borderRadius: 16,
            overflow: 'hidden',
            aspectRatio: '16/7',
            background: featured.gradient,
            boxShadow: '0 6px 20px rgba(16,24,40,.10)',
          }}
        >
          {/* 오버레이 */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(10,26,54,0) 30%,rgba(10,26,54,.72) 100%)' }} />
          {/* 큰 이모지 */}
          <div style={{ position: 'absolute', top: 16, right: 20, fontSize: 52 }}>{featured.emoji}</div>
          {/* 텍스트 */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px 20px' }}>
            <span
              style={{
                display: 'inline-block',
                fontSize: 11,
                fontWeight: 700,
                color: '#fff',
                background: featured.color,
                borderRadius: 6,
                padding: '3px 9px',
                marginBottom: 8,
              }}
            >
              {t[featured.tagKey as keyof typeof t]}
            </span>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', lineHeight: 1.35 }}>
              {t[featured.titleKey as keyof typeof t]}
            </div>
          </div>
        </div>
      </Link>

      {/* 작은 카드 3개 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
        {small.map((w) => (
          <Link
            key={w.titleKey}
            to="/weekend"
            style={{ textDecoration: 'none' }}
          >
            <div
              className="card-hover"
              style={{
                borderRadius: 12,
                overflow: 'hidden',
                border: '1px solid #EEF1F5',
                background: '#fff',
                boxShadow: '0 2px 8px rgba(16,24,40,.06)',
              }}
            >
              <div
                style={{
                  height: 72,
                  background: w.gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 32,
                }}
              >
                {w.emoji}
              </div>
              <div style={{ padding: '10px 10px 12px' }}>
                <span
                  style={{
                    display: 'inline-block',
                    fontSize: 10,
                    fontWeight: 700,
                    color: w.color,
                    background: `${w.color}18`,
                    borderRadius: 4,
                    padding: '2px 6px',
                    marginBottom: 5,
                  }}
                >
                  {t[w.tagKey as keyof typeof t]}
                </span>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#172033', lineHeight: 1.4 }}>
                  {t[w.titleKey as keyof typeof t]}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
