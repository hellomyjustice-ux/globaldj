import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import NewsListPage from './pages/NewsListPage';
import PlacesPage from './pages/PlacesPage';
import LivingPage from './pages/LivingPage';
import LivingDetailPage from './pages/LivingDetailPage';
import VisaPage from './pages/VisaPage';
import FaqPage from './pages/FaqPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/news" element={<NewsListPage />} />
        <Route path="/places" element={<PlacesPage />} />
        {/* Legacy routes — redirect to consolidated page */}
        <Route path="/weekend" element={<Navigate to="/places" replace />} />
        <Route path="/food" element={<Navigate to="/places" replace />} />
        <Route path="/living" element={<LivingPage />} />
        <Route path="/living/:slug" element={<LivingDetailPage />} />
        <Route path="/visa" element={<VisaPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
