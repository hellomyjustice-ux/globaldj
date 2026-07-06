import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { languages } from '../../i18n';
import type { LangCode } from '../../i18n';
import { Globe, Search, Menu, ArrowRight } from '../icons';
import DJLogo from '../brand/DJLogo';

interface HeaderProps {
  onConsult: () => void;
}

const NAV_ITEMS = [
  { key: 'nav_news', path: '/news' },
  { key: 'nav_places', path: '/places' },
  { key: 'nav_living', path: '/living' },
  { key: 'nav_visa', path: '/visa' },
  { key: 'nav_faq', path: '/faq' },
  { key: 'nav_contact', path: '/contact' },
] as const;

export default function Header({ onConsult }: HeaderProps) {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const pick = (code: LangCode) => {
    setLang(code);
    setMenuOpen(false);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: '#fff',
        borderBottom: '1px solid #E4E7EC',
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '0 24px',
          height: 72,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        {/* 로고 */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0, textDecoration: 'none' }}>
          <span style={{ display: 'flex' }}>
            <DJLogo size={34} />
          </span>
          <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
            <span style={{ fontSize: 17, fontWeight: 800, color: '#0F2B5B' }}>{t.brand}</span>
            <span style={{ fontSize: 11, fontWeight: 600, color: '#159A60', letterSpacing: '.02em' }}>
              {t.tagline}
            </span>
          </span>
        </Link>

        {/* 데스크톱 네비게이션 */}
        <nav className="nav-center" style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                fontSize: 15,
                fontWeight: isActive(item.path) ? 700 : 600,
                color: isActive(item.path) ? '#1E5FD8' : '#344054',
                whiteSpace: 'nowrap',
                textDecoration: 'none',
                borderBottom: isActive(item.path) ? '2px solid #1E5FD8' : '2px solid transparent',
                paddingBottom: 2,
              }}
            >
              {(t as Record<string, string>)[item.key] ?? item.key}
            </Link>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
          {/* 언어 선택 (데스크톱) */}
          <div
            className="lang-desktop"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              border: '1px solid #E4E7EC',
              borderRadius: 999,
              padding: '5px 12px',
            }}
          >
            <span style={{ color: '#98A2B3', display: 'flex', marginRight: 2 }}>
              <Globe size={15} />
            </span>
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => pick(l.code)}
                style={{
                  cursor: 'pointer',
                  padding: '2px 4px',
                  fontSize: 13,
                  fontWeight: l.code === lang ? 700 : 500,
                  color: l.code === lang ? '#1E5FD8' : '#667085',
                  background: 'none',
                  border: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                {l.label}
              </button>
            ))}
          </div>

          <button
            className="search-btn btn"
            aria-label="search"
            style={{
              width: 40,
              height: 40,
              borderRadius: 999,
              border: '1px solid #E4E7EC',
              background: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#344054',
              cursor: 'pointer',
            }}
          >
            <Search size={18} />
          </button>

          <button
            className="hamburger"
            aria-label="menu"
            onClick={() => setMenuOpen((v) => !v)}
            style={{
              width: 42,
              height: 42,
              borderRadius: 10,
              border: '1px solid #E4E7EC',
              background: '#fff',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#344054',
              cursor: 'pointer',
            }}
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {/* 모바일 메뉴 */}
      {menuOpen && (
        <div
          className="dgg-fade"
          style={{ borderTop: '1px solid #E4E7EC', background: '#fff', padding: '8px 24px 20px' }}
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                padding: '13px 0',
                fontSize: 16,
                fontWeight: isActive(item.path) ? 700 : 600,
                color: isActive(item.path) ? '#1E5FD8' : '#172033',
                borderBottom: '1px solid #EEF1F5',
                textDecoration: 'none',
              }}
            >
              {(t as Record<string, string>)[item.key] ?? item.key}
            </Link>
          ))}
          <div
            style={{
              marginTop: 16,
              marginBottom: 2,
              fontSize: 12,
              fontWeight: 700,
              color: '#98A2B3',
              textTransform: 'uppercase',
              letterSpacing: '.04em',
            }}
          >
            {t.lang_label}
          </div>
          {languages.map((l) => (
            <button
              key={l.code}
              onClick={() => pick(l.code)}
              style={{
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                padding: '12px 2px',
                fontSize: 16,
                fontWeight: l.code === lang ? 700 : 500,
                color: l.code === lang ? '#1E5FD8' : '#172033',
                background: 'none',
                border: 'none',
                borderBottom: '1px solid #EEF1F5',
                width: '100%',
                textAlign: 'left',
              }}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => {
              setMenuOpen(false);
              onConsult();
            }}
            style={{
              marginTop: 18,
              width: '100%',
              height: 52,
              border: 'none',
              borderRadius: 12,
              background: '#159A60',
              color: '#fff',
              fontSize: 16,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            {t.cta_consult}
            <ArrowRight size={18} />
          </button>
        </div>
      )}
    </header>
  );
}
