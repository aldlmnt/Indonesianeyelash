import React, { useEffect } from 'react';

export interface SEOProps {
  title: string;
  description: string;
  canonicalUrl: string;
  keywords?: string;
  ogType?: string;
  ogImage?: string;
  lang?: 'en' | 'id';
  enUrl?: string;
  idUrl?: string;
  xDefaultUrl?: string;
  jsonLd?: Record<string, unknown>;
}

export function updatePageSEO({
  title,
  description,
  canonicalUrl,
  keywords = 'eyelash manufacturer indonesia, oem eyelashes, odm eyelashes, private label eyelashes, false eyelash factory, cluster lashes wholesale, magnetic eyelashes manufacturer, indonesian eyelash supplier',
  ogType = 'website',
  ogImage = 'https://res.cloudinary.com/apexk0bo/image/upload/v1793346372/Kemasan_Bulu_Mata_Premium_Minimalis.png',
  lang = 'en',
  enUrl,
  idUrl,
  xDefaultUrl,
  jsonLd,
}: SEOProps) {
  if (typeof document === 'undefined') return;

  // 1. Update Document Title & Root Lang
  document.title = title;
  document.documentElement.lang = lang;

  // 2. Helper to create or update meta tags
  const setMetaTag = (selector: string, attributeName: string, attributeValue: string, content: string) => {
    let el = document.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attributeName, attributeValue);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  // Standard Meta Tags
  setMetaTag('meta[name="description"]', 'name', 'description', description);
  setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);

  // Open Graph Tags
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);
  setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImage);
  setMetaTag('meta[property="og:image:secure_url"]', 'property', 'og:image:secure_url', ogImage);
  setMetaTag('meta[property="og:locale"]', 'property', 'og:locale', lang === 'id' ? 'id_ID' : 'en_US');
  setMetaTag('meta[property="og:locale:alternate"]', 'property', 'og:locale:alternate', lang === 'id' ? 'en_US' : 'id_ID');

  // Twitter Tags
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

  // 3. Update Canonical Link
  let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', canonicalUrl);

  // 4. Update Hreflang Alternates (hreflang="en", hreflang="id", hreflang="x-default")
  const setHreflangLink = (hreflang: string, href: string) => {
    let linkEl = document.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`) as HTMLLinkElement | null;
    if (!linkEl) {
      linkEl = document.createElement('link');
      linkEl.setAttribute('rel', 'alternate');
      linkEl.setAttribute('hreflang', hreflang);
      document.head.appendChild(linkEl);
    }
    linkEl.setAttribute('href', href);
  };

  const resolvedEnUrl = enUrl || canonicalUrl;
  const resolvedIdUrl = idUrl || (canonicalUrl.includes('/en/') ? canonicalUrl.replace('/en/', '/id/') : canonicalUrl);
  const resolvedXDefaultUrl = xDefaultUrl || resolvedEnUrl;

  setHreflangLink('en', resolvedEnUrl);
  setHreflangLink('id', resolvedIdUrl);
  setHreflangLink('x-default', resolvedXDefaultUrl);

  // 5. Update Dynamic JSON-LD structured data (specific page schema)
  let scriptEl = (document.getElementById('initial-page-schema') || document.getElementById('dynamic-page-schema')) as HTMLScriptElement | null;
  if (jsonLd) {
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'initial-page-schema';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(jsonLd);
  } else if (scriptEl) {
    scriptEl.remove();
  }
}

export const SEOHead: React.FC<SEOProps> = (props) => {
  useEffect(() => {
    updatePageSEO(props);
  }, [
    props.title,
    props.description,
    props.canonicalUrl,
    props.keywords,
    props.ogType,
    props.ogImage,
    props.lang,
    props.enUrl,
    props.idUrl,
    props.xDefaultUrl,
    props.jsonLd,
  ]);

  return null;
};
