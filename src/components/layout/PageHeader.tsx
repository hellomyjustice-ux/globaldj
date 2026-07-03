interface PageHeaderProps {
  title: string;
  subtitle: string;
  color?: string;
}

export default function PageHeader({ title, subtitle, color = '#1E5FD8' }: PageHeaderProps) {
  return (
    <section
      style={{
        background: `linear-gradient(135deg, ${color} 0%, ${color}cc 100%)`,
        padding: '52px 24px 48px',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <h1
          style={{
            margin: 0,
            color: '#fff',
            fontWeight: 800,
            fontSize: 'clamp(26px, 4vw, 40px)',
            lineHeight: 1.2,
          }}
        >
          {title}
        </h1>
        <p
          style={{
            margin: '10px 0 0',
            color: 'rgba(255,255,255,.85)',
            fontSize: 'clamp(14px, 1.5vw, 17px)',
          }}
        >
          {subtitle}
        </p>
      </div>
    </section>
  );
}
