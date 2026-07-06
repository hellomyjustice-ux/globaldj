interface DJLogoProps {
  size?: number;
  variant?: 'default' | 'white';
}

export default function DJLogo({ size = 40, variant = 'default' }: DJLogoProps) {
  const navy = variant === 'white' ? 'rgba(255,255,255,0.95)' : '#0F2B5B';
  const blue = variant === 'white' ? 'rgba(255,255,255,0.72)' : '#1E5FD8';
  const green = variant === 'white' ? '#a3f0c8' : '#159A60';

  return (
    <svg
      width={size}
      height={(size * 40) / 36}
      viewBox="0 0 36 40"
      fill="none"
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      {/* D – left vertical bar */}
      <line x1="5" y1="5" x2="5" y2="35" stroke={navy} strokeWidth="4.5" strokeLinecap="round" />
      {/* D – right arc: from (5,5) sweeping clockwise to (5,35), rightmost ≈ x=19 */}
      <path
        d="M5 5 A 14 15 0 0 1 5 35"
        stroke={navy}
        strokeWidth="4.5"
        fill="none"
        strokeLinecap="round"
      />
      {/* J – vertical stem (sits inside the D arc) */}
      <line x1="18" y1="8" x2="18" y2="27" stroke={blue} strokeWidth="4" strokeLinecap="round" />
      {/* J – hook curving left */}
      <path
        d="M18 27 Q18 37 11 37"
        stroke={blue}
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      {/* Green accent dot at J foot */}
      <circle cx="11" cy="37" r="2.5" fill={green} />
    </svg>
  );
}
