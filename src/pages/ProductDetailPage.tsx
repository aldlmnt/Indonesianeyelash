import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PRODUCTS, getLocalizedProduct } from '../data/products';
import { ProductCard } from '../components/catalog/ProductCard';
import { useLanguage } from '../i18n/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { NavLink } from '../components/common/NavLink';
import { optimizedImage } from '../utils/image';

interface ProductDetailPageProps {
  productId: string;
  onBackToCatalog: () => void;
  onSelectProduct: (productId: string) => void;
  onOpenInquiry: (productName: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productId,
  onBackToCatalog,
  onSelectProduct,
  onOpenInquiry,
}) => {
  const { language, t } = useLanguage();
  const rawProduct = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
  const product = getLocalizedProduct(rawProduct, language);

  const [activeImage, setActiveImage] = useState(product.imageUrl);
  const revealRef = useScrollReveal<HTMLDivElement>();

  // Sync active image when product changes
  React.useEffect(() => {
    setActiveImage(product.imageUrl);
  }, [product]);

  // The next three products in the same category, wrapping around, so every product gets linked
  const sameCategory = PRODUCTS.filter((p) => p.category === product.category);
  const position = sameCategory.findIndex((p) => p.id === product.id);
  const relatedProducts = [...sameCategory.slice(position + 1), ...sameCategory.slice(0, position)].slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-12 sm:space-y-16 overflow-x-hidden">
      {/* Back Link / Breadcrumb */}
      <div>
        <NavLink
          page="products" onNavigate={onBackToCatalog}
          className="min-h-[44px] inline-flex items-center gap-2 text-xs font-medium text-stone-600 hover:text-stone-900 transition-colors cursor-pointer group py-1"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
          <span>{t('detail.back')}</span>
        </NavLink>
      </div>

      {/* Main Product Showcase Grid */}
      <div
        ref={revealRef}
        className="reveal-linear grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start"
      >
        {/* Left Gallery (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Main Large Image */}
          <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-stone-100 border border-stone-200 shadow-xs">
            <img
              src={optimizedImage(activeImage, 1200)}
              alt={`${product.name} (${product.code}) - ${product.categoryLabel} manufactured by Sentra Digimarket Indonesia`}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Additional Thumbnails */}
          {product.galleryImages.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {product.galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`min-h-[44px] min-w-[56px] relative aspect-[4/3] w-20 rounded-md overflow-hidden bg-stone-100 border transition-all cursor-pointer ${
                    activeImage === img
                      ? 'border-stone-900 ring-2 ring-stone-900/10'
                      : 'border-stone-200 opacity-70 hover:opacity-100'
                  }`}
                  aria-label={`View image thumbnail ${idx + 1}`}
                >
                  <img
                    src={optimizedImage(img, 200)}
                    alt={`${product.name} thumbnail view ${idx + 1} - Sentra Digimarket eyelash manufacturer`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Info Details (5 Cols) */}
        <div className="lg:col-span-5 space-y-5 sm:space-y-6">
          {/* Unboxed Metadata (Zero-Pill Rule) */}
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-stone-500 font-medium">
            <span>{product.categoryLabel}</span>
            <span aria-hidden="true" className="text-stone-300">·</span>
            <span className="font-mono text-stone-700">{t('card.item')} {product.code}</span>
          </div>

          {/* Product Title */}
          <div className="space-y-1">
            <h1 className="font-sans text-2xl sm:text-3xl lg:text-4xl text-stone-900 font-bold leading-tight">
              {product.name}
            </h1>
            <p className="text-xs text-stone-500">
              {t('detail.unbrandedLabel')}
            </p>
          </div>

          {/* Concise Description */}
          <p className="text-stone-600 text-xs sm:text-sm lg:text-base leading-relaxed border-t border-stone-200 pt-4">
            {product.description}
          </p>

          {/* Available Product Attributes */}
          <div className="bg-white border border-stone-200 rounded-lg p-4 sm:p-5 space-y-3.5 text-xs">
            <h4 className="font-sans text-sm font-semibold uppercase tracking-wider text-stone-800">
              {t('detail.attributesTitle')}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 border-t border-stone-100 pt-3 text-stone-700">
              <div>
                <span className="text-stone-400 block mb-0.5">{t('detail.category')}</span>
                <span className="font-medium text-stone-900">{product.categoryLabel}</span>
              </div>
              <div>
                <span className="text-stone-400 block mb-0.5">{t('detail.identifier')}</span>
                <span className="font-mono font-medium text-stone-900">{product.code}</span>
              </div>
              <div>
                <span className="text-stone-400 block mb-0.5">{t('detail.styleProfile')}</span>
                <span className="font-medium text-stone-900">{product.styleProfile}</span>
              </div>
              {product.density && (
                <div>
                  <span className="text-stone-400 block mb-0.5">{t('detail.density')}</span>
                  <span className="font-medium text-stone-900">{product.density}</span>
                </div>
              )}
              {product.shape && (
                <div>
                  <span className="text-stone-400 block mb-0.5">{t('detail.shape')}</span>
                  <span className="font-medium text-stone-900">{product.shape}</span>
                </div>
              )}
              {product.bandType && (
                <div>
                  <span className="text-stone-400 block mb-0.5">{t('detail.bandConstruction')}</span>
                  <span className="font-medium text-stone-900">{product.bandType}</span>
                </div>
              )}
              {product.format && (
                <div className="col-span-1 sm:col-span-2">
                  <span className="text-stone-400 block mb-0.5">{t('detail.format')}</span>
                  <span className="font-medium text-stone-900">{product.format}</span>
                </div>
              )}
            </div>
          </div>

          {/* Commercial Readiness Callout */}
          <div className="p-4 bg-stone-100/70 border border-stone-200 rounded-lg space-y-1.5 text-xs text-stone-600">
            <div className="flex items-center gap-1.5 font-medium text-stone-900">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>{t('detail.readinessTitle')}</span>
            </div>
            <p className="text-[11px] leading-relaxed text-stone-500">
              {t('detail.readinessDesc')}
            </p>
          </div>

          {/* Primary CTA (Touch friendly) */}
          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => onOpenInquiry(product.name)}
              className="w-full min-h-[46px] flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-stone-900 hover:bg-stone-800 rounded-md transition-colors cursor-pointer shadow-xs active:bg-stone-950"
            >
              <span>{t('detail.inquireCTA')}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <NavLink
              page="products" onNavigate={onBackToCatalog}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-stone-600 hover:text-stone-900 transition-colors cursor-pointer"
            >
              {t('detail.backCTA')}
            </NavLink>
          </div>
        </div>
      </div>

      {/* Related Category Products */}
      {relatedProducts.length > 0 && (
        <div className="border-t border-stone-200 pt-10 sm:pt-12 space-y-6">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-widest text-stone-500 font-medium">
              {t('detail.relatedKicker')}
            </span>
            <h2 className="font-sans text-xl sm:text-2xl text-stone-900 font-bold">
              {t('detail.moreIn')} {product.categoryLabel}
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {relatedProducts.map((relProduct) => (
              <ProductCard
                key={relProduct.id}
                product={relProduct}
                onSelect={(id) => onSelectProduct(id)}
                onQuickInquire={(p) => onOpenInquiry(p.name)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
