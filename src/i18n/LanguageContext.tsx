import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, LanguageContextType } from './types';
import { TRANSLATIONS } from './translations';

const STORAGE_KEY = 'csd_eyelash_language';

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children?: React.ReactNode; initialLanguage?: Language }> = ({
  children,
  initialLanguage,
}) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (initialLanguage) {
      return initialLanguage;
    }
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase();
      if (path === '/id' || path.startsWith('/id/')) {
        return 'ID';
      }
      if (path === '/en' || path.startsWith('/en/')) {
        return 'ENG';
      }
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'ID' || saved === 'ENG') {
        return saved;
      }
    } catch {
      // In sandboxed environments or private browsing
    }
    return 'ENG'; // Default to English as specified
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  };

  const t = (key: string, params?: Record<string, string | number>): string => {
    const dict = TRANSLATIONS[language] || TRANSLATIONS.ENG;
    let text = dict[key] || TRANSLATIONS.ENG[key] || key;

    if (params) {
      Object.entries(params).forEach(([paramKey, val]) => {
        text = text.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(val));
      });
    }

    return text;
  };

  // Sync document lang attribute
  useEffect(() => {
    document.documentElement.lang = language === 'ID' ? 'id' : 'en';
  }, [language]);

  // Keep language in sync with popstate/URL navigation if user hits back/forward between language URLs
  useEffect(() => {
    const onLocationChange = () => {
      const path = window.location.pathname.toLowerCase();
      if (path === '/id' || path.startsWith('/id/')) {
        setLanguageState('ID');
      } else if (path === '/en' || path.startsWith('/en/')) {
        setLanguageState('ENG');
      }
    };

    window.addEventListener('popstate', onLocationChange);
    return () => window.removeEventListener('popstate', onLocationChange);
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
