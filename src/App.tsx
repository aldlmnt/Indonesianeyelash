/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ResultsPage } from './pages/ResultsPage';
import { TutorialPage } from './pages/TutorialPage';
import { ServiceDetailPage, ServiceType } from './pages/ServiceDetailPage';
import { InquiryModal } from './components/inquiry/InquiryModal';
import { CategoryFilterType } from './types';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { SEOHead, SEOProps } from './components/common/SEOHead';
import { PRODUCTS } from './data/products';
import { getSEOForRoute } from './seo/routesSEO';

function AppContent() {
  const { language, setLanguage } = useLanguage();
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilterType>('all');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedTutorial, setSelectedTutorial] = useState<'cluster' | 'magnetic' | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);

  // Inquiry Modal State
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [preselectedInquiryProduct, setPreselectedInquiryProduct] = useState<string>('');

  // Track forward navigation vs. browser back/forward history navigation
  const isForwardNavRef = useRef<boolean>(false);
  const routeScrollPositionsRef = useRef<Map<string, number>>(new Map());

  // Helper to get current location signature
  const getCurrentRouteKey = () => {
    return window.location.pathname + window.location.hash;
  };

  // Robust iOS Safari compatible scroll-to-top execution
  const forceScrollToTop = () => {
    const html = document.documentElement;
    const body = document.body;
    const originalHtmlScroll = html.style.scrollBehavior;
    const originalBodyScroll = body.style.scrollBehavior;

    html.style.scrollBehavior = 'auto';
    body.style.scrollBehavior = 'auto';

    if ('scrollRestoration' in window.history) {
      try {
        window.history.scrollRestoration = 'manual';
      } catch {
        // ignore
      }
    }

    const reset = () => {
      window.scrollTo(0, 0);
      html.scrollTop = 0;
      body.scrollTop = 0;
    };

    reset();
    requestAnimationFrame(reset);

    const t1 = setTimeout(reset, 50);
    const t2 = setTimeout(reset, 150);
    const t3 = setTimeout(() => {
      reset();
      html.style.scrollBehavior = originalHtmlScroll;
      body.style.scrollBehavior = originalBodyScroll;
      if ('scrollRestoration' in window.history) {
        try {
          window.history.scrollRestoration = 'auto';
        } catch {
          // ignore
        }
      }
    }, 250);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  };

  useEffect(() => {
    if (isForwardNavRef.current) {
      forceScrollToTop();
      isForwardNavRef.current = false;
    }
  }, [currentPage, selectedProductId, selectedService, selectedTutorial, selectedCategory]);

  // Routing synchronization for bilingual pathname and hash
  useEffect(() => {
    const handleRouteChange = () => {
      const rawPath = window.location.pathname.replace(/\/$/, '') || '/';
      const lowerPath = rawPath.toLowerCase();

      // 1. Extract language prefix (/id or /en) if present
      let detectedLang: 'ENG' | 'ID' | null = null;
      let pathWithoutLang = lowerPath;

      if (lowerPath === '/id' || lowerPath.startsWith('/id/')) {
        detectedLang = 'ID';
        pathWithoutLang = lowerPath.replace(/^\/id(\/|$)/, '/');
      } else if (lowerPath === '/en' || lowerPath.startsWith('/en/')) {
        detectedLang = 'ENG';
        pathWithoutLang = lowerPath.replace(/^\/en(\/|$)/, '/');
      }

      if (detectedLang && detectedLang !== language) {
        setLanguage(detectedLang);
      }

      const cleanPath = pathWithoutLang.replace(/^\//, '').replace(/\/$/, '').trim();
      const hash = window.location.hash.replace('#', '').replace(/\/$/, '').trim();

      // Tutorial routes
      if (
        cleanPath === 'tutorials/cluster-lashes' ||
        cleanPath === 'tutorial/cluster-lashes' ||
        cleanPath === 'tutorial/cluster' ||
        hash === 'tutorials/cluster-lashes' ||
        hash === 'tutorial/cluster-lashes' ||
        hash === 'tutorial/cluster'
      ) {
        setCurrentPage('tutorial');
        setSelectedTutorial('cluster');
        setSelectedCategory('cluster');
        setSelectedProductId(null);
        setSelectedService(null);
        return;
      }

      if (
        cleanPath === 'tutorials/magnetic-lashes' ||
        cleanPath === 'tutorial/magnetic-lashes' ||
        cleanPath === 'tutorial/magnetic' ||
        hash === 'tutorials/magnetic-lashes' ||
        hash === 'tutorial/magnetic-lashes' ||
        hash === 'tutorial/magnetic'
      ) {
        setCurrentPage('tutorial');
        setSelectedTutorial('magnetic');
        setSelectedCategory('magnetic');
        setSelectedProductId(null);
        setSelectedService(null);
        return;
      }

      // Service Detail routes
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

      const matchedService = serviceRoutes[cleanPath] || serviceRoutes[hash];

      if (matchedService) {
        setCurrentPage('service-detail');
        setSelectedService(matchedService);
        setSelectedTutorial(null);
        setSelectedProductId(null);
        return;
      }

      // Standard routes
      if (cleanPath === 'products' || hash === 'products') {
        setCurrentPage('products');
        setSelectedCategory('all');
        setSelectedTutorial(null);
        setSelectedProductId(null);
        setSelectedService(null);
      } else if (cleanPath.startsWith('products/') || hash.startsWith('products/')) {
        const cat = (cleanPath.startsWith('products/') ? cleanPath.split('/')[1] : hash.split('/')[1]) as CategoryFilterType;
        if (['all', 'cluster', 'magnetic', 'regular', 'eyeliner-magnetic'].includes(cat)) {
          setSelectedCategory(cat);
        }
        setCurrentPage('products');
        setSelectedTutorial(null);
        setSelectedProductId(null);
        setSelectedService(null);
      } else if (cleanPath.startsWith('product/') || hash.startsWith('product/')) {
        const prodId = cleanPath.startsWith('product/') ? cleanPath.split('/')[1] : hash.split('/')[1];
        if (prodId) {
          setSelectedProductId(prodId);
          setSelectedTutorial(null);
          setSelectedService(null);
          setCurrentPage('product-detail');
        }
      } else if (cleanPath === 'about' || hash === 'about') {
        setCurrentPage('about');
        setSelectedTutorial(null);
        setSelectedProductId(null);
        setSelectedService(null);
      } else if (cleanPath === 'results' || hash === 'results') {
        setCurrentPage('results');
        setSelectedTutorial(null);
        setSelectedProductId(null);
        setSelectedService(null);
      } else if (cleanPath === 'contact' || hash === 'contact') {
        setCurrentPage('contact');
        setSelectedTutorial(null);
        setSelectedProductId(null);
        setSelectedService(null);
      } else {
        setCurrentPage('home');
        setSelectedTutorial(null);
        setSelectedProductId(null);
        setSelectedService(null);
      }
    };

    const handlePopState = () => {
      isForwardNavRef.current = false;
      handleRouteChange();
      const currentKey = getCurrentRouteKey();
      const savedY = routeScrollPositionsRef.current.get(currentKey);
      if (typeof savedY === 'number') {
        requestAnimationFrame(() => {
          window.scrollTo(0, savedY);
        });
        setTimeout(() => {
          window.scrollTo(0, savedY);
        }, 50);
      }
    };

    handleRouteChange();

    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [language, setLanguage]);

  // Multilingual Navigation handler
  const handleNavigate = (page: string, extra?: string) => {
    const prevKey = getCurrentRouteKey();
    const currentY = window.scrollY || document.documentElement.scrollTop || 0;
    routeScrollPositionsRef.current.set(prevKey, currentY);

    isForwardNavRef.current = true;
    forceScrollToTop();

    const langPrefix = language === 'ID' ? '/id' : '/en';

    if (page === 'tutorial' || page.startsWith('tutorial')) {
      const cat =
        extra === 'magnetic' || extra === 'magnetic-lashes' || page === 'tutorial-magnetic'
          ? 'magnetic'
          : 'cluster';
      setSelectedTutorial(cat);
      setSelectedCategory(cat);
      setSelectedProductId(null);
      setSelectedService(null);
      setCurrentPage('tutorial');
      const targetUrl = `${langPrefix}/tutorials/${cat}-lashes`;
      if (window.location.pathname !== targetUrl) {
        window.history.pushState(null, '', targetUrl);
      }
    } else if (page === 'products') {
      setSelectedTutorial(null);
      setSelectedProductId(null);
      setSelectedService(null);
      setCurrentPage('products');
      if (extra && ['cluster', 'magnetic', 'regular', 'eyeliner-magnetic'].includes(extra)) {
        setSelectedCategory(extra as CategoryFilterType);
        window.history.pushState(null, '', `${langPrefix}/products/${extra}`);
      } else {
        setSelectedCategory('all');
        window.history.pushState(null, '', `${langPrefix}/products`);
      }
    } else if (page === 'product-detail' && extra) {
      setSelectedTutorial(null);
      setSelectedProductId(extra);
      setSelectedService(null);
      setCurrentPage('product-detail');
      window.history.pushState(null, '', `${langPrefix}/product/${extra}`);
    } else if (page === 'service-detail' || page.startsWith('service') || page.startsWith('services/')) {
      const sId = (extra || (page.startsWith('services/') ? page.split('/')[1] : (page.startsWith('service-') ? page.replace('service-', '') : page))) as ServiceType;
      const validService: ServiceType = ['oem', 'odm', 'private-label', 'moq-production', 'quality-development'].includes(sId)
        ? sId
        : 'quality-development';
      setSelectedTutorial(null);
      setSelectedProductId(null);
      setSelectedService(validService);
      setCurrentPage('service-detail');
      window.history.pushState(null, '', `${langPrefix}/services/${validService}`);
    } else if (page === 'quality-development') {
      setSelectedTutorial(null);
      setSelectedProductId(null);
      setSelectedService('quality-development');
      setCurrentPage('service-detail');
      window.history.pushState(null, '', `${langPrefix}/services/quality-development`);
    } else if (page === 'home') {
      setSelectedTutorial(null);
      setSelectedProductId(null);
      setSelectedService(null);
      setCurrentPage('home');
      window.history.pushState(null, '', `${langPrefix}/`);
    } else {
      setSelectedTutorial(null);
      setSelectedProductId(null);
      setSelectedService(null);
      setCurrentPage(page);
      window.history.pushState(null, '', `${langPrefix}/${page}`);
    }
  };

  const handleOpenInquiry = (productName?: string) => {
    setPreselectedInquiryProduct(productName || '');
    setInquiryModalOpen(true);
  };

  // Compute unique bilingual SEO metadata synced directly with routesSEO
  const getSEOData = (): SEOProps => {
    const langPrefix = language === 'ID' ? '/id' : '/en';
    let targetPath = `${langPrefix}/`;

    if (currentPage === 'products') {
      targetPath = `${langPrefix}/products`;
    } else if (currentPage === 'service-detail' || currentPage === 'quality-development') {
      targetPath = `${langPrefix}/services/${selectedService || 'quality-development'}`;
    } else if (currentPage === 'tutorial') {
      targetPath = `${langPrefix}/tutorials/${selectedTutorial || 'cluster'}-lashes`;
    } else if (currentPage === 'about') {
      targetPath = `${langPrefix}/about`;
    } else if (currentPage === 'contact') {
      targetPath = `${langPrefix}/contact`;
    } else if (currentPage === 'results') {
      targetPath = `${langPrefix}/results`;
    } else if (currentPage === 'product-detail' && selectedProductId) {
      const product = PRODUCTS.find((p) => p.id === selectedProductId);
      if (product) {
        const isId = language === 'ID';
        const langCode = isId ? 'id' : 'en';
        const baseUrl = 'https://www.indonesianeyelash.my.id';
        const enUrl = `${baseUrl}/en/product/${product.id}`;
        const idUrl = `${baseUrl}/id/product/${product.id}`;
        return {
          title: isId
            ? `${product.name} | Pabrik Bulu Mata Palsu Indonesia | SENTRA DIGIMARKET`
            : `${product.name} | Eyelash Manufacturer Indonesia | SENTRA DIGIMARKET`,
          description: isId
            ? `Grosir ${product.name} (${product.code}). ${product.categoryLabel} gaya ${product.styleProfile} dengan tipe band ${product.bandType}. Tersedia untuk produksi maklon OEM, ODM, dan Private Label di Indonesia.`
            : `Wholesale ${product.name} (${product.code}). ${product.categoryLabel} featuring ${product.styleProfile} style and ${product.bandType} band. Available for OEM, ODM, and Private Label production in Indonesia.`,
          canonicalUrl: isId ? idUrl : enUrl,
          enUrl,
          idUrl,
          xDefaultUrl: enUrl,
          lang: langCode,
          ogImage: product.imageUrl,
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            image: product.imageUrl,
            description: isId ? `Bulu mata palsu ${product.name}` : product.description,
            sku: product.code,
            mpn: product.code,
            inLanguage: langCode,
            brand: {
              '@type': 'Brand',
              name: 'SENTRA DIGIMARKET',
            },
          },
        };
      }
    }

    const data = getSEOForRoute(targetPath);
    return {
      title: data.title,
      description: data.description,
      canonicalUrl: data.canonicalUrl,
      enUrl: data.enUrl,
      idUrl: data.idUrl,
      xDefaultUrl: data.xDefaultUrl,
      lang: data.lang,
      keywords: data.keywords,
      ogType: data.ogType,
      ogImage: data.ogImage,
      jsonLd: data.jsonLd,
    };
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900 font-sans selection:bg-stone-900 selection:text-white">
      {/* Dynamic Bilingual SEO Meta, Canonical & Hreflang Alternates */}
      <SEOHead {...getSEOData()} />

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
