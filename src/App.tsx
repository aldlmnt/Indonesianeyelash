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
import { QualityDetailPage } from './pages/QualityDetailPage';
import { ServiceDetailPage, ServiceType } from './pages/ServiceDetailPage';
import { InquiryModal } from './components/inquiry/InquiryModal';
import { CategoryFilterType } from './types';
import { LanguageProvider } from './i18n/LanguageContext';
import { SEOHead, SEOProps } from './components/common/SEOHead';
import { PRODUCTS } from './data/products';

function AppContent() {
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
  // Store scroll positions of routes so browser back navigation can restore scroll faithfully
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

    // 1. Temporarily disable smooth scroll so the jump to 0,0 is instantaneous
    html.style.scrollBehavior = 'auto';
    body.style.scrollBehavior = 'auto';

    // 2. Set scrollRestoration to manual during forward transition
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

    // 3. Immediate reset
    reset();

    // 4. Reset on next animation frame
    requestAnimationFrame(reset);

    // 5. Scheduled resets to counter iOS Safari's delayed image/layout restoration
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

  // When route state changes, if this was a forward navigation, reset to top
  useEffect(() => {
    if (isForwardNavRef.current) {
      forceScrollToTop();
      isForwardNavRef.current = false;
    }
  }, [currentPage, selectedProductId, selectedService, selectedTutorial, selectedCategory]);

  // Routing synchronization for pathname and hash
  useEffect(() => {
    const handleRouteChange = () => {
      const pathname = window.location.pathname.replace(/\/$/, '');
      const cleanPath = pathname.replace(/^\//, '').toLowerCase();
      const hash = window.location.hash.replace('#', '').replace(/\/$/, '').trim();

      // Dedicated tutorial routes (e.g. /tutorials/cluster-lashes or #tutorials/cluster-lashes)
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
        // Root / Home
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

    // Initial check
    handleRouteChange();

    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Navigation handler
  const handleNavigate = (page: string, extra?: string) => {
    // 1. Record current scroll position for the current page before navigating away
    const prevKey = getCurrentRouteKey();
    const currentY = window.scrollY || document.documentElement.scrollTop || 0;
    routeScrollPositionsRef.current.set(prevKey, currentY);

    // 2. Mark as forward navigation and trigger immediate reset
    isForwardNavRef.current = true;
    forceScrollToTop();

    // 3. Update route state and URL cleanly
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
        window.history.pushState(null, '', targetUrl);
      }
    } else if (page === 'products') {
      setSelectedTutorial(null);
      setSelectedProductId(null);
      setCurrentPage('products');
      if (extra && ['cluster', 'magnetic', 'regular', 'eyeliner-magnetic', 'all'].includes(extra)) {
        setSelectedCategory(extra as CategoryFilterType);
        window.history.pushState(null, '', `/#products/${extra}`);
      } else {
        window.history.pushState(null, '', '/#products');
      }
    } else if (page === 'product-detail' && extra) {
      setSelectedTutorial(null);
      setSelectedProductId(extra);
      setSelectedService(null);
      setCurrentPage('product-detail');
      window.history.pushState(null, '', `/#product/${extra}`);
    } else if (page === 'service-detail' || page.startsWith('service') || page.startsWith('services/')) {
      const sId = (extra || (page.startsWith('services/') ? page.split('/')[1] : (page.startsWith('service-') ? page.replace('service-', '') : page))) as ServiceType;
      const validService: ServiceType = ['oem', 'odm', 'private-label', 'moq-production', 'quality-development'].includes(sId)
        ? sId
        : 'quality-development';
      setSelectedTutorial(null);
      setSelectedProductId(null);
      setSelectedService(validService);
      setCurrentPage('service-detail');
      window.history.pushState(null, '', `/#services/${validService}`);
    } else if (page === 'quality-development') {
      setSelectedTutorial(null);
      setSelectedProductId(null);
      setSelectedService('quality-development');
      setCurrentPage('service-detail');
      window.history.pushState(null, '', '/#services/quality-development');
    } else {
      setSelectedTutorial(null);
      setSelectedProductId(null);
      setSelectedService(null);
      setCurrentPage(page);
      if (page === 'home') {
        window.history.pushState(null, '', '/');
      } else {
        window.history.pushState(null, '', `/#${page}`);
      }
    }
  };

  const handleOpenInquiry = (productName?: string) => {
    setPreselectedInquiryProduct(productName || '');
    setInquiryModalOpen(true);
  };

  // Compute unique SEO metadata per route state
  const getSEOData = (): SEOProps => {
    const baseUrl = 'https://www.indonesianeyelash.my.id';

    if (currentPage === 'products') {
      const catTitles: Record<string, string> = {
        all: 'Wholesale Eyelash Catalog | Cluster, Magnetic & Regular Lashes | SENTRA DIGIMARKET',
        cluster: 'DIY Cluster Lashes Wholesale & OEM Manufacturer | SENTRA DIGIMARKET',
        magnetic: 'Magnetic False Eyelashes Wholesale & OEM Sourcing | SENTRA DIGIMARKET',
        regular: 'Regular Strip False Eyelashes Factory Wholesale | SENTRA DIGIMARKET',
        'eyeliner-magnetic': 'Magnetic Eyelash Adhesive & Eyeliner Wholesale | SENTRA DIGIMARKET',
      };
      const catDescriptions: Record<string, string> = {
        all: 'Explore our B2B false eyelash catalog. Premium handcrafted cluster lashes, magnetic eyelashes, regular strip lashes, and magnetic eyeliners direct from Indonesian factory.',
        cluster: 'Wholesale DIY cluster lashes manufactured with lightweight PBT fibers in Indonesia. Low MOQ, customizable cluster density, and private label packaging.',
        magnetic: 'OEM magnetic false eyelashes with ultra-fine micro magnets for easy glue-free application. Bulk wholesale and private label manufacturing in Indonesia.',
        regular: 'Artisan handcrafted regular strip false eyelashes. 3D faux mink and synthetic Korean PBT lashes for beauty brands and salon distributors worldwide.',
        'eyeliner-magnetic': 'Waterproof, smudge-resistant magnetic eyeliner and lash adhesive formula. Safe, dermatologist-tested private label eye makeup solutions.',
      };

      const title = catTitles[selectedCategory] || catTitles.all;
      const description = catDescriptions[selectedCategory] || catDescriptions.all;
      const canonicalUrl = `${baseUrl}/products`;

      return {
        title,
        description,
        canonicalUrl,
        keywords: 'eyelash catalog wholesale, cluster lashes manufacturer, magnetic eyelashes oem, private label false lashes, indonesian lash factory',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: title,
          description,
          url: canonicalUrl,
          publisher: {
            '@type': 'Organization',
            name: 'SENTRA DIGIMARKET',
            url: baseUrl,
          },
        },
      };
    }

    if (currentPage === 'product-detail' && selectedProductId) {
      const product = PRODUCTS.find((p) => p.id === selectedProductId);
      if (product) {
        const title = `${product.name} | Eyelash Manufacturer Indonesia | SENTRA DIGIMARKET`;
        const description = `Wholesale ${product.name} (${product.code}). ${product.categoryLabel} featuring ${product.styleProfile} style and ${product.bandType} band. Available for OEM, ODM, and Private Label production in Indonesia.`;
        const canonicalUrl = `${baseUrl}/#product/${product.id}`;
        return {
          title,
          description,
          canonicalUrl,
          ogImage: product.imageUrl,
          keywords: `${product.name}, ${product.categoryLabel}, oem false eyelashes, private label lashes indonesia, eyelash supplier`,
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            image: product.imageUrl,
            description: product.description,
            sku: product.code,
            mpn: product.code,
            brand: {
              '@type': 'Brand',
              name: 'SENTRA DIGIMARKET',
            },
            offers: {
              '@type': 'AggregateOffer',
              priceCurrency: 'USD',
              price: '0.00',
              availability: 'https://schema.org/InStock',
              seller: {
                '@type': 'Organization',
                name: 'SENTRA DIGIMARKET',
              },
            },
          },
        };
      }
    }

    if (currentPage === 'service-detail' || currentPage === 'quality-development') {
      const sType = selectedService || 'quality-development';
      const serviceSEO: Record<string, { title: string; description: string; canonical: string; keywords: string }> = {
        oem: {
          title: 'OEM Eyelash Manufacturer Indonesia | Custom Lash Production | SENTRA DIGIMARKET',
          description: 'Full-service OEM false eyelash manufacturing in Indonesia. Custom lash styles, premium synthetic PBT fibers, private molding, and strict quality control for beauty brands.',
          canonical: `${baseUrl}/services/oem`,
          keywords: 'oem eyelash manufacturer, custom false eyelashes, contract lash manufacturing indonesia, oem private label eyelashes',
        },
        odm: {
          title: 'ODM Eyelash Solutions & Product Design | SENTRA DIGIMARKET',
          description: 'Turnkey ODM eyelash solutions. Trend-driven lash concepts, catalog formula development, packaging engineering, and ready-to-market false eyelashes.',
          canonical: `${baseUrl}/services/odm`,
          keywords: 'odm eyelash solutions, turnkey false eyelashes, eyelash product design, custom lash manufacturer indonesia',
        },
        'private-label': {
          title: 'Private Label Eyelashes Manufacturer | Custom Branding | SENTRA DIGIMARKET',
          description: 'Launch your lash brand with private label eyelash manufacturing in Indonesia. Custom packaging palettes, logo foil stamping, barcoding, and retail-ready lash lines.',
          canonical: `${baseUrl}/services/private-label`,
          keywords: 'private label eyelashes, custom lash packaging, private label falsies manufacturer, indonesian lash factory branding',
        },
        'moq-production': {
          title: 'Flexible MOQ Eyelash Production | Scalable Factory | SENTRA DIGIMARKET',
          description: 'Low 100 MOQ false eyelash manufacturing. Scalable production capacity from small boutique orders to commercial high-volume container exports.',
          canonical: `${baseUrl}/services/moq-production`,
          keywords: 'low moq eyelash manufacturer, small batch false eyelashes, flexible lash production, wholesale lash supplier indonesia',
        },
        'quality-development': {
          title: 'Quality & Product Development | Eyelash Factory Indonesia | SENTRA DIGIMARKET',
          description: 'Rigorous multi-stage eyelash quality control and bespoke lash development. Artisan craftsmanship, curl retention testing, and export-grade false eyelashes.',
          canonical: `${baseUrl}/services/quality-development`,
          keywords: 'eyelash quality control, lash product development, handcrafted eyelashes purbalingga, cosmetic grade false eyelashes',
        },
      };

      const meta = serviceSEO[sType] || serviceSEO['quality-development'];
      return {
        title: meta.title,
        description: meta.description,
        canonicalUrl: meta.canonical,
        keywords: meta.keywords,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: meta.title,
          description: meta.description,
          provider: {
            '@type': 'Organization',
            name: 'SENTRA DIGIMARKET',
            url: baseUrl,
          },
          areaServed: 'Worldwide',
          serviceType: 'Eyelash Manufacturing',
        },
      };
    }

    if (currentPage === 'tutorial') {
      const tut = selectedTutorial || 'cluster';
      if (tut === 'cluster') {
        return {
          title: 'Cluster Lashes Application & Sourcing Guide | SENTRA DIGIMARKET',
          description: 'Professional guide on applying, styling, and sourcing DIY cluster lashes from Indonesia. Step-by-step application technique and volume customization.',
          canonicalUrl: `${baseUrl}/tutorials/cluster-lashes`,
          keywords: 'cluster lashes tutorial, how to apply cluster lashes, diy lash extensions, cluster lashes wholesale indonesia',
        };
      }
      return {
        title: 'Magnetic Eyelashes Application & Manufacturing Guide | SENTRA DIGIMARKET',
        description: 'Comprehensive guide to magnetic eyelashes and magnetic eyeliner application. Learn how high-grade micro-magnets provide secure, glue-free all-day wear.',
        canonicalUrl: `${baseUrl}/tutorials/magnetic-lashes`,
        keywords: 'magnetic eyelashes tutorial, how to use magnetic lashes, magnetic eyeliner instructions, oem magnetic lashes',
      };
    }

    if (currentPage === 'about') {
      return {
        title: 'About Us | Eyelash Manufacturer in Purbalingga Indonesia | SENTRA DIGIMARKET',
        description: 'Learn about Sentra Digimarket, Indonesia\'s trusted eyelash manufacturing partner in Purbalingga. Artisan handcrafting, ethical production, and global exports.',
        canonicalUrl: `${baseUrl}/about`,
        keywords: 'about sentra digimarket, purbalingga eyelash factory, indonesian eyelash company, ethical false eyelash manufacturer',
      };
    }

    if (currentPage === 'contact') {
      return {
        title: 'Contact Eyelash Manufacturer | Request Samples & Quotes | SENTRA DIGIMARKET',
        description: 'Contact Sentra Digimarket for wholesale eyelash inquiries, custom OEM/ODM quotes, free samples, and private label consultations. Fast response from our factory team.',
        canonicalUrl: `${baseUrl}/contact`,
        keywords: 'contact eyelash manufacturer, request eyelash samples, oem lash quote, indonesian eyelash supplier contact',
      };
    }

    if (currentPage === 'results') {
      return {
        title: 'Eyelash Gallery & Production Results | SENTRA DIGIMARKET',
        description: 'View high-resolution photography of our manufactured false eyelashes, cluster styles, magnetic lashes, and precision craftsmanship produced in Indonesia.',
        canonicalUrl: `${baseUrl}/results`,
        keywords: 'eyelash look results, false eyelash portfolio, lash extension references, indonesian eyelash factory gallery',
      };
    }

    // Default: Homepage (Requirement 2: "Eyelash Manufacturer Indonesia | SENTRA DIGIMARKET")
    return {
      title: 'Eyelash Manufacturer Indonesia | SENTRA DIGIMARKET',
      description: 'Leading eyelash manufacturer in Indonesia. We provide OEM, ODM, and private label false eyelash manufacturing, flexible MOQ, and export-grade quality for global beauty brands.',
      canonicalUrl: `${baseUrl}/`,
      keywords: 'eyelash manufacturer indonesia, oem eyelashes, odm eyelashes, private label eyelashes, false eyelash factory, cluster lashes wholesale, magnetic eyelashes manufacturer, indonesian eyelash supplier',
    };
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900 font-sans selection:bg-stone-900 selection:text-white">
      {/* Dynamic SEO Meta & Canonical URL Management */}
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
