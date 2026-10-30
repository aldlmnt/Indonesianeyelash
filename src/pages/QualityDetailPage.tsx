import React from 'react';
import { ArrowLeft, ArrowRight, Sliders, FlaskConical, CheckCircle2, Palette, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

export interface QualityDetailPageProps {
  onNavigate: (page: string, extra?: string) => void;
  onOpenInquiry: (productName?: string) => void;
}

export const QualityDetailPage: React.FC<QualityDetailPageProps> = ({
  onNavigate,
  onOpenInquiry,
}) => {
  const { t } = useLanguage();
  const headerRevealRef = useScrollReveal<HTMLDivElement>();
  const imageRevealRef = useScrollReveal<HTMLDivElement>();
  const explanationRevealRef = useScrollReveal<HTMLDivElement>();
  const focusRevealRef = useScrollReveal<HTMLDivElement>();
  const ctaRevealRef = useScrollReveal<HTMLDivElement>();

  const focusAreas = [
    {
      number: '01',
      title: t('quality.focus1.title'),
      desc: t('quality.focus1.desc'),
      icon: Sliders,
    },
    {
      number: '02',
      title: t('quality.focus2.title'),
      desc: t('quality.focus2.desc'),
      icon: FlaskConical,
    },
    {
      number: '03',
      title: t('quality.focus3.title'),
      desc: t('quality.focus3.desc'),
      icon: CheckCircle2,
    },
    {
      number: '04',
      title: t('quality.focus4.title'),
      desc: t('quality.focus4.desc'),
      icon: Palette,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-12 sm:space-y-16 overflow-x-hidden font-sans">
      {/* Navigation Breadcrumb / Back to Home */}
      <nav aria-label="Breadcrumb" className="pt-2">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-stone-500">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="min-h-[44px] inline-flex items-center gap-1.5 text-stone-600 hover:text-stone-900 transition-colors font-medium cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('quality.backToHome')}</span>
          </button>
          <span className="text-stone-300">/</span>
          <span className="text-stone-500 font-normal">{t('quality.breadcrumb.services')}</span>
          <span className="text-stone-300">/</span>
          <span className="text-stone-900 font-semibold truncate">
            {t('quality.breadcrumb.current')}
          </span>
        </div>
      </nav>

      {/* Section 1: Page Heading */}
      <header ref={headerRevealRef} className="reveal-linear max-w-3xl space-y-3 sm:space-y-4">
        <div className="inline-flex items-center gap-2">
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-stone-700 bg-stone-100 border border-stone-200/90 px-3 py-1 rounded-md">
            SENTRA DIGIMARKET
          </span>
        </div>
        <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 text-balance">
          {t('quality.title')}
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-stone-600 font-normal leading-relaxed">
          {t('quality.subtitle')}
        </p>
      </header>

      {/* Section 2: Main Image (Clean presentation without text overlay) */}
      <section ref={imageRevealRef} className="reveal-linear">
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] max-h-[520px] rounded-2xl sm:rounded-3xl overflow-hidden border border-stone-200/90 bg-stone-100 shadow-sm">
          <img
            src="https://res.cloudinary.com/apexk0bo/image/upload/v1793263351/WhatsApp_Image_2026-10-29_at_15.39.48_1.jpg"
            alt="Sentra Digimarket Quality & Product Development"
            className="w-full h-full object-cover object-center"
            loading="eager"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Section 3: Detailed Explanation */}
      <section
        ref={explanationRevealRef}
        className="reveal-linear bg-white border border-stone-200/90 rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xs"
      >
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 text-stone-800">
            <ShieldCheck className="w-5 h-5 text-stone-900" />
            <span className="text-xs uppercase tracking-widest font-semibold text-stone-500">
              Manufacturing Excellence
            </span>
          </div>

          <h2 className="font-sans text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
            {t('quality.section.explanation')}
          </h2>

          <div className="space-y-4 text-sm sm:text-base text-stone-600 leading-relaxed font-normal">
            <p>{t('quality.p1')}</p>
            <p>{t('quality.p2')}</p>
            <p>{t('quality.p3')}</p>
          </div>
        </div>
      </section>

      {/* Section 4: Key Focus Areas (Clean, balanced 4-item grid) */}
      <section ref={focusRevealRef} className="reveal-linear space-y-6 sm:space-y-8">
        <div>
          <span className="text-xs uppercase tracking-widest text-stone-500 font-semibold block mb-2">
            Development Standards
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
            {t('quality.focus.title')}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {focusAreas.map((area, idx) => {
            const Icon = area.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-stone-200/90 rounded-xl sm:rounded-2xl p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-stone-100 border border-stone-200/80 flex items-center justify-center text-stone-900">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-stone-400">
                      {area.number}
                    </span>
                  </div>
                  <h3 className="font-sans text-base sm:text-lg font-bold text-stone-900 tracking-tight mb-2">
                    {area.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                    {area.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 5: Contact CTA */}
      <section
        ref={ctaRevealRef}
        className="reveal-linear bg-stone-900 text-white rounded-2xl sm:rounded-3xl p-8 sm:p-12 lg:p-14 shadow-md"
      >
        <div className="max-w-2xl space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-stone-400 block">
            Start Your Project
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white text-balance">
            {t('quality.cta.title')}
          </h2>
          <p className="text-sm sm:text-base text-stone-300 leading-relaxed font-normal">
            {t('quality.cta.text')}
          </p>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => onOpenInquiry('Quality & Product Development Inquiry')}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-stone-900 bg-white hover:bg-stone-100 rounded-md transition-colors cursor-pointer shadow-sm active:bg-stone-200"
            >
              <span>{t('quality.cta.button')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
