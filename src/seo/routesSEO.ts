/**
 * Centralized Bilingual SEO Metadata Definition and Injection
 * Supports both build-time prerendering (SSG), Vite development server, and client-side hydration.
 */

import { CATEGORY_METADATA, PRODUCTS, getLocalizedProduct } from '../data/products';

export interface BilingualSEOData {
  lang: 'en' | 'id';
  title: string;
  description: string;
  canonicalUrl: string;
  enUrl: string;
  idUrl: string;
  xDefaultUrl: string;
  keywords: string;
  ogType: string;
  ogImage: string;
  ogLocale: string;
  ogLocaleAlternate: string;
  jsonLd: Record<string, unknown>;
}

export const BASE_URL = 'https://www.indonesianeyelash.my.id';
export const DEFAULT_OG_IMAGE = 'https://res.cloudinary.com/apexk0bo/image/upload/v1793346372/Kemasan_Bulu_Mata_Premium_Minimalis.png';

const STATIC_ROUTES = [
  // Homepage
  '/en/',
  '/id/',
  // Catalog
  '/en/products',
  '/id/products',
  // Services
  '/en/services/oem',
  '/id/services/oem',
  '/en/services/odm',
  '/id/services/odm',
  '/en/services/private-label',
  '/id/services/private-label',
  '/en/services/moq-production',
  '/id/services/moq-production',
  '/en/services/quality-development',
  '/id/services/quality-development',
  // Tutorials
  '/en/tutorials/cluster-lashes',
  '/id/tutorials/cluster-lashes',
  '/en/tutorials/magnetic-lashes',
  '/id/tutorials/magnetic-lashes',
  // Company & Engagement
  '/en/about',
  '/id/about',
  '/en/contact',
  '/id/contact',
  '/en/results',
  '/id/results',
];

// Category and product pages, generated from the catalog so new products are picked up automatically
const CATALOG_ROUTES = [
  ...Object.keys(CATEGORY_METADATA).map((id) => `/products/${id}`),
  ...PRODUCTS.map((p) => `/product/${p.id}`),
].flatMap((key) => [`/en${key}`, `/id${key}`]);

/** Every route that is prerendered to static HTML at build time. */
export const ALL_ROUTES: string[] = [...STATIC_ROUTES, ...CATALOG_ROUTES];

const CATEGORY_SEO: Record<string, { en: [title: string, description: string]; id: [title: string, description: string] }> = {
  cluster: {
    en: [
      'Cluster Lashes Manufacturer: Private Label, MOQ 100',
      'Private label DIY cluster lashes made in Semarang, Indonesia. Compare 11 catalog types by density and shape. MOQ from 100, 2-week standard production.',
    ],
    id: [
      'Pabrik Bulu Mata Cluster: Maklon Mulai MOQ 100',
      'Maklon bulu mata cluster dari produksi sendiri di Semarang. Bandingkan 11 tipe menurut kepadatan dan bentuk. MOQ mulai 100, produksi standar 2 minggu.',
    ],
  },
  magnetic: {
    en: [
      'Magnetic Lashes Manufacturer: Private Label, MOQ 100',
      'Private label magnetic eyelashes made in Semarang, Indonesia. Glue-free, reusable styles, MOQ from 100, 2-week standard production.',
    ],
    id: [
      'Pabrik Bulu Mata Magnetik: Maklon Mulai MOQ 100',
      'Maklon bulu mata magnetik dari produksi sendiri di Semarang. Dipakai tanpa lem, MOQ mulai 100, produksi standar 2 minggu.',
    ],
  },
  regular: {
    en: [
      'Strip Lashes Manufacturer: Wholesale & Private Label',
      'Wholesale full strip eyelashes made in Semarang, Indonesia. Natural, wispy and volume styles, MOQ from 100, private label packaging.',
    ],
    id: [
      'Pabrik Bulu Mata Strip: Grosir & Private Label',
      'Grosir bulu mata strip penuh dari produksi sendiri di Semarang. Model natural, wispy, dan volume, MOQ mulai 100, kemasan private label.',
    ],
  },
};

type RouteLang = 'en' | 'id';
const BREADCRUMB_LABELS: Record<string, Record<RouteLang, string>> = {
  '/products': { en: 'Products', id: 'Produk' },
  '/products/cluster': { en: 'Cluster Lashes', id: 'Bulu Mata Cluster' },
  '/products/magnetic': { en: 'Magnetic Lashes', id: 'Bulu Mata Magnetik' },
  '/products/regular': { en: 'Strip Lashes', id: 'Bulu Mata Strip' },
  '/services/oem': { en: 'OEM Eyelash Manufacturing', id: 'Maklon OEM Bulu Mata' },
  '/services/odm': { en: 'ODM Eyelash Solutions', id: 'Solusi ODM Bulu Mata' },
  '/services/private-label': { en: 'Private Label Eyelashes', id: 'Private Label Bulu Mata' },
  '/services/moq-production': { en: 'Low MOQ Production', id: 'Produksi MOQ Rendah' },
  '/services/quality-development': { en: 'Quality & Development', id: 'Kualitas & Pengembangan' },
  '/tutorials/cluster-lashes': { en: 'How to Apply Cluster Lashes', id: 'Cara Memasang Bulu Mata Cluster' },
  '/tutorials/magnetic-lashes': { en: 'How to Apply Magnetic Lashes', id: 'Cara Memakai Bulu Mata Magnet' },
  '/about': { en: 'About', id: 'Tentang Kami' },
  '/contact': { en: 'Contact', id: 'Kontak' },
  '/results': { en: 'Results', id: 'Hasil' },
};

/** Breadcrumb structured data for a page, or null for the homepage and unknown routes. */
export function getBreadcrumbSchema(inputPath: string): Record<string, unknown> | null {
  const { lang, routeKey } = normalizeRoute(inputPath);
  const trail: { name: string; key: string }[] = [];

  const product = routeKey.startsWith('/product/')
    ? PRODUCTS.find((p) => p.id === routeKey.split('/')[2])
    : undefined;
  if (product) {
    const categoryKey = `/products/${product.category}`;
    trail.push({ name: BREADCRUMB_LABELS['/products'][lang], key: '/products' });
    if (BREADCRUMB_LABELS[categoryKey]) trail.push({ name: BREADCRUMB_LABELS[categoryKey][lang], key: categoryKey });
    trail.push({ name: product.name, key: routeKey });
  } else if (BREADCRUMB_LABELS[routeKey]) {
    if (routeKey.startsWith('/products/')) trail.push({ name: BREADCRUMB_LABELS['/products'][lang], key: '/products' });
    trail.push({ name: BREADCRUMB_LABELS[routeKey][lang], key: routeKey });
  }
  if (trail.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: lang === 'id' ? 'Beranda' : 'Home', key: '/' }, ...trail].map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}/${lang}${item.key}`,
    })),
  };
}

export function normalizeRoute(path: string): { lang: 'en' | 'id'; routeKey: string } {
  let clean = path.replace(/[?#].*$/, '').toLowerCase();
  clean = clean.replace(/\/index\.html$/, '');
  if (!clean.startsWith('/')) clean = '/' + clean;

  const isId = clean === '/id' || clean === '/id/' || clean.startsWith('/id/');
  const lang: 'en' | 'id' = isId ? 'id' : 'en';

  let stripped = clean;
  if (clean.startsWith('/id/')) {
    stripped = clean.substring(3);
  } else if (clean === '/id') {
    stripped = '/';
  } else if (clean.startsWith('/en/')) {
    stripped = clean.substring(3);
  } else if (clean === '/en') {
    stripped = '/';
  }

  // Normalize stripped route key
  if (stripped !== '/' && stripped.endsWith('/')) {
    stripped = stripped.substring(0, stripped.length - 1);
  }

  return { lang, routeKey: stripped };
}

export function getSEOForRoute(inputPath: string): BilingualSEOData {
  const { lang, routeKey } = normalizeRoute(inputPath);
  const isId = lang === 'id';
  const ogLocale = isId ? 'id_ID' : 'en_US';
  const ogLocaleAlternate = isId ? 'en_US' : 'id_ID';

  // 0. PRODUCT DETAIL
  const product = routeKey.startsWith('/product/')
    ? PRODUCTS.find((p) => p.id === routeKey.split('/')[2])
    : undefined;
  if (product) {
    const local = getLocalizedProduct(product, isId ? 'ID' : 'ENG');
    const enUrl = `${BASE_URL}/en/product/${product.id}`;
    const idUrl = `${BASE_URL}/id/product/${product.id}`;
    const canonicalUrl = isId ? idUrl : enUrl;
    // Cluster types 1 to 11 have photos on this site and a density and shape instead of a band type
    const image = product.imageUrl.startsWith('/') ? `${BASE_URL}${product.imageUrl}` : product.imageUrl;
    const detail = local.bandType || (isId ? `kepadatan ${local.density?.toLowerCase()}` : `${local.density?.toLowerCase()} density`);
    const description = isId
      ? `Grosir ${local.name}, gaya ${local.styleProfile}, ${detail}. Tersedia untuk maklon OEM dan private label, MOQ mulai 100.`
      : `Wholesale ${local.name}: ${local.styleProfile} style, ${detail}. Available for OEM and private label production, MOQ from 100.`;

    return {
      lang,
      title: isId ? `${local.name}: Grosir & Private Label` : `${product.name}: Wholesale & Private Label`,
      description,
      canonicalUrl,
      enUrl,
      idUrl,
      xDefaultUrl: enUrl,
      keywords: `${local.name}, ${local.categoryLabel}, ${local.styleProfile}`,
      ogType: 'website',
      ogImage: image,
      ogLocale,
      ogLocaleAlternate,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: local.name,
        image,
        description: local.description,
        sku: product.code,
        mpn: product.code,
        url: canonicalUrl,
        brand: { '@type': 'Brand', name: 'SENTRA DIGIMARKET' },
      },
    };
  }

  // 1. PRODUCTS CATALOG
  if (routeKey === '/products' || routeKey.startsWith('/products/')) {
    // Categories without products (magnetic eyeliner) keep the main catalog as their canonical page
    const category = routeKey.split('/')[2];
    const categorySeo = CATEGORY_SEO[category];
    const suffix = categorySeo ? `/${category}` : '';
    const enUrl = `${BASE_URL}/en/products${suffix}`;
    const idUrl = `${BASE_URL}/id/products${suffix}`;
    const canonicalUrl = isId ? idUrl : enUrl;

    const title = categorySeo ? categorySeo[lang][0] : isId
      ? 'Grosir Bulu Mata Palsu: Cluster, Magnet, Strip'
      : 'Wholesale Eyelash Catalog: Cluster, Magnetic, Strip';

    const description = categorySeo ? categorySeo[lang][1] : isId
      ? 'Jelajahi katalog bulu mata palsu B2B kami. Bulu mata cluster buatan tangan, bulu mata magnet, strip reguler, dan eyeliner magnet langsung dari pabrik Indonesia.'
      : 'Explore our B2B false eyelash catalog. Premium handcrafted cluster lashes, magnetic eyelashes, regular strip lashes, and magnetic eyeliners direct from Indonesian factory.';

    const keywords = isId
      ? 'katalog bulu mata palsu, grosir bulu mata, pabrik bulu mata indonesia, maklon bulu mata cluster, bulu mata magnet oem'
      : 'eyelash catalog wholesale, cluster lashes manufacturer, magnetic eyelashes oem, private label false lashes, indonesian lash factory';

    return {
      lang,
      title,
      description,
      canonicalUrl,
      enUrl,
      idUrl,
      xDefaultUrl: enUrl,
      keywords,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogLocale,
      ogLocaleAlternate,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: canonicalUrl,
        inLanguage: lang,
        publisher: {
          '@type': 'Organization',
          name: 'SENTRA DIGIMARKET',
          url: BASE_URL,
        },
      },
    };
  }

  // 2. SERVICES OEM
  if (routeKey === '/services/oem' || routeKey === '/oem') {
    const enUrl = `${BASE_URL}/en/services/oem`;
    const idUrl = `${BASE_URL}/id/services/oem`;
    const canonicalUrl = isId ? idUrl : enUrl;

    const title = isId
      ? 'Pabrik OEM Bulu Mata Indonesia: Maklon Kustom'
      : 'OEM Eyelash Manufacturer in Indonesia';

    const description = isId
      ? 'Layanan manufaktur OEM bulu mata palsu di Indonesia. Desain kustom, serat sintetis PBT premium, cetakan khusus, dan kontrol kualitas ketat untuk brand kosmetik.'
      : 'Full-service OEM false eyelash manufacturing in Indonesia. Custom lash styles, premium synthetic PBT fibers, private molding, and strict quality control for beauty brands.';

    const keywords = isId
      ? 'pabrik oem bulu mata, maklon bulu mata palsu, jasa pembuatan bulu mata kustom, pabrik bulu mata indonesia oem'
      : 'oem eyelash manufacturer, custom false eyelashes, contract lash manufacturing indonesia, oem private label eyelashes';

    return {
      lang,
      title,
      description,
      canonicalUrl,
      enUrl,
      idUrl,
      xDefaultUrl: enUrl,
      keywords,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogLocale,
      ogLocaleAlternate,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: title,
        description,
        url: canonicalUrl,
        inLanguage: lang,
        provider: {
          '@type': 'Organization',
          name: 'SENTRA DIGIMARKET',
          url: BASE_URL,
        },
        areaServed: 'Worldwide',
        serviceType: 'Eyelash Manufacturing',
      },
    };
  }

  // 3. SERVICES ODM
  if (routeKey === '/services/odm' || routeKey === '/odm') {
    const enUrl = `${BASE_URL}/en/services/odm`;
    const idUrl = `${BASE_URL}/id/services/odm`;
    const canonicalUrl = isId ? idUrl : enUrl;

    const title = isId
      ? 'Jasa ODM Bulu Mata: Model Siap Pakai Brand Anda'
      : 'ODM Eyelash Solutions & Product Design | SENTRA DIGIMARKET';

    const description = isId
      ? 'Solusi ODM bulu mata palsu siap jual. Konsep tren kecantikan, formulasi katalog, rekayasa kemasan, dan produksi bulu mata siap edar untuk brand Anda.'
      : 'Turnkey ODM eyelash solutions. Trend-driven lash concepts, catalog formula development, packaging engineering, and ready-to-market false eyelashes.';

    const keywords = isId
      ? 'layanan odm bulu mata, solusi bulu mata siap jual, desain bulu mata palsu, pabrik maklon kosmetik indonesia'
      : 'odm eyelash solutions, turnkey false eyelashes, eyelash product design, custom lash manufacturer indonesia';

    return {
      lang,
      title,
      description,
      canonicalUrl,
      enUrl,
      idUrl,
      xDefaultUrl: enUrl,
      keywords,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogLocale,
      ogLocaleAlternate,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: title,
        description,
        url: canonicalUrl,
        inLanguage: lang,
        provider: {
          '@type': 'Organization',
          name: 'SENTRA DIGIMARKET',
          url: BASE_URL,
        },
        areaServed: 'Worldwide',
        serviceType: 'Eyelash Manufacturing',
      },
    };
  }

  // 4. SERVICES PRIVATE LABEL
  if (routeKey === '/services/private-label' || routeKey === '/private-label') {
    const enUrl = `${BASE_URL}/en/services/private-label`;
    const idUrl = `${BASE_URL}/id/services/private-label`;
    const canonicalUrl = isId ? idUrl : enUrl;

    const title = isId
      ? 'Private Label Bulu Mata: Logo & Kemasan Sendiri'
      : 'Private Label Eyelashes: Custom Logo & Packaging';

    const description = isId
      ? 'Bangun brand bulu mata Anda sendiri dengan private label di Indonesia. Kemasan kustom, foil cetak logo, barcode ritel, dan kemasan siap jual berkualitas ekspor.'
      : 'Launch your lash brand with private label eyelash manufacturing in Indonesia. Custom packaging palettes, logo foil stamping, barcoding, and retail-ready lash lines.';

    const keywords = isId
      ? 'private label bulu mata palsu, maklon brand bulu mata sendiri, cetak logo kemasan bulu mata, pabrik kemasan bulu mata'
      : 'private label eyelashes, custom lash packaging, private label falsies manufacturer, indonesian lash factory branding';

    return {
      lang,
      title,
      description,
      canonicalUrl,
      enUrl,
      idUrl,
      xDefaultUrl: enUrl,
      keywords,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogLocale,
      ogLocaleAlternate,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: title,
        description,
        url: canonicalUrl,
        inLanguage: lang,
        provider: {
          '@type': 'Organization',
          name: 'SENTRA DIGIMARKET',
          url: BASE_URL,
        },
        areaServed: 'Worldwide',
        serviceType: 'Eyelash Manufacturing',
      },
    };
  }

  // 5. SERVICES FLEXIBLE MOQ
  if (routeKey === '/services/moq-production' || routeKey === '/moq-production') {
    const enUrl = `${BASE_URL}/en/services/moq-production`;
    const idUrl = `${BASE_URL}/id/services/moq-production`;
    const canonicalUrl = isId ? idUrl : enUrl;

    const title = isId
      ? 'Pabrik Bulu Mata MOQ Rendah Mulai 100 Unit'
      : 'Low MOQ Eyelash Manufacturer: Start From 100';

    const description = isId
      ? 'Manufaktur bulu mata palsu dengan MOQ rendah mulai 100 unit. Kapasitas produksi terukur dari batch salon kecil hingga ekspor kontainer volume tinggi.'
      : 'Low 100 MOQ false eyelash manufacturing. Scalable production capacity from small boutique orders to commercial high-volume container exports.';

    const keywords = isId
      ? 'moq rendah bulu mata palsu, maklon bulu mata moq kecil, pabrik bulu mata 100 pcs, suplai bulu mata grosir'
      : 'low moq eyelash manufacturer, small batch false eyelashes, flexible lash production, wholesale lash supplier indonesia';

    return {
      lang,
      title,
      description,
      canonicalUrl,
      enUrl,
      idUrl,
      xDefaultUrl: enUrl,
      keywords,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogLocale,
      ogLocaleAlternate,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: title,
        description,
        url: canonicalUrl,
        inLanguage: lang,
        provider: {
          '@type': 'Organization',
          name: 'SENTRA DIGIMARKET',
          url: BASE_URL,
        },
        areaServed: 'Worldwide',
        serviceType: 'Eyelash Manufacturing',
      },
    };
  }

  // 6. SERVICES QUALITY & DEVELOPMENT
  if (routeKey === '/services/quality-development' || routeKey === '/quality-development') {
    const enUrl = `${BASE_URL}/en/services/quality-development`;
    const idUrl = `${BASE_URL}/id/services/quality-development`;
    const canonicalUrl = isId ? idUrl : enUrl;

    const title = isId
      ? 'Kontrol Kualitas & Pengembangan Bulu Mata'
      : 'Eyelash Quality Control & Product Development';

    const description = isId
      ? 'Kontrol kualitas bulu mata bertingkat dan riset pengembangan produk. Keahlian pengrajin berpengalaman, uji ketahanan lengkung, dan standar ekspor internasional.'
      : 'Rigorous multi-stage eyelash quality control and bespoke lash development. Artisan craftsmanship, curl retention testing, and export-grade false eyelashes.';

    const keywords = isId
      ? 'kontrol kualitas bulu mata, riset produk bulu mata palsu, bulu mata standar ekspor'
      : 'eyelash quality control, lash product development, cosmetic grade false eyelashes';

    return {
      lang,
      title,
      description,
      canonicalUrl,
      enUrl,
      idUrl,
      xDefaultUrl: enUrl,
      keywords,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogLocale,
      ogLocaleAlternate,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: title,
        description,
        url: canonicalUrl,
        inLanguage: lang,
        provider: {
          '@type': 'Organization',
          name: 'SENTRA DIGIMARKET',
          url: BASE_URL,
        },
        areaServed: 'Worldwide',
        serviceType: 'Eyelash Manufacturing',
      },
    };
  }

  // 7. TUTORIAL CLUSTER LASHES
  if (routeKey === '/tutorials/cluster-lashes' || routeKey === '/tutorial/cluster-lashes') {
    const enUrl = `${BASE_URL}/en/tutorials/cluster-lashes`;
    const idUrl = `${BASE_URL}/id/tutorials/cluster-lashes`;
    const canonicalUrl = isId ? idUrl : enUrl;

    const title = isId
      ? 'Cara Memasang Bulu Mata Cluster: Panduan Lengkap'
      : 'How to Apply DIY Cluster Lashes: Step by Step';

    const description = isId
      ? 'Panduan lengkap cara pasang, merawat, dan memproduksi bulu mata cluster DIY dari Indonesia. Teknik aplikasi mudah dan kustomisasi volume bulu mata.'
      : 'Professional guide on applying, styling, and sourcing DIY cluster lashes from Indonesia. Step-by-step application technique and volume customization.';

    const keywords = isId
      ? 'tutorial bulu mata cluster, cara pasang cluster lashes, diy lash extension, maklon bulu mata cluster indonesia'
      : 'cluster lashes tutorial, how to apply cluster lashes, diy lash extensions, cluster lashes wholesale indonesia';

    return {
      lang,
      title,
      description,
      canonicalUrl,
      enUrl,
      idUrl,
      xDefaultUrl: enUrl,
      keywords,
      ogType: 'article',
      ogImage: DEFAULT_OG_IMAGE,
      ogLocale,
      ogLocaleAlternate,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: title,
        description,
        inLanguage: lang,
        url: canonicalUrl,
      },
    };
  }

  // 8. TUTORIAL MAGNETIC LASHES
  if (routeKey === '/tutorials/magnetic-lashes' || routeKey === '/tutorial/magnetic-lashes') {
    const enUrl = `${BASE_URL}/en/tutorials/magnetic-lashes`;
    const idUrl = `${BASE_URL}/id/tutorials/magnetic-lashes`;
    const canonicalUrl = isId ? idUrl : enUrl;

    const title = isId
      ? 'Cara Memakai Bulu Mata Magnet dan Eyeliner'
      : 'How to Apply Magnetic Lashes and Eyeliner';

    const description = isId
      ? 'Panduan praktis penggunaan bulu mata magnet dan eyeliner magnet tanpa lem. Ketahui teknologi mikro-magnet presisi untuk kenyamanan pemakaian seharian.'
      : 'Comprehensive guide to magnetic eyelashes and magnetic eyeliner application. Learn how high-grade micro-magnets provide secure, glue-free all-day wear.';

    const keywords = isId
      ? 'tutorial bulu mata magnet, cara pakai eyeliner magnet, bulu mata magnet tanpa lem, grosir bulu mata magnet indonesia'
      : 'magnetic eyelashes tutorial, how to use magnetic lashes, magnetic eyeliner instructions, oem magnetic lashes';

    return {
      lang,
      title,
      description,
      canonicalUrl,
      enUrl,
      idUrl,
      xDefaultUrl: enUrl,
      keywords,
      ogType: 'article',
      ogImage: DEFAULT_OG_IMAGE,
      ogLocale,
      ogLocaleAlternate,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: title,
        description,
        inLanguage: lang,
        url: canonicalUrl,
      },
    };
  }

  // 9. ABOUT US
  if (routeKey === '/about') {
    const enUrl = `${BASE_URL}/en/about`;
    const idUrl = `${BASE_URL}/id/about`;
    const canonicalUrl = isId ? idUrl : enUrl;

    const title = isId
      ? 'Tentang Sentra Digimarket, Pabrik Bulu Mata Semarang'
      : 'About Sentra Digimarket: Eyelash Factory in Semarang';

    const description = isId
      ? 'Profil Sentra Digimarket, pabrik dan mitra manufaktur bulu mata palsu terpercaya di Semarang, Jawa Tengah. Kerajinan tangan presisi dan standar etis.'
      : "Learn about Sentra Digimarket, Indonesia's trusted eyelash manufacturing partner in Semarang. Artisan handcrafting, ethical production, and global exports.";

    const keywords = isId
      ? 'tentang sentra digimarket, perusahaan bulu mata indonesia, produsen bulu mata terpercaya'
      : 'about sentra digimarket, indonesian eyelash company, ethical false eyelash manufacturer';

    return {
      lang,
      title,
      description,
      canonicalUrl,
      enUrl,
      idUrl,
      xDefaultUrl: enUrl,
      keywords,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogLocale,
      ogLocaleAlternate,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: title,
        description,
        inLanguage: lang,
        url: canonicalUrl,
      },
    };
  }

  // 10. CONTACT US
  if (routeKey === '/contact') {
    const enUrl = `${BASE_URL}/en/contact`;
    const idUrl = `${BASE_URL}/id/contact`;
    const canonicalUrl = isId ? idUrl : enUrl;

    const title = isId
      ? 'Hubungi Pabrik Bulu Mata: Sampel & Penawaran'
      : 'Contact Our Eyelash Factory: Samples & Quotes';

    const description = isId
      ? 'Hubungi Sentra Digimarket untuk konsultasi maklon bulu mata, penawaran harga OEM/ODM, sampel produk, dan layanan private label. Respon cepat dari tim pabrik.'
      : 'Contact Sentra Digimarket for wholesale eyelash inquiries, custom OEM/ODM quotes, product samples, and private label consultations. Fast response from our factory team.';

    const keywords = isId
      ? 'kontak pabrik bulu mata, permintaan sampel bulu mata, penawaran harga maklon bulu mata'
      : 'contact eyelash manufacturer, request eyelash samples, oem lash quote, indonesian eyelash supplier contact';

    return {
      lang,
      title,
      description,
      canonicalUrl,
      enUrl,
      idUrl,
      xDefaultUrl: enUrl,
      keywords,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogLocale,
      ogLocaleAlternate,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: title,
        description,
        inLanguage: lang,
        url: canonicalUrl,
      },
    };
  }

  // 11. RESULTS / PORTFOLIO
  if (routeKey === '/results') {
    const enUrl = `${BASE_URL}/en/results`;
    const idUrl = `${BASE_URL}/id/results`;
    const canonicalUrl = isId ? idUrl : enUrl;

    const title = isId
      ? 'Galeri Hasil Produksi Bulu Mata Sentra Digimarket'
      : 'Eyelash Gallery & Production Results | SENTRA DIGIMARKET';

    const description = isId
      ? 'Lihat portofolio foto hasil produksi bulu mata palsu kami: model cluster, bulu mata magnet, dan pengerjaan tangan presisi dari pabrik kami di Indonesia.'
      : 'View high-resolution photography of our manufactured false eyelashes, cluster styles, magnetic lashes, and precision craftsmanship produced in Indonesia.';

    const keywords = isId
      ? 'galeri bulu mata palsu, portofolio hasil produksi bulu mata, contoh bulu mata cluster, pabrik bulu mata indonesia foto'
      : 'eyelash look results, false eyelash portfolio, lash extension references, indonesian eyelash factory gallery';

    return {
      lang,
      title,
      description,
      canonicalUrl,
      enUrl,
      idUrl,
      xDefaultUrl: enUrl,
      keywords,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogLocale,
      ogLocaleAlternate,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        inLanguage: lang,
        url: canonicalUrl,
      },
    };
  }

  // 12. DEFAULT: HOMEPAGE (handles /en/, /id/, and /)
  const enUrl = `${BASE_URL}/en/`;
  const idUrl = `${BASE_URL}/id/`;
  const canonicalUrl = isId ? idUrl : enUrl;

  const title = isId
    ? 'Pabrik & Maklon Bulu Mata Palsu | Indonesian Eyelash'
    : 'Eyelash Manufacturer Indonesia | Indonesian Eyelash';

  const description = isId
    ? 'Indonesian Eyelash, pabrik dan supplier bulu mata palsu di Semarang. Jasa maklon bulu mata, OEM, dan private label, MOQ mulai 100, sampel tersedia.'
    : 'Indonesian Eyelash makes cluster, magnetic and strip lashes in Semarang for OEM, ODM and private label brands. MOQ from 100, samples available.';

  const keywords = isId
    ? 'pabrik bulu mata indonesia, maklon bulu mata, oem bulu mata, odm bulu mata, private label bulu mata palsu, supplier bulu mata'
    : 'eyelash manufacturer indonesia, oem eyelashes, odm eyelashes, private label eyelashes, false eyelash factory, cluster lashes wholesale, magnetic eyelashes manufacturer, indonesian eyelash supplier';

  return {
    lang,
    title,
    description,
    canonicalUrl,
    enUrl,
    idUrl,
    xDefaultUrl: enUrl,
    keywords,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogLocale,
    ogLocaleAlternate,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': `${BASE_URL}/#organization`,
          name: 'SENTRA DIGIMARKET',
          alternateName: ['Indonesian Eyelash', 'Sentra Digimarket', 'Indonesian Eyelash Manufacturer', 'CV Sentra Digimarket'],
          url: BASE_URL,
          logo: {
            '@type': 'ImageObject',
            url: DEFAULT_OG_IMAGE,
            caption: 'SENTRA DIGIMARKET Eyelash Manufacturer',
          },
          image: DEFAULT_OG_IMAGE,
          description,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Semarang',
            addressRegion: 'Central Java',
            addressCountry: 'ID',
          },
          contactPoint: [
            {
              '@type': 'ContactPoint',
              telephone: '+62 878-2333-6560',
              contactType: 'sales',
              availableLanguage: ['English', 'Indonesian'],
              areaServed: 'Worldwide',
            },
          ],
        },
        {
          '@type': 'WebSite',
          '@id': `${BASE_URL}/#website`,
          name: 'Indonesian Eyelash',
          alternateName: ['IndonesianEyelash', 'Sentra Digimarket'],
          url: BASE_URL,
          description,
          publisher: {
            '@id': `${BASE_URL}/#organization`,
          },
          inLanguage: lang,
        },
      ],
    },
  };
}

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function injectSEOIntoHtml(html: string, path: string): string {
  const seo = getSEOForRoute(path);

  let output = html;

  // 1. Update <html lang="...">
  output = output.replace(/<html(?:\s+[^>]*?)>/i, `<html lang="${seo.lang}">`);

  // 2. Update <title>
  output = output.replace(/<title>[\s\S]*?<\/title>/i, `<title>${seo.title}</title>`);

  // 3. Update or Replace <meta name="description" ...>
  if (output.includes('name="description"')) {
    output = output.replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`
    );
  }

  // 4. Update or Replace <meta name="keywords" ...>
  if (output.includes('name="keywords"')) {
    output = output.replace(
      /<meta\s+name="keywords"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta name="keywords" content="${escapeHtmlAttr(seo.keywords)}" />`
    );
  }

  // 5. Update or Replace <link rel="canonical" ...>
  if (output.includes('rel="canonical"')) {
    output = output.replace(
      /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i,
      `<link rel="canonical" href="${seo.canonicalUrl}" />`
    );
  } else {
    output = output.replace('</head>', `    <link rel="canonical" href="${seo.canonicalUrl}" />\n  </head>`);
  }

  // 6. Update or Replace Hreflang Alternates
  const hreflangBlock = `    <link rel="alternate" hreflang="en" href="${seo.enUrl}" />\n    <link rel="alternate" hreflang="id" href="${seo.idUrl}" />\n    <link rel="alternate" hreflang="x-default" href="${seo.xDefaultUrl}" />`;

  if (output.includes('hreflang="en"')) {
    output = output.replace(/<link\s+rel="alternate"\s+hreflang="en"\s+href="[\s\S]*?"\s*\/?>/i, `<link rel="alternate" hreflang="en" href="${seo.enUrl}" />`);
    output = output.replace(/<link\s+rel="alternate"\s+hreflang="id"\s+href="[\s\S]*?"\s*\/?>/i, `<link rel="alternate" hreflang="id" href="${seo.idUrl}" />`);
    output = output.replace(/<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[\s\S]*?"\s*\/?>/i, `<link rel="alternate" hreflang="x-default" href="${seo.xDefaultUrl}" />`);
  } else {
    output = output.replace('</head>', `${hreflangBlock}\n  </head>`);
  }

  // 7. Update Open Graph Tags
  const updateMeta = (propName: string, content: string) => {
    const regex = new RegExp(`<meta\\s+property="${propName}"\\s+content="[\\s\\S]*?"\\s*\\/?>`, 'i');
    if (regex.test(output)) {
      output = output.replace(regex, `<meta property="${propName}" content="${escapeHtmlAttr(content)}" />`);
    } else {
      output = output.replace('</head>', `    <meta property="${propName}" content="${escapeHtmlAttr(content)}" />\n  </head>`);
    }
  };

  updateMeta('og:title', seo.title);
  updateMeta('og:description', seo.description);
  updateMeta('og:url', seo.canonicalUrl);
  updateMeta('og:type', seo.ogType);
  updateMeta('og:image', seo.ogImage);
  updateMeta('og:image:secure_url', seo.ogImage);
  updateMeta('og:locale', seo.ogLocale);
  updateMeta('og:locale:alternate', seo.ogLocaleAlternate);

  // 8. Update Twitter Tags
  const updateTwitter = (name: string, content: string) => {
    const regex = new RegExp(`<meta\\s+name="${name}"\\s+content="[\\s\\S]*?"\\s*\\/?>`, 'i');
    if (regex.test(output)) {
      output = output.replace(regex, `<meta name="${name}" content="${escapeHtmlAttr(content)}" />`);
    } else {
      output = output.replace('</head>', `    <meta name="${name}" content="${escapeHtmlAttr(content)}" />\n  </head>`);
    }
  };

  updateTwitter('twitter:title', seo.title);
  updateTwitter('twitter:description', seo.description);
  updateTwitter('twitter:image', seo.ogImage);

  // 9. Update JSON-LD structured data
  const jsonLdString = JSON.stringify(seo.jsonLd);
  const jsonLdTag = `<script type="application/ld+json" id="initial-page-schema">${jsonLdString}</script>`;

  if (output.includes('id="initial-page-schema"')) {
    output = output.replace(/<script\s+type="application\/ld\+json"\s+id="initial-page-schema">[\s\S]*?<\/script>/i, jsonLdTag);
  } else if (output.includes('id="dynamic-page-schema"')) {
    output = output.replace(/<script\s+type="application\/ld\+json"\s+id="dynamic-page-schema">[\s\S]*?<\/script>/i, jsonLdTag);
  } else {
    output = output.replace('</head>', `    ${jsonLdTag}\n  </head>`);
  }

  // 10. Breadcrumb structured data
  const breadcrumb = getBreadcrumbSchema(path);
  if (breadcrumb) {
    output = output.replace(
      '</head>',
      `    <script type="application/ld+json" id="breadcrumb-schema">${JSON.stringify(breadcrumb)}</script>\n  </head>`
    );
  }

  return output;
}
