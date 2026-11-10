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
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { SEOHead, SEOProps } from './components/common/SEOHead';
import { PRODUCTS } from './data/products';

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
  }, [language, setLanguage]);

  // Multilingual Navigation handler
  const handleNavigate = (page: string, extra?: string) => {
    // 1. Record current scroll position for the current page before navigating away
    const prevKey = getCurrentRouteKey();
    const currentY = window.scrollY || document.documentElement.scrollTop || 0;
    routeScrollPositionsRef.current.set(prevKey, currentY);

    // 2. Mark as forward navigation and trigger immediate reset
    isForwardNavRef.current = true;
    forceScrollToTop();

    // 3. Resolve language prefix (/en or /id)
    const langPrefix = language === 'ID' ? '/id' : '/en';

    // 4. Update route state and URL cleanly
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

  // Compute unique bilingual SEO metadata per route state
  const getSEOData = (): SEOProps => {
    const baseUrl = 'https://www.indonesianeyelash.my.id';
    const isId = language === 'ID';
    const langCode = isId ? 'id' : 'en';

    // 1. PRODUCTS PAGE
    if (currentPage === 'products') {
      const catTitlesEn: Record<string, string> = {
        all: 'Wholesale Eyelash Catalog | Cluster, Magnetic & Regular Lashes | SENTRA DIGIMARKET',
        cluster: 'DIY Cluster Lashes Wholesale & OEM Manufacturer | SENTRA DIGIMARKET',
        magnetic: 'Magnetic False Eyelashes Wholesale & OEM Sourcing | SENTRA DIGIMARKET',
        regular: 'Regular Strip False Eyelashes Factory Wholesale | SENTRA DIGIMARKET',
        'eyeliner-magnetic': 'Magnetic Eyelash Adhesive & Eyeliner Wholesale | SENTRA DIGIMARKET',
      };
      const catTitlesId: Record<string, string> = {
        all: 'Katalog Grosir Bulu Mata Palsu | Cluster, Magnet & Strip | SENTRA DIGIMARKET',
        cluster: 'Grosir & Maklon OEM Bulu Mata Cluster DIY Indonesia | SENTRA DIGIMARKET',
        magnetic: 'Grosir Bulu Mata Magnet & Pabrik OEM Indonesia | SENTRA DIGIMARKET',
        regular: 'Pabrik Grosir Bulu Mata Strip Reguler Buatan Tangan | SENTRA DIGIMARKET',
        'eyeliner-magnetic': 'Grosir Eyeliner Magnet & Lem Bulu Mata Khusus | SENTRA DIGIMARKET',
      };

      const catDescEn: Record<string, string> = {
        all: 'Explore our B2B false eyelash catalog. Premium handcrafted cluster lashes, magnetic eyelashes, regular strip lashes, and magnetic eyeliners direct from Indonesian factory.',
        cluster: 'Wholesale DIY cluster lashes manufactured with lightweight PBT fibers in Indonesia. Low MOQ, customizable cluster density, and private label packaging.',
        magnetic: 'OEM magnetic false eyelashes with ultra-fine micro magnets for easy glue-free application. Bulk wholesale and private label manufacturing in Indonesia.',
        regular: 'Artisan handcrafted regular strip false eyelashes. 3D faux mink and synthetic Korean PBT lashes for beauty brands and salon distributors worldwide.',
        'eyeliner-magnetic': 'Waterproof, smudge-resistant magnetic eyeliner and lash adhesive formula. Safe, dermatologist-tested private label eye makeup solutions.',
      };
      const catDescId: Record<string, string> = {
        all: 'Jelajahi katalog bulu mata palsu B2B kami. Bulu mata cluster buatan tangan, bulu mata magnet, strip reguler, dan eyeliner magnet langsung dari pabrik Indonesia.',
        cluster: 'Grosir bulu mata cluster DIY serat PBT ringan buatan tangan Indonesia. MOQ rendah, densitas kustom, dan kemasan private label untuk brand Anda.',
        magnetic: 'Manufaktur OEM bulu mata magnet dengan teknologi mikro-magnet presisi tanpa lem. Grosir massal dan private label langsung dari pabrik Indonesia.',
        regular: 'Bulu mata palsu strip reguler buatan tangan pengrajin Purbalingga. Serat sintetis Korea berkualitas ekspor untuk salon dan distributor kosmetik.',
        'eyeliner-magnetic': 'Formula eyeliner magnet tahan air dan anti luntur khusus bulu mata magnet. Solusi maklon kosmetik aman bersertifikasi untuk brand Anda.',
      };

      const title = isId ? (catTitlesId[selectedCategory] || catTitlesId.all) : (catTitlesEn[selectedCategory] || catTitlesEn.all);
      const description = isId ? (catDescId[selectedCategory] || catDescId.all) : (catDescEn[selectedCategory] || catDescEn.all);

      const enUrl = `${baseUrl}/en/products`;
      const idUrl = `${baseUrl}/id/products`;
      const canonicalUrl = isId ? idUrl : enUrl;

      return {
        title,
        description,
        canonicalUrl,
        enUrl,
        idUrl,
        xDefaultUrl: enUrl,
        lang: langCode,
        keywords: isId
          ? 'katalog bulu mata palsu, grosir bulu mata, pabrik bulu mata indonesia, maklon bulu mata cluster, bulu mata magnet oem'
          : 'eyelash catalog wholesale, cluster lashes manufacturer, magnetic eyelashes oem, private label false lashes, indonesian lash factory',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: title,
          description,
          url: canonicalUrl,
          inLanguage: langCode,
          publisher: {
            '@type': 'Organization',
            name: 'SENTRA DIGIMARKET',
            url: baseUrl,
          },
        },
      };
    }

    // 2. PRODUCT DETAIL PAGE
    if (currentPage === 'product-detail' && selectedProductId) {
      const product = PRODUCTS.find((p) => p.id === selectedProductId);
      if (product) {
        const title = isId
          ? `${product.name} | Pabrik Bulu Mata Palsu Indonesia | SENTRA DIGIMARKET`
          : `${product.name} | Eyelash Manufacturer Indonesia | SENTRA DIGIMARKET`;
        const description = isId
          ? `Grosir ${product.name} (${product.code}). ${product.categoryLabel} gaya ${product.styleProfile} dengan tipe band ${product.bandType}. Tersedia untuk produksi maklon OEM, ODM, dan Private Label di Indonesia.`
          : `Wholesale ${product.name} (${product.code}). ${product.categoryLabel} featuring ${product.styleProfile} style and ${product.bandType} band. Available for OEM, ODM, and Private Label production in Indonesia.`;

        const enUrl = `${baseUrl}/en/product/${product.id}`;
        const idUrl = `${baseUrl}/id/product/${product.id}`;
        const canonicalUrl = isId ? idUrl : enUrl;

        return {
          title,
          description,
          canonicalUrl,
          enUrl,
          idUrl,
          xDefaultUrl: enUrl,
          lang: langCode,
          ogImage: product.imageUrl,
          keywords: isId
            ? `${product.name}, ${product.categoryLabel}, maklon bulu mata, pabrik bulu mata purbalingga, supplier bulu mata indonesia`
            : `${product.name}, ${product.categoryLabel}, oem false eyelashes, private label lashes indonesia, eyelash supplier`,
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            image: product.imageUrl,
            description,
            sku: product.code,
            mpn: product.code,
            inLanguage: langCode,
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

    // 3. SERVICE DETAIL PAGES (OEM, ODM, Private Label, MOQ, Quality)
    if (currentPage === 'service-detail' || currentPage === 'quality-development') {
      const sType = selectedService || 'quality-development';
      const serviceSEOEn: Record<string, { title: string; description: string; keywords: string }> = {
        oem: {
          title: 'OEM Eyelash Manufacturer Indonesia | Custom Lash Production | SENTRA DIGIMARKET',
          description: 'Full-service OEM false eyelash manufacturing in Indonesia. Custom lash styles, premium synthetic PBT fibers, private molding, and strict quality control for beauty brands.',
          keywords: 'oem eyelash manufacturer, custom false eyelashes, contract lash manufacturing indonesia, oem private label eyelashes',
        },
        odm: {
          title: 'ODM Eyelash Solutions & Product Design | SENTRA DIGIMARKET',
          description: 'Turnkey ODM eyelash solutions. Trend-driven lash concepts, catalog formula development, packaging engineering, and ready-to-market false eyelashes.',
          keywords: 'odm eyelash solutions, turnkey false eyelashes, eyelash product design, custom lash manufacturer indonesia',
        },
        'private-label': {
          title: 'Private Label Eyelashes Manufacturer | Custom Branding | SENTRA DIGIMARKET',
          description: 'Launch your lash brand with private label eyelash manufacturing in Indonesia. Custom packaging palettes, logo foil stamping, barcoding, and retail-ready lash lines.',
          keywords: 'private label eyelashes, custom lash packaging, private label falsies manufacturer, indonesian lash factory branding',
        },
        'moq-production': {
          title: 'Flexible MOQ Eyelash Production | Scalable Factory | SENTRA DIGIMARKET',
          description: 'Low 100 MOQ false eyelash manufacturing. Scalable production capacity from small boutique orders to commercial high-volume container exports.',
          keywords: 'low moq eyelash manufacturer, small batch false eyelashes, flexible lash production, wholesale lash supplier indonesia',
        },
        'quality-development': {
          title: 'Quality & Product Development | Eyelash Factory Indonesia | SENTRA DIGIMARKET',
          description: 'Rigorous multi-stage eyelash quality control and bespoke lash development. Artisan craftsmanship, curl retention testing, and export-grade false eyelashes.',
          keywords: 'eyelash quality control, lash product development, handcrafted eyelashes purbalingga, cosmetic grade false eyelashes',
        },
      };

      const serviceSEOId: Record<string, { title: string; description: string; keywords: string }> = {
        oem: {
          title: 'Pabrik OEM Bulu Mata Palsu Indonesia | Maklon Kustom | SENTRA DIGIMARKET',
          description: 'Layanan manufaktur OEM bulu mata palsu di Indonesia. Desain kustom, serat sintetis PBT premium, cetakan khusus, dan kontrol kualitas ketat untuk brand kosmetik.',
          keywords: 'pabrik oem bulu mata, maklon bulu mata palsu, jasa pembuatan bulu mata kustom, pabrik bulu mata indonesia oem',
        },
        odm: {
          title: 'Layanan ODM Bulu Mata Palsu & Desain Produk | SENTRA DIGIMARKET',
          description: 'Solusi ODM bulu mata palsu siap jual. Konsep tren kecantikan, formulasi katalog, rekayasa kemasan, dan produksi bulu mata siap edar untuk brand Anda.',
          keywords: 'layanan odm bulu mata, solusi bulu mata siap jual, desain bulu mata palsu, pabrik maklon kosmetik indonesia',
        },
        'private-label': {
          title: 'Pabrik Maklon & Private Label Bulu Mata Palsu | SENTRA DIGIMARKET',
          description: 'Bangun brand bulu mata Anda sendiri dengan private label di Indonesia. Kemasan kustom, foil cetak logo, barcode ritel, dan kemasan siap jual berkualitas ekspor.',
          keywords: 'private label bulu mata palsu, maklon brand bulu mata sendiri, cetak logo kemasan bulu mata, pabrik kemasan bulu mata',
        },
        'moq-production': {
          title: 'Produksi Bulu Mata MOQ Fleksibel Mulai 100 Pcs | SENTRA DIGIMARKET',
          description: 'Manufaktur bulu mata palsu dengan MOQ rendah mulai 100 unit. Kapasitas produksi terukur dari batch salon kecil hingga ekspor kontainer volume tinggi.',
          keywords: 'moq rendah bulu mata palsu, maklon bulu mata moq kecil, pabrik bulu mata 100 pcs, suplai bulu mata grosir',
        },
        'quality-development': {
          title: 'Kontrol Kualitas & Pengembangan Produk Bulu Mata | SENTRA DIGIMARKET',
          description: 'Kontrol kualitas bulu mata bertingkat dan riset pengembangan produk. Keahlian pengrajin Purbalingga, uji ketahanan lengkung, dan standar ekspor internasional.',
          keywords: 'kontrol kualitas bulu mata, riset produk bulu mata palsu, pengrajin bulu mata purbalingga, bulu mata standar ekspor',
        },
      };

      const meta = isId
        ? (serviceSEOId[sType] || serviceSEOId['quality-development'])
        : (serviceSEOEn[sType] || serviceSEOEn['quality-development']);

      const enUrl = `${baseUrl}/en/services/${sType}`;
      const idUrl = `${baseUrl}/id/services/${sType}`;
      const canonicalUrl = isId ? idUrl : enUrl;

      return {
        title: meta.title,
        description: meta.description,
        canonicalUrl,
        enUrl,
        idUrl,
        xDefaultUrl: enUrl,
        lang: langCode,
        keywords: meta.keywords,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: meta.title,
          description: meta.description,
          url: canonicalUrl,
          inLanguage: langCode,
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

    // 4. TUTORIAL PAGES (Cluster & Magnetic)
    if (currentPage === 'tutorial') {
      const tut = selectedTutorial || 'cluster';
      if (tut === 'cluster') {
        const title = isId
          ? 'Panduan Pemasangan & Maklon Bulu Mata Cluster | SENTRA DIGIMARKET'
          : 'Cluster Lashes Application & Sourcing Guide | SENTRA DIGIMARKET';
        const description = isId
          ? 'Panduan lengkap cara pasang, merawat, dan memproduksi bulu mata cluster DIY dari Indonesia. Teknik aplikasi mudah dan kustomisasi volume bulu mata.'
          : 'Professional guide on applying, styling, and sourcing DIY cluster lashes from Indonesia. Step-by-step application technique and volume customization.';

        const enUrl = `${baseUrl}/en/tutorials/cluster-lashes`;
        const idUrl = `${baseUrl}/id/tutorials/cluster-lashes`;
        const canonicalUrl = isId ? idUrl : enUrl;

        return {
          title,
          description,
          canonicalUrl,
          enUrl,
          idUrl,
          xDefaultUrl: enUrl,
          lang: langCode,
          keywords: isId
            ? 'tutorial bulu mata cluster, cara pasang cluster lashes, diy lash extension, maklon bulu mata cluster indonesia'
            : 'cluster lashes tutorial, how to apply cluster lashes, diy lash extensions, cluster lashes wholesale indonesia',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: title,
            description,
            inLanguage: langCode,
            url: canonicalUrl,
          },
        };
      }

      const title = isId
        ? 'Panduan Bulu Mata Magnet & Eyeliner Magnet | SENTRA DIGIMARKET'
        : 'Magnetic Eyelashes Application & Manufacturing Guide | SENTRA DIGIMARKET';
      const description = isId
        ? 'Panduan praktis penggunaan bulu mata magnet dan eyeliner magnet tanpa lem. Ketahui teknologi mikro-magnet presisi untuk kenyamanan pemakaian seharian.'
        : 'Comprehensive guide to magnetic eyelashes and magnetic eyeliner application. Learn how high-grade micro-magnets provide secure, glue-free all-day wear.';

      const enUrl = `${baseUrl}/en/tutorials/magnetic-lashes`;
      const idUrl = `${baseUrl}/id/tutorials/magnetic-lashes`;
      const canonicalUrl = isId ? idUrl : enUrl;

      return {
        title,
        description,
        canonicalUrl,
        enUrl,
        idUrl,
        xDefaultUrl: enUrl,
        lang: langCode,
        keywords: isId
          ? 'tutorial bulu mata magnet, cara pakai eyeliner magnet, bulu mata magnet tanpa lem, grosir bulu mata magnet indonesia'
          : 'magnetic eyelashes tutorial, how to use magnetic lashes, magnetic eyeliner instructions, oem magnetic lashes',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: title,
          description,
          inLanguage: langCode,
          url: canonicalUrl,
        },
      };
    }

    // 5. ABOUT US PAGE
    if (currentPage === 'about') {
      const title = isId
        ? 'Tentang Kami | Produsen Bulu Mata Purbalingga Indonesia | SENTRA DIGIMARKET'
        : 'About Us | Eyelash Manufacturer in Purbalingga Indonesia | SENTRA DIGIMARKET';
      const description = isId
        ? 'Profil Sentra Digimarket, pabrik dan mitra manufaktur bulu mata palsu terpercaya di Purbalingga, Jawa Tengah. Kerajinan tangan presisi dan standar etis.'
        : 'Learn about Sentra Digimarket, Indonesia\'s trusted eyelash manufacturing partner in Purbalingga. Artisan handcrafting, ethical production, and global exports.';

      const enUrl = `${baseUrl}/en/about`;
      const idUrl = `${baseUrl}/id/about`;
      const canonicalUrl = isId ? idUrl : enUrl;

      return {
        title,
        description,
        canonicalUrl,
        enUrl,
        idUrl,
        xDefaultUrl: enUrl,
        lang: langCode,
        keywords: isId
          ? 'tentang sentra digimarket, pabrik bulu mata purbalingga, perusahaan bulu mata indonesia, produsen bulu mata terpercaya'
          : 'about sentra digimarket, purbalingga eyelash factory, indonesian eyelash company, ethical false eyelash manufacturer',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: title,
          description,
          inLanguage: langCode,
          url: canonicalUrl,
        },
      };
    }

    // 6. CONTACT US PAGE
    if (currentPage === 'contact') {
      const title = isId
        ? 'Hubungi Pabrik Bulu Mata | Permintaan Sampel & Penawaran | SENTRA DIGIMARKET'
        : 'Contact Eyelash Manufacturer | Request Samples & Quotes | SENTRA DIGIMARKET';
      const description = isId
        ? 'Hubungi Sentra Digimarket untuk konsultasi maklon bulu mata, penawaran harga OEM/ODM, sampel produk, dan layanan private label. Respon cepat dari tim pabrik.'
        : 'Contact Sentra Digimarket for wholesale eyelash inquiries, custom OEM/ODM quotes, free samples, and private label consultations. Fast response from our factory team.';

      const enUrl = `${baseUrl}/en/contact`;
      const idUrl = `${baseUrl}/id/contact`;
      const canonicalUrl = isId ? idUrl : enUrl;

      return {
        title,
        description,
        canonicalUrl,
        enUrl,
        idUrl,
        xDefaultUrl: enUrl,
        lang: langCode,
        keywords: isId
          ? 'kontak pabrik bulu mata, permintaan sampel bulu mata, penawaran harga maklon bulu mata, alamat pabrik purbalingga'
          : 'contact eyelash manufacturer, request eyelash samples, oem lash quote, indonesian eyelash supplier contact',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: title,
          description,
          inLanguage: langCode,
          url: canonicalUrl,
        },
      };
    }

    // 7. RESULTS & PORTFOLIO PAGE
    if (currentPage === 'results') {
      const title = isId
        ? 'Galeri Hasil Produksi & Portofolio Bulu Mata | SENTRA DIGIMARKET'
        : 'Eyelash Gallery & Production Results | SENTRA DIGIMARKET';
      const description = isId
        ? 'Lihat portofolio foto hasil produksi bulu mata palsu kami: model cluster, bulu mata magnet, dan pengerjaan tangan presisi dari pabrik kami di Indonesia.'
        : 'View high-resolution photography of our manufactured false eyelashes, cluster styles, magnetic lashes, and precision craftsmanship produced in Indonesia.';

      const enUrl = `${baseUrl}/en/results`;
      const idUrl = `${baseUrl}/id/results`;
      const canonicalUrl = isId ? idUrl : enUrl;

      return {
        title,
        description,
        canonicalUrl,
        enUrl,
        idUrl,
        xDefaultUrl: enUrl,
        lang: langCode,
        keywords: isId
          ? 'galeri bulu mata palsu, portofolio hasil produksi bulu mata, contoh bulu mata cluster, pabrik bulu mata indonesia foto'
          : 'eyelash look results, false eyelash portfolio, lash extension references, indonesian eyelash factory gallery',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: title,
          description,
          inLanguage: langCode,
          url: canonicalUrl,
        },
      };
    }

    // 8. DEFAULT: HOMEPAGE (EN: "Eyelash Manufacturer Indonesia | SENTRA DIGIMARKET")
    const title = isId
      ? 'Pabrik Bulu Mata Palsu Indonesia | Maklon & OEM ODM | SENTRA DIGIMARKET'
      : 'Eyelash Manufacturer Indonesia | SENTRA DIGIMARKET';
    const description = isId
      ? 'Produsen dan pabrik bulu mata palsu terkemuka di Indonesia. Layanan maklon, OEM, ODM, private label, MOQ fleksibel, dan kualitas ekspor untuk brand kecantikan.'
      : 'Leading eyelash manufacturer in Indonesia. We provide OEM, ODM, and private label false eyelash manufacturing, flexible MOQ, and export-grade quality for global beauty brands.';

    const enUrl = `${baseUrl}/en/`;
    const idUrl = `${baseUrl}/id/`;
    const canonicalUrl = isId ? idUrl : enUrl;

    return {
      title,
      description,
      canonicalUrl,
      enUrl,
      idUrl,
      xDefaultUrl: enUrl,
      lang: langCode,
      keywords: isId
        ? 'pabrik bulu mata indonesia, maklon bulu mata, oem bulu mata, odm bulu mata, private label bulu mata palsu, pabrik bulu mata purbalingga, supplier bulu mata'
        : 'eyelash manufacturer indonesia, oem eyelashes, odm eyelashes, private label eyelashes, false eyelash factory, cluster lashes wholesale, magnetic eyelashes manufacturer, indonesian eyelash supplier',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'SENTRA DIGIMARKET',
        url: baseUrl,
        inLanguage: langCode,
        description,
        publisher: {
          '@type': 'Organization',
          name: 'SENTRA DIGIMARKET',
          url: baseUrl,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Purbalingga',
            addressRegion: 'Central Java',
            addressCountry: 'ID',
          },
        },
      },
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
