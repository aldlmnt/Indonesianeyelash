import { useEffect } from 'react';

export interface SEOProps {
  title: string;
  description: string;
  canonicalUrl: string;
  keywords?: string;
  ogType?: string;
  ogImage?: string;
  jsonLd?: Record<string, unknown>;
}

export function updatePageSEO({
  title,
  description,
  canonicalUrl,
  keywords = 'eyelash manufacturer indonesia, oem eyelashes, odm eyelashes, private label eyelashes, false eyelash factory, cluster lashes wholesale, magnetic eyelashes manufacturer, indonesian eyelash supplier',
  ogType = 'website',
  ogImage = 'https://res.cloudinary.com/apexk0bo/image/upload/v1793346372/Kemasan_Bulu_Mata_Premium_Minimalis.png',
  jsonLd,
}: SEOProps) {
  if (typeof document === 'undefined') return;

  // 1. Update Document Title
  document.title = title;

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

  // 4. Update Dynamic JSON-LD structured data (specific page schema)
  const scriptId = 'dynamic-page-schema';
  let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (jsonLd) {
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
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
  }, [props.title, props.description, props.canonicalUrl, props.keywords, props.ogType, props.ogImage, props.jsonLd]);

  return null;
};
