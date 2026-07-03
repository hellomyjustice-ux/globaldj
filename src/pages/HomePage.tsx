import { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import MobileConsultBar from '../components/layout/MobileConsultBar';
import Hero from '../components/home/Hero';
import CategoryStrip from '../components/home/CategoryStrip';
import LatestNews from '../components/home/LatestNews';
import HotspotMap from '../components/home/HotspotMap';
import Weekend from '../components/home/Weekend';
import LivingShortcuts from '../components/home/LivingShortcuts';
import ConsultCard from '../components/home/ConsultCard';
import Newsletter from '../components/home/Newsletter';
import ConsultModal from '../components/consult/ConsultModal';

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const openConsult = () => setModalOpen(true);

  return (
    <div style={{ minHeight: '100vh' }}>
      <Header onConsult={openConsult} />
      <Hero onConsult={openConsult} />
      <CategoryStrip />

      <main style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px 56px' }}>
        <div
          className="main-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr)',
            gap: 28,
            alignItems: 'start',
          }}
        >
          {/* 왼쪽: 주말 행사(대형) + 지도 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
            <Weekend />
            <HotspotMap />
          </div>

          {/* 오른쪽: 뉴스(텍스트) + 생활 + 상담 + 뉴스레터 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <LatestNews />
            <LivingShortcuts />
            <ConsultCard onConsult={openConsult} />
            <Newsletter />
          </div>
        </div>
      </main>

      <Footer />
      <MobileConsultBar onConsult={openConsult} />
      <ConsultModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
