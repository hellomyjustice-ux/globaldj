import { Link, useParams, Navigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import Layout from '../components/layout/Layout';
import { RESOURCE_BY_SLUG } from '../data/livingResources';

export default function LivingDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const resource = slug ? RESOURCE_BY_SLUG[slug] : undefined;

  if (!resource) return <Navigate to="/living" replace />;

  const isKo = lang === 'ko';
  const title = isKo ? resource.titleKo : resource.titleEn;
  const desc = isKo ? resource.descKo : resource.descEn;

  const officialBtnLabel = (t as Record<string, string>)['lv_official_btn'] ?? '공식 사이트에서 확인 ↗';
  const backLabel = (t as Record<string, string>)['lv_d_back'] ?? '생활정보로 돌아가기';

  return (
    <Layout>
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 24px 80px' }}>
        {/* 뒤로가기 */}
        <Link
          to="/living"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 14,
            fontWeight: 600,
            color: '#667085',
            textDecoration: 'none',
            marginBottom: 28,
          }}
        >
          ← {backLabel}
        </Link>

        {/* 카드 */}
        <div
          style={{
            background: '#fff',
            borderRadius: 20,
            padding: '36px 32px',
            border: '1px solid #E4E7EC',
            boxShadow: '0 4px 24px rgba(15,43,91,.06)',
          }}
        >
          {/* 아이콘 + 제목 */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, marginBottom: 24 }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 18,
                background: resource.bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 36,
                flexShrink: 0,
              }}
            >
              {resource.emoji}
            </div>
            <div>
              <h1
                style={{
                  margin: '0 0 6px',
                  fontSize: 24,
                  fontWeight: 800,
                  color: resource.color,
                  lineHeight: 1.2,
                }}
              >
                {title}
              </h1>
              <span
                style={{
                  display: 'inline-block',
                  padding: '3px 10px',
                  borderRadius: 999,
                  background: resource.bg,
                  color: resource.color,
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                {resource.officialName}
              </span>
            </div>
          </div>

          {/* 설명 */}
          <p
            style={{
              margin: '0 0 28px',
              fontSize: 15,
              color: '#344054',
              lineHeight: 1.75,
            }}
          >
            {desc}
          </p>

          {/* 전화번호 (있을 경우) */}
          {resource.phones && resource.phones.length > 0 && (
            <div
              style={{
                background: '#F5F7FA',
                borderRadius: 14,
                padding: '18px 20px',
                marginBottom: 24,
              }}
            >
              <p style={{ margin: '0 0 12px', fontSize: 13, fontWeight: 700, color: '#667085', textTransform: 'uppercase', letterSpacing: '.04em' }}>
                📞 {isKo ? '연락처' : 'Phone Numbers'}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {resource.phones.map((ph) => (
                  <div key={ph.number} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 14, color: '#344054', fontWeight: 600 }}>
                      {isKo ? ph.labelKo : ph.labelEn}
                    </span>
                    <a
                      href={`tel:${ph.number.replace(/-/g, '')}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: 16,
                        fontWeight: 800,
                        color: resource.color,
                        textDecoration: 'none',
                      }}
                    >
                      {ph.number}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 링크 버튼들 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <a
              href={resource.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 52,
                borderRadius: 12,
                background: resource.color,
                color: '#fff',
                fontSize: 15,
                fontWeight: 700,
                textDecoration: 'none',
                gap: 8,
              }}
            >
              {officialBtnLabel}
            </a>

            {resource.additionalLinks?.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: 48,
                  borderRadius: 12,
                  border: `1.5px solid ${resource.color}`,
                  background: 'transparent',
                  color: resource.color,
                  fontSize: 14,
                  fontWeight: 700,
                  textDecoration: 'none',
                  gap: 8,
                }}
              >
                {isKo ? link.labelKo : link.labelEn} ↗
              </a>
            ))}
          </div>

          {/* 출처 노트 */}
          <p
            style={{
              margin: '20px 0 0',
              fontSize: 11,
              color: '#98A2B3',
              textAlign: 'center',
              lineHeight: 1.5,
            }}
          >
            {isKo
              ? `출처: ${resource.officialName} · 마지막 확인 ${resource.lastCheckedAt}`
              : `Source: ${resource.officialName} · Last verified ${resource.lastCheckedAt}`}
          </p>
        </div>
      </div>
    </Layout>
  );
}
