import React, { useState, useMemo, useEffect } from 'react';
import { PRODUCTS } from '../data/products';
import { CategoryFilterType, Product } from '../types';
import { ProductCard } from '../components/catalog/ProductCard';
import { ClusterTypeTable } from '../components/catalog/ClusterTypeTable';
import { CategoryFilter } from '../components/catalog/CategoryFilter';
import { Sparkles, RotateCcw, Play } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ProductsPageProps {
  initialCategory?: CategoryFilterType;
  onSelectProduct: (productId: string) => void;
  onOpenInquiry: (productName?: string) => void;
  onNavigateTutorial?: (category: 'cluster' | 'magnetic') => void;
  onSelectCategory?: (category: CategoryFilterType) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  initialCategory = 'all',
  onSelectProduct,
  onOpenInquiry,
  onNavigateTutorial,
  onSelectCategory,
}) => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilterType>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const revealRef = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  // Counts for each category
  const counts = useMemo(() => {
    return {
      all: PRODUCTS.length,
      cluster: PRODUCTS.filter((p) => p.category === 'cluster').length,
      magnetic: PRODUCTS.filter((p) => p.category === 'magnetic').length,
      regular: PRODUCTS.filter((p) => p.category === 'regular').length,
      'eyeliner-magnetic': PRODUCTS.filter((p) => p.category === 'eyeliner-magnetic').length,
    };
  }, []);

  // Filtered products based on category and search query
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;

      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        [
          product.name,
          product.nameId,
          product.code,
          product.styleProfile,
          product.styleProfileId,
          product.bandType,
          product.density,
          product.densityId,
          product.shape,
          product.shapeId,
          product.categoryLabel,
        ].some((text) => text?.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleSelectCategory = (category: CategoryFilterType) => {
    setSelectedCategory(category);
    onSelectCategory?.(category);
  };

  const handleResetFilters = () => {
    if (selectedCategory !== 'all') handleSelectCategory('all');
    setSearchQuery('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 sm:space-y-10 overflow-x-hidden">
      {/* Header Area */}
      <div ref={revealRef} className="reveal-linear max-w-3xl space-y-3">
        {/* Unboxed Metadata (Zero-Pill Rule) */}
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-stone-500 font-medium">
          <span>{t('catalog.kicker')}</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl text-stone-900 font-bold tracking-tight">
            {selectedCategory === 'all' ? t('catalog.title') : t(`catalog.${selectedCategory}.title`)}
          </h1>

          {(selectedCategory === 'cluster' || selectedCategory === 'magnetic') && onNavigateTutorial && (
            <button
              onClick={() => onNavigateTutorial(selectedCategory)}
              className="self-start sm:self-auto min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-stone-900 text-white hover:bg-stone-800 rounded-md transition-colors cursor-pointer active:bg-stone-950 shadow-xs"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{t('tutorial.howToUse')}</span>
            </button>
          )}
        </div>

        <p className="text-xs sm:text-base text-stone-600 leading-relaxed font-normal">
          {selectedCategory === 'all' ? t('catalog.subtitle') : t(`catalog.${selectedCategory}.subtitle`)}
        </p>
      </div>

      {/* Filter and Search Bar */}
      <CategoryFilter
        currentCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        searchQuery={searchQuery}
        onSearchChange={(q) => setSearchQuery(q)}
        counts={counts}
      />

      {/* Category Narrative Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 font-medium">
        <div>
          {t('catalog.count.showing')}{' '}
          <span className="font-mono font-semibold text-stone-900">
            {filteredProducts.length}
          </span>{' '}
          {t('catalog.count.of')} {PRODUCTS.length} {t('catalog.count.products')}
          {selectedCategory !== 'all' && (
            <span>
              {' '}{t('catalog.count.in')}{' '}
              <span className="font-medium text-stone-800">
                {selectedCategory === 'cluster'
                  ? t('catalog.tabs.cluster')
                  : selectedCategory === 'magnetic'
                  ? t('catalog.tabs.magnetic')
                  : selectedCategory === 'regular'
                  ? t('catalog.tabs.regular')
                  : t('catalog.tabs.eyelinerMagnetic')}
              </span>
            </span>
          )}
          {searchQuery && (
            <span> {t('catalog.count.matching')} &ldquo;{searchQuery}&rdquo;</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {(selectedCategory !== 'all' || searchQuery) && (
            <button
              onClick={handleResetFilters}
              className="min-h-[36px] inline-flex items-center gap-1.5 text-stone-700 hover:text-stone-900 transition-colors cursor-pointer font-medium"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t('catalog.reset')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Responsive Product Grid: 2 columns on mobile, 3 on tablet, 4 on desktop */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
          {filteredProducts.map((product: Product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(id) => onSelectProduct(id)}
              onQuickInquire={(p) => onOpenInquiry(p.name)}
            />
          ))}
        </div>
      ) : (
        /* Polished Empty State */
        <div className="py-16 sm:py-20 text-center bg-white border border-stone-200 rounded-lg p-6 sm:p-8 space-y-4 max-w-xl mx-auto">
          <div className="w-12 h-12 mx-auto rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
            <Sparkles className="w-6 h-6 stroke-[1.5]" />
          </div>
          <div className="space-y-1">
            <h3 className="font-sans text-lg sm:text-xl font-semibold text-stone-900">
              {t('catalog.empty.title')}
            </h3>
            <p className="text-xs sm:text-sm text-stone-500 max-w-sm mx-auto">
              {t('catalog.empty.desc')}
            </p>
          </div>
          <button
            onClick={handleResetFilters}
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-stone-900 hover:bg-stone-800 rounded-md transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t('catalog.tabs.all')}</span>
          </button>
        </div>
      )}

      {selectedCategory === 'cluster' && !searchQuery && <ClusterTypeTable onSelectProduct={onSelectProduct} />}
    </div>
  );
};
