import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import React from 'react';
import { renderToString } from 'react-dom/server';

import { ALL_ROUTES, injectSEOIntoHtml, normalizeRoute } from '../src/seo/routesSEO';
import { LanguageProvider } from '../src/i18n/LanguageContext';
import { Navbar } from '../src/components/layout/Navbar';
import { Footer } from '../src/components/layout/Footer';
import { HomePage } from '../src/pages/HomePage';
import { ProductsPage } from '../src/pages/ProductsPage';
import { ProductDetailPage } from '../src/pages/ProductDetailPage';
import { CategoryFilterType } from '../src/types';
import { ServiceDetailPage, ServiceType } from '../src/pages/ServiceDetailPage';
import { TutorialPage } from '../src/pages/TutorialPage';
import { AboutPage } from '../src/pages/AboutPage';
import { ContactPage } from '../src/pages/ContactPage';
import { ResultsPage } from '../src/pages/ResultsPage';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

function getPageComponent(routeKey: string): { component: React.ReactElement; pageName: string } {
  if (routeKey.startsWith('/product/')) {
    return {
      component: React.createElement(ProductDetailPage, {
        productId: routeKey.replace('/product/', ''),
        onBackToCatalog: () => {},
        onSelectProduct: () => {},
        onOpenInquiry: () => {},
      }),
      pageName: 'product-detail',
    };
  }

  if (routeKey === '/products' || routeKey.startsWith('/products/')) {
    return {
      component: React.createElement(ProductsPage, {
        initialCategory: (routeKey.split('/')[2] || 'all') as CategoryFilterType,
        onSelectProduct: () => {},
        onOpenInquiry: () => {},
        onNavigateTutorial: () => {},
      }),
      pageName: 'products',
    };
  }

  if (routeKey.startsWith('/services/')) {
    const sType = routeKey.replace('/services/', '') as ServiceType;
    return {
      component: React.createElement(ServiceDetailPage, {
        serviceId: sType,
        onNavigate: () => {},
        onOpenInquiry: () => {},
      }),
      pageName: 'service-detail',
    };
  }

  if (routeKey.startsWith('/tutorials/')) {
    const isMagnetic = routeKey.includes('magnetic');
    return {
      component: React.createElement(TutorialPage, {
        category: isMagnetic ? 'magnetic' : 'cluster',
        onNavigateHome: () => {},
      }),
      pageName: 'tutorial',
    };
  }

  if (routeKey === '/about') {
    return {
      component: React.createElement(AboutPage, {
        onNavigate: () => {},
        onOpenInquiry: () => {},
      }),
      pageName: 'about',
    };
  }

  if (routeKey === '/contact') {
    return {
      component: React.createElement(ContactPage),
      pageName: 'contact',
    };
  }

  if (routeKey === '/results') {
    return {
      component: React.createElement(ResultsPage, {
        onNavigate: () => {},
        onOpenInquiry: () => {},
      }),
      pageName: 'results',
    };
  }

  // Default: Homepage
  return {
    component: React.createElement(HomePage, {
      onNavigate: () => {},
      onOpenInquiry: () => {},
    }),
    pageName: 'home',
  };
}

function renderFullPage(route: string): string {
  const { lang, routeKey } = normalizeRoute(route);
  const { component, pageName } = getPageComponent(routeKey);

  const initialLanguage = lang === 'id' ? 'ID' : 'ENG';

  return renderToString(
    React.createElement(
      LanguageProvider,
      { initialLanguage },
      React.createElement(
        'div',
        { className: 'min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900 font-sans selection:bg-stone-900 selection:text-white' },
        React.createElement(Navbar, {
          currentPage: pageName,
          onNavigate: () => {},
          onOpenInquiry: () => {},
          isModalOpen: false,
        }),
        React.createElement('main', { className: 'flex-grow' }, component),
        React.createElement(Footer, {
          onNavigate: () => {},
          onOpenInquiry: () => {},
        })
      )
    )
  );
}

export function prerender() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.error('Error: dist/index.html not found. Run vite build first.');
    process.exit(1);
  }

  const baseTemplate = fs.readFileSync(templatePath, 'utf-8');

  console.log(`Starting build-time prerendering for ${ALL_ROUTES.length} routes...`);

  // 1. Prerender all bilingual routes
  for (const route of ALL_ROUTES) {
    const renderedHtmlContent = renderFullPage(route);

    // Replace <div id="root"></div> with prerendered content
    let routeHtml = baseTemplate.replace(
      /<div id="root">[\s\S]*?<\/div>/i,
      `<div id="root">${renderedHtmlContent}</div>`
    );

    // Inject localized SEO metadata, tags, and JSON-LD
    routeHtml = injectSEOIntoHtml(routeHtml, route);

    // Write to nested directory: dist/en/index.html, dist/id/services/oem/index.html, etc.
    const cleanRoute = route.replace(/^\//, '').replace(/\/$/, '');
    const routeFolder = path.join(distDir, cleanRoute);

    if (!fs.existsSync(routeFolder)) {
      fs.mkdirSync(routeFolder, { recursive: true });
    }

    const indexFilePath = path.join(routeFolder, 'index.html');
    fs.writeFileSync(indexFilePath, routeHtml, 'utf-8');

    // Also write clean-url html file: dist/en.html, dist/id/services/oem.html (for server setups that prefer .html files)
    const flatFilePath = path.join(distDir, `${cleanRoute}.html`);
    const flatDir = path.dirname(flatFilePath);
    if (!fs.existsSync(flatDir)) {
      fs.mkdirSync(flatDir, { recursive: true });
    }
    fs.writeFileSync(flatFilePath, routeHtml, 'utf-8');

    console.log(`✓ Prerendered [${route}] -> ${path.relative(distDir, indexFilePath)}`);
  }

  // 2. Also update root dist/index.html with English homepage prerender & canonical to /en/
  const rootRenderedContent = renderFullPage('/en/');
  let rootHtml = baseTemplate.replace(
    /<div id="root">[\s\S]*?<\/div>/i,
    `<div id="root">${rootRenderedContent}</div>`
  );
  rootHtml = injectSEOIntoHtml(rootHtml, '/');
  fs.writeFileSync(templatePath, rootHtml, 'utf-8');
  console.log('✓ Updated root dist/index.html with canonical to /en/ and initial English render');

  // 3. Plain-text copy of sitemap.xml, as a second format to submit in Search Console
  const sitemapXml = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf-8');
  const sitemapUrls = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  fs.writeFileSync(path.join(distDir, 'sitemap.txt'), `${sitemapUrls.join('\n')}\n`, 'utf-8');

  console.log(`All ${ALL_ROUTES.length} routes successfully prerendered!`);
}

prerender();
