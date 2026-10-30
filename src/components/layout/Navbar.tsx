import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { LanguageSwitcher } from '../common/LanguageSwitcher';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string, productId?: string) => void;
  onOpenInquiry: (productName?: string) => void;
  isModalOpen?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenInquiry,
  isModalOpen = false,
}) => {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  // Close hamburger menu if inquiry modal opens
  useEffect(() => {
    if (isModalOpen) {
      setMenuOpen(false);
    }
  }, [isModalOpen]);

  const navLinks = [
    { id: 'home', label: t('nav.home') },
    { id: 'products', label: t('nav.products') },
    { id: 'results', label: t('nav.results') },
    { id: 'about', label: t('nav.about') },
    { id: 'contact', label: t('nav.contact') },
  ];

  // Click outside to close menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuOpen &&
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        ref={menuContainerRef}
        aria-hidden={isModalOpen}
        style={isModalOpen ? { display: 'none' } : undefined}
        className={`fixed top-0 left-0 right-0 z-[60] bg-[#FAF8F5]/95 backdrop-blur-md border-b border-stone-200/80 transition-colors w-full font-sans ${
          isModalOpen ? 'hidden opacity-0 pointer-events-none' : ''
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4 sm:gap-8">
          {/* Zone 1: Brand Wordmark (Single text element wordmark in Poppins) */}
          <button
            onClick={() => handleLinkClick('home')}
            className="text-left group cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 rounded-sm py-1"
          >
            <span className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-stone-900 group-hover:text-stone-700 transition-colors whitespace-nowrap block">
              SENTRA DIGIMARKET
            </span>
          </button>

          {/* Zone 2: Clean single-line text navigation links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-stone-600 font-sans">
            {navLinks.map((link) => {
              const isActive =
                currentPage === link.id ||
                (link.id === 'products' && currentPage === 'product-detail');
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-stone-800 rounded font-medium ${
                    isActive
                      ? 'text-stone-900 font-semibold'
                      : 'hover:text-stone-900'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-stone-900 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Right Controls (Submit Inquiry CTA + Hamburger Menu Toggle) */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Primary Action Button on desktop */}
            <button
              onClick={() => onOpenInquiry()}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold tracking-wide uppercase text-white bg-stone-900 rounded-md hover:bg-stone-800 transition-colors whitespace-nowrap cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-stone-900"
            >
              <span>{t('nav.inquire')}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Hamburger Button (Accessible on both desktop and mobile layouts) */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center text-stone-800 hover:text-stone-900 hover:bg-stone-100/80 active:bg-stone-200/60 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 cursor-pointer transition-colors"
              aria-label={menuOpen ? t('nav.close') : t('nav.open')}
              aria-expanded={menuOpen}
              aria-controls="navigation-dropdown-panel"
            >
              {menuOpen ? (
                <X className="w-6 h-6 stroke-[2]" />
              ) : (
                <Menu className="w-6 h-6 stroke-[2]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Dropdown Navigation Panel with Linear Transition containing Capsule Language Switcher */}
      <div
        id="navigation-dropdown-panel"
        className={`dropdown-panel-linear border-b border-stone-200 bg-[#FAF8F5] shadow-lg ${
          menuOpen ? 'is-open' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6 space-y-4">
          {/* Main Navigation Links */}
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive =
                currentPage === link.id ||
                (link.id === 'products' && currentPage === 'product-detail');
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`min-h-[44px] text-left px-3.5 py-2.5 text-sm sm:text-base font-medium rounded-md transition-colors cursor-pointer flex items-center justify-between ${
                    isActive
                      ? 'bg-stone-200/80 text-stone-900 font-semibold'
                      : 'text-stone-700 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-900" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Elegant Capsule-Style Language Switcher inside the Hamburger Menu */}
          <div className="pt-3 border-t border-stone-200 flex items-center justify-between px-2">
            <span className="text-xs uppercase tracking-wider text-stone-500 font-medium">
              {t('nav.language')}
            </span>
            <LanguageSwitcher />
          </div>

          {/* Primary Action Button inside Menu (especially for mobile) */}
          <div className="pt-2 sm:hidden">
            <button
              onClick={() => {
                setMenuOpen(false);
                onOpenInquiry();
              }}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-stone-900 rounded-md hover:bg-stone-800 transition-colors cursor-pointer shadow-xs active:bg-stone-950"
            >
              <span>{t('nav.inquire')}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
    {/* Spacer to preserve document layout height for fixed header */}
    <div className="h-20 w-full shrink-0" aria-hidden="true" />
  </>
  );
};
