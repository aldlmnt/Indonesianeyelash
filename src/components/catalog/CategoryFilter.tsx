import React from 'react';
import { CategoryFilterType } from '../../types';
import { Search } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { NavLink } from '../common/NavLink';

interface CategoryFilterProps {
  currentCategory: CategoryFilterType;
  onSelectCategory: (category: CategoryFilterType) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  counts: {
    all: number;
    cluster: number;
    magnetic: number;
    regular: number;
    'eyeliner-magnetic': number;
  };
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  currentCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  counts,
}) => {
  const { t } = useLanguage();

  const categories: { id: CategoryFilterType; label: string; count: number }[] = [
    { id: 'all', label: t('catalog.tabs.all'), count: counts.all },
    { id: 'cluster', label: t('catalog.tabs.cluster'), count: counts.cluster },
    { id: 'magnetic', label: t('catalog.tabs.magnetic'), count: counts.magnetic },
    { id: 'regular', label: t('catalog.tabs.regular'), count: counts.regular },
    { id: 'eyeliner-magnetic', label: t('catalog.tabs.eyelinerMagnetic'), count: counts['eyeliner-magnetic'] },
  ];

  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-stone-200 pb-5 w-full">
      {/* Category Tabs (Horizontal scroll on mobile with no page overflow) */}
      <div className="w-full lg:w-auto overflow-x-auto pb-1 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
        <div className="inline-flex items-center gap-1.5 p-1 bg-stone-100 rounded-lg min-w-max">
          {categories.map((cat) => {
            const isActive = currentCategory === cat.id;
            return (
              <NavLink
                key={cat.id}
                page="products" extra={cat.id} onNavigate={() => onSelectCategory(cat.id)}
                className={`min-h-[40px] flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white text-stone-900 shadow-xs font-semibold'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-white/50'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? 'text-stone-900 font-semibold' : 'text-stone-400'
                  }`}
                >
                  ({cat.count})
                </span>
              </NavLink>
            );
          })}
        </div>
      </div>

      {/* Search Input for fast product identifier or style lookup */}
      <div className="relative w-full lg:w-72">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="w-4 h-4 text-stone-400" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t('catalog.search.placeholder')}
          className="w-full min-h-[42px] pl-9 pr-14 py-2 text-xs text-stone-900 bg-white border border-stone-200 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900 focus:border-stone-900 transition-colors placeholder:text-stone-400"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-stone-500 hover:text-stone-800 cursor-pointer font-medium"
          >
            {t('catalog.search.clear')}
          </button>
        )}
      </div>
    </div>
  );
};
