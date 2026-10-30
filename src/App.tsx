/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ResultsPage } from './pages/ResultsPage';
import { TutorialPage } from './pages/TutorialPage';
import { QualityDetailPage } from './pages/QualityDetailPage';
import { ServiceDetailPage, ServiceType } from './pages/ServiceDetailPage';
import { InquiryModal } from './components/inquiry/InquiryModal';
import { CategoryFilterType } from './types';
import { LanguageProvider } from './i18n/LanguageContext';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilterType>('all');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedTutorial, setSelectedTutorial] = useState<'cluster' | 'magnetic' | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);

  // Inquiry Modal State
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [preselectedInquiryProduct, setPreselectedInquiryProduct] = useState<string>('');

  // Routing synchronization for pathname and hash
  useEffect(() => {
    const handleRouteChange = () => {
      const pathname = window.location.pathname.replace(/\/$/, '');
      const hash = window.location.hash.replace('#', '').replace(/\/$/, '').trim();

      // Dedicated tutorial routes (e.g. /tutorials/cluster-lashes or #tutorials/cluster-lashes)
      if (
        pathname === '/tutorials/cluster-lashes' ||
        hash === 'tutorials/cluster-lashes' ||
        hash === 'tutorial/cluster-lashes' ||
        hash === 'tutorial/cluster'
      ) {
        setCurrentPage('tutorial');
        setSelectedTutorial('cluster');
        setSelectedCategory('cluster');
        setSelectedProductId(null);
        return;
      }

      if (
        pathname === '/tutorials/magnetic-lashes' ||
        hash === 'tutorials/magnetic-lashes' ||
        hash === 'tutorial/magnetic-lashes' ||
        hash === 'tutorial/magnetic'
      ) {
        setCurrentPage('tutorial');
        setSelectedTutorial('magnetic');
        setSelectedCategory('magnetic');
        setSelectedProductId(null);
        return;
      }

      // Dedicated Service Detail routes (OEM, ODM, Private Label, Flexible MOQ, Quality)
      const serviceRoutes: { [key: string]: ServiceType } = {
        'services/oem': 'oem',
        'oem': 'oem',
        'services/odm': 'odm',
        'odm': 'odm',
        'services/private-label': 'private-label',
        'private-label': 'private-label',
        'services/moq-production': 'moq-production',
        'moq-production': 'moq-production',
        'services/quality-development': 'quality-development',
        'quality-development': 'quality-development',
        'quality-product-development': 'quality-development',
      };

      const matchedService =
        serviceRoutes[pathname.replace(/^\//, '')] || serviceRoutes[hash];

      if (matchedService) {
        setCurrentPage('service-detail');
        setSelectedService(matchedService);
        setSelectedTutorial(null);
        setSelectedProductId(null);
        return;
      }

      // Standard routes
      if (!hash || hash === 'home') {
        setCurrentPage('home');
        setSelectedTutorial(null);
        setSelectedProductId(null);
        setSelectedService(null);
      } else if (hash === 'products') {
        setCurrentPage('products');
        setSelectedTutorial(null);
        setSelectedProductId(null);
        setSelectedService(null);
      } else if (hash.startsWith('products/')) {
        const cat = hash.split('/')[1] as CategoryFilterType;
        if (['all', 'cluster', 'magnetic', 'regular', 'eyeliner-magnetic'].includes(cat)) {
          setSelectedCategory(cat);
        }
        setCurrentPage('products');
        setSelectedTutorial(null);
        setSelectedProductId(null);
        setSelectedService(null);
      } else if (hash.startsWith('product/')) {
        const prodId = hash.split('/')[1];
        if (prodId) {
          setSelectedProductId(prodId);
          setSelectedTutorial(null);
          setSelectedService(null);
          setCurrentPage('product-detail');
        }
      } else if (hash === 'about') {
        setCurrentPage('about');
        setSelectedTutorial(null);
        setSelectedProductId(null);
        setSelectedService(null);
      } else if (hash === 'results') {
        setCurrentPage('results');
        setSelectedTutorial(null);
        setSelectedProductId(null);
        setSelectedService(null);
      } else if (hash === 'contact') {
        setCurrentPage('contact');
        setSelectedTutorial(null);
        setSelectedProductId(null);
        setSelectedService(null);
      }
    };

    // Initial check
    handleRouteChange();

    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  // Navigation handler
  const handleNavigate = (page: string, extra?: string) => {
    if (page === 'tutorial' || page.startsWith('tutorial')) {
      const cat =
        extra === 'magnetic' || extra === 'magnetic-lashes' || page === 'tutorial-magnetic'
          ? 'magnetic'
          : 'cluster';
      setSelectedTutorial(cat);
      setSelectedCategory(cat);
      setSelectedProductId(null);
      setCurrentPage('tutorial');
      const targetUrl = `/tutorials/${cat}-lashes`;
      if (window.location.pathname !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }
    } else if (page === 'products') {
      setSelectedTutorial(null);
      setSelectedProductId(null);
      setCurrentPage('products');
      if (extra && ['cluster', 'magnetic', 'regular', 'eyeliner-magnetic', 'all'].includes(extra)) {
        setSelectedCategory(extra as CategoryFilterType);
        window.history.pushState({}, '', `/#products/${extra}`);
        window.location.hash = `products/${extra}`;
      } else {
        window.history.pushState({}, '', '/#products');
        window.location.hash = 'products';
      }
    } else if (page === 'product-detail' && extra) {
      setSelectedTutorial(null);
      setSelectedProductId(extra);
      setSelectedService(null);
      setCurrentPage('product-detail');
      window.history.pushState({}, '', `/#product/${extra}`);
      window.location.hash = `product/${extra}`;
    } else if (page === 'service-detail' || page.startsWith('service') || page.startsWith('services/')) {
      const sId = (extra || (page.startsWith('services/') ? page.split('/')[1] : (page.startsWith('service-') ? page.replace('service-', '') : page))) as ServiceType;
      const validService: ServiceType = ['oem', 'odm', 'private-label', 'moq-production', 'quality-development'].includes(sId)
        ? sId
        : 'quality-development';
      setSelectedTutorial(null);
      setSelectedProductId(null);
      setSelectedService(validService);
      setCurrentPage('service-detail');
      window.history.pushState({}, '', `#services/${validService}`);
      window.location.hash = `services/${validService}`;
    } else if (page === 'quality-development') {
      setSelectedTutorial(null);
      setSelectedProductId(null);
      setSelectedService('quality-development');
      setCurrentPage('service-detail');
      window.history.pushState({}, '', '#services/quality-development');
      window.location.hash = 'services/quality-development';
    } else {
      setSelectedTutorial(null);
      setSelectedProductId(null);
      setSelectedService(null);
      setCurrentPage(page);
      if (page === 'home') {
        window.history.pushState({}, '', '/');
        if (window.location.hash) {
          window.history.replaceState(null, '', window.location.pathname);
        }
      } else {
        const targetHash = `#${page}`;
        window.history.pushState({}, '', `/${targetHash}`);
        window.location.hash = page;
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenInquiry = (productName?: string) => {
    setPreselectedInquiryProduct(productName || '');
    setInquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900 font-sans selection:bg-stone-900 selection:text-white overflow-x-clip">
      {/* Navigation Bar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenInquiry={() => handleOpenInquiry()}
        isModalOpen={inquiryModalOpen}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenInquiry={handleOpenInquiry}
          />
        )}

        {currentPage === 'products' && (
          <ProductsPage
            initialCategory={selectedCategory}
            onSelectProduct={(id) => handleNavigate('product-detail', id)}
            onOpenInquiry={handleOpenInquiry}
            onNavigateTutorial={(cat) => handleNavigate('tutorial', cat)}
          />
        )}

        {currentPage === 'tutorial' && selectedTutorial && (
          <TutorialPage
            category={selectedTutorial}
            onNavigateHome={() => handleNavigate('home')}
          />
        )}

        {currentPage === 'product-detail' && selectedProductId && (
          <ProductDetailPage
            productId={selectedProductId}
            onBackToCatalog={() => handleNavigate('products')}
            onSelectProduct={(id) => handleNavigate('product-detail', id)}
            onOpenInquiry={handleOpenInquiry}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenInquiry={() => handleOpenInquiry()}
          />
        )}

        {currentPage === 'service-detail' && selectedService && (
          <ServiceDetailPage
            serviceId={selectedService}
            onNavigate={handleNavigate}
            onOpenInquiry={handleOpenInquiry}
          />
        )}

        {currentPage === 'quality-development' && (
          <ServiceDetailPage
            serviceId="quality-development"
            onNavigate={handleNavigate}
            onOpenInquiry={handleOpenInquiry}
          />
        )}

        {currentPage === 'results' && (
          <ResultsPage
            onOpenInquiry={handleOpenInquiry}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'contact' && <ContactPage />}
      </main>

      {/* Global Product Inquiry Modal */}
      <InquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        preselectedProduct={preselectedInquiryProduct}
      />

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenInquiry={() => handleOpenInquiry()}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
