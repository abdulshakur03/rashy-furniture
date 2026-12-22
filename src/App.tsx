import { HashRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { ToastContainer } from './components/ToastContainer';
import { ScrollToTop } from './components/PageMeta';
import { HomePage } from './pages/HomePage';
import { FurniturePage } from './pages/FurniturePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { InteriorDesignPage } from './pages/InteriorDesignPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <HashRouter>
      <CartProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-surface text-on-surface">
          <Header />
          <main className="flex-1 w-full">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/furniture" element={<FurniturePage />} />
              <Route path="/furniture/:slug" element={<ProductDetailPage />} />
              <Route path="/interior-design" element={<InteriorDesignPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <CartDrawer />
        <WhatsAppFloat />
        <ToastContainer />
      </CartProvider>
    </HashRouter>
  );
}
