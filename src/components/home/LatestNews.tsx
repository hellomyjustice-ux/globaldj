import { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { newsItems } from '../../data/home';
import { getLatestPressReleases } from '../../services/pressReleases';
import type { PressRelease } from '../../types';

const DAEJEON_PRESS_URL =
  'https://www.daejeon.go.kr/drh/board/boardNormalList.do?boardId=normal_0189&menuSeq=1632';

const formatDate = (iso: string) => iso.slice(0, 10).replace(/-/g, '.');

export default function LatestNews() {
  const { t } = useLanguage();
  const [liveNews, setLiveNews] = useState<PressRelease[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    getLatestPressReleases(3)
      .then((data) => {
        if (!cancelled && data.length > 0) setLiveNews(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const isNew = (dateStr: string) => {
    const itemDate = new Date(dateStr.replace(/\./g, '-'));
    const diffMs = Date.now() - itemDate.getTime();
    return diffMs < 86_400_000;
  };

  if (liveNews) {
    return (
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: '#0F2B5B' }}>{t.sec_news}</h2>
          <a
            href={DAEJEON_PRESS_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: 11, fontWeight: 700, color: '#1E5FD8', textDecoration: 'none', whiteSpace: 'nowrap' }}
          >
            {t.news_view_all ?? t.more} →
          </a>
        </div>

        <div
          style={{
            background: '#fff',
            border: '1px solid #EEF1F5',
            borderRadius: 14,
            overflow: 'hidden',
            boxShadow: '0 2px 10px rgba(16,24,40,.05)',
          }}
        >
          {liveNews.map((n, i) => (
            <a
              key={n.id}
              href={n.source_url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                padding: '12px 16px',
                borderBottom: i < liveNews.length - 1 ? '1px solid #F2F4F7' : 'none',
                textDecoration: 'none',
                transition: 'background .15s',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#F9FAFB'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              {n.department && (
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: '#1E5FD8',
                    background: 'rgba(30,95,216,.08)',
                    borderRadius: 5,
                    padding: '2px 7px',
                  }}
                >
                  {n.department}
                </span>
              )}
              <div style={{ marginTop: 5, fontSize: 13, fontWeight: 600, color: '#172033', lineHeight: 1.45 }}>
                {n.title}
              </div>
              <div style={{ marginTop: 4, fontSize: 11, color: '#98A2B3' }}>{formatDate(n.published_at)}</div>
            </a>
          ))}
        </div>

        <p style={{ margin: '8px 0 0', fontSize: 11, color: '#98A2B3', textAlign: 'right' }}>
          {t.news_source_label ?? '출처: 대전광역시 보도자료'} · {t.news_live_label ?? '실시간 연동'}
        </p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: '#0F2B5B' }}>{t.sec_news}</h2>
        <a
          href={DAEJEON_PRESS_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontSize: 11, fontWeight: 700, color: '#1E5FD8', textDecoration: 'none', whiteSpace: 'nowrap' }}
        >
          {t.news_view_all ?? t.more} →
        </a>
      </div>

      <div
        style={{
          background: '#fff',
          border: '1px solid #EEF1F5',
          borderRadius: 14,
          overflow: 'hidden',
          boxShadow: '0 2px 10px rgba(16,24,40,.05)',
        }}
      >
        {newsItems.map((n, i) => (
          <a
            key={n.titleKey}
            href={DAEJEON_PRESS_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'block',
              padding: '12px 16px',
              borderBottom: i < newsItems.length - 1 ? '1px solid #F2F4F7' : 'none',
              textDecoration: 'none',
              transition: 'background .15s',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = '#F9FAFB'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
              {isNew(n.date) && (
                <span
                  style={{
                    flexShrink: 0,
                    fontSize: 9,
                    fontWeight: 800,
                    color: '#fff',
                    background: '#E8443B',
                    borderRadius: 4,
                    padding: '2px 5px',
                    marginTop: 2,
                  }}
                >
                  {t.news_new_badge ?? 'NEW'}
                </span>
              )}
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#1E5FD8',
                  background: 'rgba(30,95,216,.08)',
                  borderRadius: 5,
                  padding: '2px 7px',
                  flexShrink: 0,
                }}
              >
                {t[n.catKey as keyof typeof t]}
              </span>
            </div>
            <div style={{ marginTop: 5, fontSize: 13, fontWeight: 600, color: '#172033', lineHeight: 1.45 }}>
              {t[n.titleKey as keyof typeof t]}
            </div>
            <div style={{ marginTop: 4, fontSize: 11, color: '#98A2B3' }}>{n.date}</div>
          </a>
        ))}
      </div>

      <p style={{ margin: '8px 0 0', fontSize: 11, color: '#98A2B3', textAlign: 'right' }}>
        {t.news_source_label ?? '출처: 대전광역시 보도자료'}
      </p>
    </div>
  );
}
