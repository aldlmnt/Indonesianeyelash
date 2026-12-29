import React, { useState } from 'react';
import { Eye, Sparkles } from 'lucide-react';
import { Product } from '../../types';
import { useLanguage } from '../../i18n/LanguageContext';
import { getLocalizedProduct } from '../../data/products';
import { NavLink } from '../common/NavLink';
import { optimizedImage } from '../../utils/image';

interface ProductCardProps {
  product: Product;
  onSelect: (productId: string) => void;
  onQuickInquire?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product: rawProduct,
  onSelect,
  onQuickInquire,
}) => {
  const { language, t } = useLanguage();
  const product = getLocalizedProduct(rawProduct, language);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="group relative flex flex-col bg-white border border-stone-200/90 rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md h-full">
      {/* Product Image Container (Consistent 4:3 ratio) */}
      <div className="relative aspect-[4/3] w-full bg-stone-100 overflow-hidden shrink-0">
        {!imageError ? (
          <img
            src={optimizedImage(product.imageUrl, 600)}
            alt={`${product.name} (${product.code}) - ${product.categoryLabel} by Sentra Digimarket Eyelash Manufacturer`}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-stone-100 p-4 text-stone-500">
            <Sparkles className="w-6 h-6 stroke-[1.5] text-stone-400 mb-1" />
            <span className="text-[11px] uppercase tracking-wider font-medium text-stone-600 text-center">
              {product.name}
            </span>
          </div>
        )}

        {/* Hover/Tap Quick Action Overlay */}
        <div className="hidden sm:flex absolute inset-0 bg-stone-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 items-center justify-center p-3">
          <NavLink
            page="product-detail" extra={product.id} onNavigate={() => onSelect(product.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-stone-900 bg-white/95 hover:bg-white rounded-md shadow-xs transition-transform transform translate-y-1 group-hover:translate-y-0 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{t('card.viewDetails')}</span>
          </NavLink>
        </div>
      </div>

      {/* Card Content Area */}
      <div className="flex flex-col flex-grow p-3.5 sm:p-5 space-y-2 sm:space-y-3 justify-between">
        <div className="space-y-1.5">
          {/* Unboxed Metadata (Zero-Pill Rule) */}
          <div className="flex flex-wrap items-center gap-1.5 text-[10px] sm:text-xs text-stone-500">
            <span className="uppercase tracking-wider font-medium text-stone-700 truncate max-w-[140px]">
              {product.categoryLabel}
            </span>
            <span aria-hidden="true" className="text-stone-300">·</span>
            <span className="font-mono text-stone-600 shrink-0">{product.code}</span>
          </div>

          {/* Product Name */}
          <h3 className="font-sans text-sm sm:text-base font-semibold text-stone-900 leading-snug group-hover:text-stone-700 transition-colors line-clamp-2">
            <NavLink page="product-detail" extra={product.id} onNavigate={() => onSelect(product.id)}>
              {product.name}
            </NavLink>
          </h3>

          {/* Style & Band Characteristics */}
          <div className="text-[11px] sm:text-xs text-stone-600 space-y-0.5 pt-1">
            <div className="line-clamp-1">
              <span className="text-stone-400">{t('card.style')}:</span> {product.styleProfile}
            </div>
            <div className="line-clamp-1">
              {product.bandType ? (
                <><span className="text-stone-400">{t('card.band')}:</span> {product.bandType}</>
              ) : (
                <><span className="text-stone-400">{t('detail.density')}:</span> {product.density}</>
              )}
            </div>
          </div>
        </div>

        {/* Card Actions (Mobile friendly with comfortable touch targets) */}
        <div className="pt-2 sm:pt-3 border-t border-stone-100 flex items-center justify-between gap-1.5">
          <NavLink
            page="product-detail" extra={product.id} onNavigate={() => onSelect(product.id)}
            className="min-h-[36px] sm:min-h-[auto] py-1 text-xs font-medium text-stone-900 hover:text-stone-700 underline underline-offset-4 transition-colors cursor-pointer"
          >
            {t('card.overview')}
          </NavLink>
          {onQuickInquire && (
            <button
              onClick={() => onQuickInquire(product)}
              className="min-h-[36px] px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-medium text-stone-700 hover:text-stone-900 rounded bg-stone-100 hover:bg-stone-200 transition-colors cursor-pointer shrink-0"
            >
              {t('card.inquire')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
