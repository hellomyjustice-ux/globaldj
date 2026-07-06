import { useState } from 'react';
import type { PageHeroData } from '../../data/pageHeroes';

interface PageHeroProps extends PageHeroData {
  title: string;
  subtitle?: string;
}

const SHARED_FALLBACK = '/images/headimage1.png';

export default function PageHero({
  title,
  subtitle,
  imageSrc,
  imageAlt,
  imagePosition = 'center',
  fallbackGradient = 'linear-gradient(135deg,#0F2B5B 0%,#1E5FD8 100%)',
  overlayColor = 'rgba(15,43,91,0.72)',
  sourceName,
  sourceUrl,
}: PageHeroProps) {
  const [currentSrc, setCurrentSrc] = useState(imageSrc);
  const [imgFailed, setImgFailed] = useState(false);

  const handleImgError = () => {
    if (currentSrc !== SHARED_FALLBACK) {
      setCurrentSrc(SHARED_FALLBACK);
    } else {
      setImgFailed(true);
    }
  };

  return (
    <section
      role="banner"
      style={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: 280,
        background: imgFailed ? fallbackGradient : '#0a1a36',
      }}
    >
      {/* Background image */}
      {!imgFailed && (
        <img
          src={currentSrc}
          alt={imageAlt}
          onError={handleImgError}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: imagePosition,
          }}
        />
      )}

      {/* Dark gradient overlay (left-weighted for text legibility) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(to right,
            ${overlayColor} 0%,
            ${overlayColor.replace(/[\d.]+\)$/, '0.58)')} 55%,
            ${overlayColor.replace(/[\d.]+\)$/, '0.28)')} 100%)`,
        }}
      />

      {/* Text content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 1280,
          margin: '0 auto',
          padding: 'clamp(40px,6vw,60px) 24px clamp(36px,5vw,52px)',
        }}
      >
        <h1
          style={{
            margin: 0,
            color: '#fff',
            fontWeight: 800,
            fontSize: 'clamp(24px,4vw,42px)',
            lineHeight: 1.18,
            maxWidth: 680,
            textShadow: '0 2px 10px rgba(0,0,0,0.4)',
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            style={{
              margin: '10px 0 0',
              color: 'rgba(255,255,255,.88)',
              fontSize: 'clamp(14px,1.5vw,17px)',
              maxWidth: 580,
              lineHeight: 1.55,
              textShadow: '0 1px 5px rgba(0,0,0,0.35)',
            }}
          >
            {subtitle}
          </p>
        )}
      </div>

      {/* Image credit (small, unobtrusive) */}
      {sourceName && (
        <div
          style={{
            position: 'absolute',
            right: 12,
            bottom: 7,
            zIndex: 3,
            fontSize: 10,
            color: 'rgba(255,255,255,0.52)',
            lineHeight: 1,
          }}
        >
          {sourceUrl ? (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit', textDecoration: 'none' }}
            >
              © {sourceName}
            </a>
          ) : (
            `© ${sourceName}`
          )}
        </div>
      )}
    </section>
  );
}
