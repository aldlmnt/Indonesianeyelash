import React from 'react';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';
import { useLanguage } from '../../i18n/LanguageContext';

interface FooterProps {
  onNavigate: (page: string, category?: string) => void;
  onOpenInquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenInquiry }) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-16 border-b border-stone-800">
          {/* Column 1: Company Brand */}
          <div className="space-y-4">
            <span className="font-sans text-2xl font-semibold tracking-tight text-white block">
              {COMPANY_INFO.name}
            </span>
            <p className="text-sm text-stone-400 leading-relaxed">
              {t('footer.desc')}
            </p>
            <div className="pt-2 text-xs text-stone-400">
              <span className="inline-block text-stone-300 font-medium">
                {t('footer.tradeFocus')}
              </span>
            </div>
          </div>

          {/* Column 2: Product Categories */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold tracking-wider uppercase text-stone-200">
              {t('footer.collections')}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigate('products', 'cluster')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('categories.cluster.title')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products', 'magnetic')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('categories.magnetic.title')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products', 'regular')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('categories.regular.title')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products', 'eyeliner-magnetic')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  {t('categories.eyeliner.title')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products', 'all')}
                  className="hover:text-white transition-colors cursor-pointer text-left text-stone-400"
                >
                  {t('footer.viewFull')}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate & Quick Navigation */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold tracking-wider uppercase text-stone-200">
              {t('footer.quickNav')}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav.home')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav.products')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('results')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav.results')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav.about')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav.contact')}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Placeholders */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold tracking-wider uppercase text-stone-200">
              {t('footer.inquiries')}
            </h4>
            <p className="text-sm text-stone-400">
              {t('footer.ready')}
            </p>
            <button
              onClick={onOpenInquiry}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-900 bg-white hover:bg-stone-100 rounded-md transition-colors cursor-pointer"
            >
              <span>{t('footer.submitCTA')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <div className="pt-2 space-y-2 text-xs text-stone-400">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-stone-300 shrink-0" />
                <span className="truncate">{COMPANY_INFO.email}</span>
              </a>
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-stone-300 shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-stone-300 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 text-xs text-stone-400">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
};
