import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/layout/Layout';
import PageHero from '../components/layout/PageHero';
import { PAGE_HEROES } from '../data/pageHeroes';
import { getLatestPressReleases } from '../services/pressReleases';
import type { PressRelease } from '../types';

const formatDate = (iso: string) => iso.slice(0, 10).replace(/-/g, '.');

const FILTER_KEYS = [
  { key: 'filter_all', value: 'all' },
  { key: 'news_cat_welfare', value: 'welfare' },
  { key: 'news_cat_transport', value: 'transport' },
  { key: 'news_cat_culture', value: 'culture' },
  { key: 'news_cat_economy', value: 'economy' },
  { key: 'news_cat_env', value: 'env' },
] as const;

interface NewsArticle {
  id: number;
  catKey: string;
  catValue: string;
  titleKey: string;
  title: string;
  date: string;
  summary: string;
  gradient: string;
}

const NEWS_DATA: NewsArticle[] = [
  { id: 1, catKey: 'news_cat_welfare', catValue: 'welfare', titleKey: '', title: '대전시, 외국인 주민 지원 정책 강화 발표', date: '2025.06.20', summary: '대전광역시가 외국인 주민을 위한 복지·지원 서비스를 대폭 확대한다고 밝혔습니다. 다국어 행정 서비스와 의료 통역 지원이 강화됩니다.', gradient: 'linear-gradient(135deg,#cddcf0,#e8eff7)' },
  { id: 2, catKey: 'news_cat_transport', catValue: 'transport', titleKey: '', title: '대전 도시철도 2호선 트램, 2028년 개통 목표', date: '2025.06.18', summary: '대전 도시철도 2호선(트램) 공사가 본격화되어 2028년 개통을 목표로 추진 중입니다. 순환선 구조로 대전 전역을 연결할 예정입니다.', gradient: 'linear-gradient(135deg,#d3e6dc,#eaf3ee)' },
  { id: 3, catKey: 'news_cat_culture', catValue: 'culture', titleKey: '', title: '2025 대전 0시 축제, 8월 개최 확정!', date: '2025.06.15', summary: '올해도 대전 0시 축제가 8월 대전 원도심 일대에서 열립니다. 외국인을 위한 다국어 안내 부스도 운영될 예정입니다.', gradient: 'linear-gradient(135deg,#d9d3ee,#efeaf7)' },
  { id: 4, catKey: 'news_cat_economy', catValue: 'economy', titleKey: '', title: '대전 유성구, 외국인 창업 지원 센터 개소', date: '2025.06.12', summary: '유성구에 외국인 창업 전용 지원센터가 문을 열었습니다. 비즈니스 비자 상담부터 법인 설립까지 원스톱으로 지원합니다.', gradient: 'linear-gradient(135deg,#fde8cc,#fdf3e7)' },
  { id: 5, catKey: 'news_cat_welfare', catValue: 'welfare', titleKey: '', title: '대전 외국인주민지원센터, 의료 통역 서비스 확대', date: '2025.06.10', summary: '대전 외국인주민지원센터가 의료 통역 지원 언어를 기존 4개에서 6개(영어·중국어·일본어·베트남어·우즈베크어·러시아어)로 확대합니다.', gradient: 'linear-gradient(135deg,#cddcf0,#dce8f5)' },
  { id: 6, catKey: 'news_cat_env', catValue: 'env', titleKey: '', title: '대전시, 분리수거 다국어 안내 스티커 배포', date: '2025.06.08', summary: '쓰레기 분리수거 방법을 영어·중국어·베트남어로 안내하는 스티커가 대전시 전역 아파트 단지에 배포됩니다.', gradient: 'linear-gradient(135deg,#cfe8d8,#e5f4eb)' },
  { id: 7, catKey: 'news_cat_transport', catValue: 'transport', titleKey: '', title: '대전 타슈 자전거 신규 거점 50곳 추가', date: '2025.06.05', summary: '대전 공공자전거 타슈의 거점 스테이션이 50곳 추가 설치됩니다. 대덕구·동구 등 기존 소외 지역 접근성이 크게 개선될 예정입니다.', gradient: 'linear-gradient(135deg,#d3e6dc,#e5f2ea)' },
  { id: 8, catKey: 'news_cat_culture', catValue: 'culture', titleKey: '', title: '대전국제영화제, 외국어 자막 전 상영작 제공', date: '2025.06.03', summary: '올해 대전국제영화제는 모든 상영작에 영어·중국어 자막을 기본 제공합니다. 다양한 국가 외국인도 불편 없이 영화를 즐길 수 있습니다.', gradient: 'linear-gradient(135deg,#d9d3ee,#eae5f7)' },
  { id: 9, catKey: 'news_cat_economy', catValue: 'economy', titleKey: '', title: '대전 한국어능력시험(TOPIK) 시험장 추가 지정', date: '2025.05.30', summary: '대전 지역 TOPIK 시험장이 추가로 지정되어 외국인 응시자의 접근성이 향상됩니다. 다음 시험은 8월에 실시될 예정입니다.', gradient: 'linear-gradient(135deg,#fde8cc,#faecd8)' },
  { id: 10, catKey: 'news_cat_welfare', catValue: 'welfare', titleKey: '', title: '대전시, 다문화 가정 주거 지원 프로그램 시행', date: '2025.05.27', summary: '대전시가 다문화 가정을 위한 공공임대주택 입주 우선순위 부여 및 주거 상담 서비스를 강화합니다.', gradient: 'linear-gradient(135deg,#cddcf0,#d8e6f3)' },
  { id: 11, catKey: 'news_cat_env', catValue: 'env', titleKey: '', title: '대전 갑천 자연공원 외국어 안내판 설치', date: '2025.05.24', summary: '대전 갑천 자연공원 산책로에 영어·중국어·일본어로 된 안내판이 설치되었습니다. 외국인 방문객들의 이용 편의가 크게 향상됩니다.', gradient: 'linear-gradient(135deg,#cfe8d8,#daf2e5)' },
  { id: 12, catKey: 'news_cat_culture', catValue: 'culture', titleKey: '', title: '대전 성심당, 외국어 주문 시스템 도입', date: '2025.05.20', summary: '대전의 명물 빵집 성심당이 키오스크에 영어·중국어·일본어 주문 시스템을 도입했습니다. 외국인 관광객 방문이 늘어날 것으로 기대됩니다.', gradient: 'linear-gradient(135deg,#f5d8d8,#f9e8e8)' },
];

export default function NewsListPage() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [liveNews, setLiveNews] = useState<PressRelease[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    getLatestPressReleases(30)
      .then((data) => {
        if (!cancelled && data.length > 0) setLiveNews(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = activeFilter === 'all'
    ? NEWS_DATA
    : NEWS_DATA.filter((n) => n.catValue === activeFilter);

  return (
    <Layout>
      <PageHero title={t.news_p_title} subtitle={t.news_p_sub} {...PAGE_HEROES.news} />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px 64px' }}>
        {liveNews && (
          <p style={{ margin: '0 0 20px', fontSize: 13, color: '#667085' }}>
            {t.news_source_label ?? '출처: 대전광역시 보도자료'} · {t.news_live_label ?? '실시간 연동'}
          </p>
        )}

        {/* 필터 탭 (실시간 연동 시에는 부서 분류 체계가 달라 숨김) */}
        {!liveNews && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 8,
              marginBottom: 32,
            }}
          >
            {FILTER_KEYS.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                style={{
                  padding: '8px 18px',
                  borderRadius: 999,
                  border: activeFilter === f.value ? 'none' : '1px solid #E4E7EC',
                  background: activeFilter === f.value ? '#1E5FD8' : '#fff',
                  color: activeFilter === f.value ? '#fff' : '#344054',
                  fontWeight: activeFilter === f.value ? 700 : 500,
                  fontSize: 14,
                  cursor: 'pointer',
                }}
              >
                {t[f.key]}
              </button>
            ))}
          </div>
        )}

        {/* 뉴스 그리드 */}
        <div
          className="news-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 24,
          }}
        >
          {liveNews
            ? liveNews.map((article) => (
                <a
                  key={article.id}
                  href={article.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{
                    display: 'block',
                    background: '#fff',
                    borderRadius: 16,
                    overflow: 'hidden',
                    border: '1px solid #E4E7EC',
                    boxShadow: '0 2px 8px rgba(15,43,91,.06)',
                    cursor: 'pointer',
                    textDecoration: 'none',
                    transition: 'transform .15s, box-shadow .15s',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(15,43,91,.12)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = '';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(15,43,91,.06)';
                  }}
                >
                  <div
                    style={{
                      height: 160,
                      background: 'linear-gradient(135deg,#cddcf0,#e8eff7)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span style={{ fontSize: 36 }}>📰</span>
                  </div>
                  <div style={{ padding: '18px 20px 22px' }}>
                    {article.department && (
                      <span
                        style={{
                          display: 'inline-block',
                          padding: '3px 10px',
                          borderRadius: 999,
                          background: 'rgba(30,95,216,.10)',
                          color: '#1E5FD8',
                          fontSize: 12,
                          fontWeight: 700,
                          marginBottom: 10,
                        }}
                      >
                        {article.department}
                      </span>
                    )}
                    <h3
                      style={{
                        margin: '0 0 10px',
                        fontSize: 16,
                        fontWeight: 700,
                        color: '#172033',
                        lineHeight: 1.4,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {article.title}
                    </h3>
                    <span style={{ fontSize: 12, color: '#98A2B3' }}>{formatDate(article.published_at)}</span>
                  </div>
                </a>
              ))
            : filtered.map((article) => (
                <article
                  key={article.id}
                  className="btn"
                  style={{
                    background: '#fff',
                    borderRadius: 16,
                    overflow: 'hidden',
                    border: '1px solid #E4E7EC',
                    boxShadow: '0 2px 8px rgba(15,43,91,.06)',
                    cursor: 'pointer',
                    transition: 'transform .15s, box-shadow .15s',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(15,43,91,.12)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = '';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(15,43,91,.06)';
                  }}
                >
                  {/* 이미지 플레이스홀더 */}
                  <div
                    style={{
                      height: 160,
                      background: article.gradient,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span style={{ fontSize: 36 }}>📰</span>
                  </div>
                  <div style={{ padding: '18px 20px 22px' }}>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '3px 10px',
                        borderRadius: 999,
                        background: 'rgba(30,95,216,.10)',
                        color: '#1E5FD8',
                        fontSize: 12,
                        fontWeight: 700,
                        marginBottom: 10,
                      }}
                    >
                      {t[article.catKey as keyof typeof t]}
                    </span>
                    <h3
                      style={{
                        margin: '0 0 10px',
                        fontSize: 16,
                        fontWeight: 700,
                        color: '#172033',
                        lineHeight: 1.4,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {article.title}
                    </h3>
                    <p
                      style={{
                        margin: '0 0 14px',
                        fontSize: 13,
                        color: '#667085',
                        lineHeight: 1.6,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {article.summary}
                    </p>
                    <span style={{ fontSize: 12, color: '#98A2B3' }}>{article.date}</span>
                  </div>
                </article>
              ))}
        </div>

        {!liveNews && filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px 0', color: '#667085' }}>
            검색 결과가 없습니다.
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) { .news-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 580px) { .news-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </Layout>
  );
}
