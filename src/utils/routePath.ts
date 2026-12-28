import { Language } from '../i18n/types';

const CATEGORIES = ['cluster', 'magnetic', 'regular', 'eyeliner-magnetic'];

/** Public URL for an in-app page. Must stay in step with handleNavigate in App.tsx. */
export function routePath(language: Language, page: string, extra?: string): string {
  const prefix = language === 'ID' ? '/id' : '/en';

  if (page === 'home') return `${prefix}/`;
  if (page === 'products') {
    return extra && CATEGORIES.includes(extra) ? `${prefix}/products/${extra}` : `${prefix}/products`;
  }
  if (page === 'product-detail' && extra) return `${prefix}/product/${extra}`;
  if (page === 'tutorial') return `${prefix}/tutorials/${extra === 'magnetic' ? 'magnetic' : 'cluster'}-lashes`;
  return `${prefix}/${page}`;
}
