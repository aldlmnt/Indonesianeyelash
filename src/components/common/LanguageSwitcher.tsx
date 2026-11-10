import React from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { Language } from '../../i18n/types';

interface LanguageSwitcherProps {
  className?: string;
  onLanguageSelected?: () => void;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  className = '',
  onLanguageSelected,
}) => {
  const { language, setLanguage } = useLanguage();

  const options: { code: Language; label: string; full: string }[] = [
    { code: 'ID', label: 'ID', full: 'Bahasa Indonesia' },
    { code: 'ENG', label: 'ENG', full: 'English' },
  ];

  const handleSelect = (code: Language) => {
    setLanguage(code);

    if (typeof window !== 'undefined') {
      const targetLangPrefix = code === 'ID' ? '/id' : '/en';
      const currentPath = window.location.pathname;
      let newPath = currentPath;

      if (currentPath.startsWith('/en/')) {
        newPath = currentPath.replace(/^\/en\//, `${targetLangPrefix}/`);
      } else if (currentPath === '/en') {
        newPath = `${targetLangPrefix}/`;
      } else if (currentPath.startsWith('/id/')) {
        newPath = currentPath.replace(/^\/id\//, `${targetLangPrefix}/`);
      } else if (currentPath === '/id') {
        newPath = `${targetLangPrefix}/`;
      } else if (currentPath === '/') {
        newPath = `${targetLangPrefix}/`;
      } else {
        newPath = `${targetLangPrefix}${currentPath.startsWith('/') ? '' : '/'}${currentPath}`;
      }

      const newUrl = `${newPath}${window.location.search}${window.location.hash}`;
      if (newUrl !== window.location.pathname + window.location.search + window.location.hash) {
        window.history.pushState(null, '', newUrl);
      }
    }

    if (onLanguageSelected) {
      onLanguageSelected();
    }
  };

  return (
    <div
      role="group"
      aria-label="Pilih bahasa / Select language"
      className={`inline-flex items-center p-1 bg-stone-200/80 rounded-full border border-stone-300/80 ${className}`}
      style={{ borderRadius: '9999px' }}
    >
      {options.map((opt) => {
        const isActive = language === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => handleSelect(opt.code)}
            aria-pressed={isActive}
            title={opt.full}
            className={`cursor-pointer font-sans text-xs font-medium px-4 py-1.5 transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-stone-800 ${
              isActive
                ? 'bg-white text-stone-900 font-semibold shadow-xs'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/50'
            }`}
            style={{ borderRadius: '9999px' }}
          >
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
};
