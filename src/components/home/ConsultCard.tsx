import { useLanguage } from '../../context/LanguageContext';
import { consultServices, siteContact } from '../../data/home';
import { FileText, IdCard, Users, MessageCircle, ArrowRight, Phone, Mail, Clock } from '../icons';
import type { IconProps } from '../icons';

const ICONS: Record<string, (p: IconProps) => JSX.Element> = {
  filetext: FileText,
  idcard: IdCard,
  users: Users,
  message: MessageCircle,
};

interface Props {
  onConsult: () => void;
}

export default function ConsultCard({ onConsult }: Props) {
  const { t } = useLanguage();
  return (
    <div
      style={{
        background: 'linear-gradient(160deg,#123a7a 0%,#1E5FD8 100%)',
        borderRadius: 18,
        padding: 24,
        color: '#fff',
        boxShadow: '0 12px 30px rgba(15,43,91,.24)',
      }}
    >
      <h3 style={{ margin: 0, fontSize: 19, fontWeight: 800, lineHeight: 1.3 }}>{t.consult_title}</h3>
      <p style={{ margin: '10px 0 18px', fontSize: 13.5, color: 'rgba(255,255,255,.82)', lineHeight: 1.5 }}>
        {t.consult_desc}
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr 1fr',
          gap: 8,
          marginBottom: 18,
        }}
      >
        {consultServices.map((s) => {
          const Icon = ICONS[s.icon];
          return (
            <div
              key={s.labelKey}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 7,
                padding: '12px 4px',
                background: 'rgba(255,255,255,.12)',
                borderRadius: 10,
              }}
            >
              <span style={{ display: 'flex' }}>
                <Icon size={20} />
              </span>
              <span style={{ fontSize: 11.5, fontWeight: 600, textAlign: 'center' }}>
                {t[s.labelKey as keyof typeof t]}
              </span>
            </div>
          );
        })}
      </div>
      <button
        onClick={onConsult}
        className="btn"
        style={{
          width: '100%',
          height: 50,
          border: 'none',
          borderRadius: 12,
          background: '#fff',
          color: '#123a7a',
          fontSize: 15,
          fontWeight: 800,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        {t.consult_btn}
        <ArrowRight size={18} strokeWidth={2.2} />
      </button>
      <div
        style={{
          marginTop: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 9,
          fontSize: 13,
          color: 'rgba(255,255,255,.9)',
        }}
      >
        <a
          href={`tel:${siteContact.phone.replace(/-/g, '')}`}
          style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'inherit', textDecoration: 'none' }}
        >
          <Phone size={15} />
          {siteContact.phone}
        </a>
        <a
          href={`mailto:${siteContact.email}`}
          style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'inherit', textDecoration: 'none' }}
        >
          <Mail size={15} />
          {siteContact.email}
        </a>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Clock size={15} />
          {t.consult_hours}
        </div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,.72)' }}>{t.consult_langs}</div>
      </div>
    </div>
  );
}
