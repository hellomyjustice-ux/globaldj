import { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import MobileConsultBar from './MobileConsultBar';
import ConsultModal from '../consult/ConsultModal';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header onConsult={() => setModalOpen(true)} />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
      <MobileConsultBar onConsult={() => setModalOpen(true)} />
      <ConsultModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
