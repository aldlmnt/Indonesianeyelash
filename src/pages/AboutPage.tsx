import React from 'react';
import { ArrowRight, Building, Layers, ShieldCheck, Handshake, Info } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface AboutPageProps {
  onNavigate: (page: string) => void;
  onOpenInquiry: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onOpenInquiry,
}) => {
  const { t } = useLanguage();

  const headerRevealRef = useScrollReveal<HTMLDivElement>();
  const introRevealRef = useScrollReveal<HTMLDivElement>();
  const focusRevealRef = useScrollReveal<HTMLDivElement>();
  const valuesRevealRef = useScrollReveal<HTMLDivElement>();
  const ctaRevealRef = useScrollReveal<HTMLDivElement>();

  const businessFocusItems = [
    {
      title: t('about.focus.point1.title'),
      description: t('about.focus.point1.desc'),
    },
    {
      title: t('about.focus.point2.title'),
      description: t('about.focus.point2.desc'),
    },
    {
      title: t('about.focus.point3.title'),
      description: t('about.focus.point3.desc'),
    },
  ];

  const companyValueItems = [
    {
      title: t('about.values.point1.title'),
      description: t('about.values.point1.desc'),
    },
    {
      title: t('about.values.point2.title'),
      description: t('about.values.point2.desc'),
    },
    {
      title: t('about.values.point3.title'),
      description: t('about.values.point3.desc'),
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-12 sm:space-y-16 overflow-x-hidden">
      {/* 1. Page Header */}
      <div ref={headerRevealRef} className="reveal-linear max-w-3xl space-y-3">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-stone-500 font-medium">
          <span>{t('about.kicker')}</span>
        </div>

        <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl text-stone-900 font-bold">
          {t('about.title')}
        </h1>

        <p className="text-sm sm:text-lg text-stone-600 leading-relaxed">
          {t('about.subtitle')}
        </p>
      </div>

      {/* 2. Editorial Grid: Company Introduction & Background */}
      <div
        ref={introRevealRef}
        className="reveal-linear grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 border-t border-stone-200 pt-10 sm:pt-12"
      >
        {/* Company Introduction */}
        <div className="lg:col-span-6 space-y-4">
          <span className="text-xs uppercase tracking-wider font-semibold text-stone-500">
            {t('about.intro.num')}
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl text-stone-900 font-bold">
            {t('about.intro.title')}
          </h2>
          <p className="text-xs sm:text-base text-stone-600 leading-relaxed">
            {t('about.intro.p1')}
          </p>
          <p className="text-xs sm:text-base text-stone-600 leading-relaxed">
            {t('about.intro.p2')}
          </p>
        </div>

        {/* Company Background (Clearly marked with editable placeholders) */}
        <div className="lg:col-span-6 space-y-4">
          <span className="text-xs uppercase tracking-wider font-semibold text-stone-500">
            {t('about.bg.num')}
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl text-stone-900 font-bold">
            {t('about.bg.title')}
          </h2>
          <p className="text-xs sm:text-base text-stone-600 leading-relaxed">
            {t('about.bg.p1')}
          </p>

          {/* Placeholder Notice Box */}
          <div className="p-4 bg-stone-50 border border-stone-200 rounded-md space-y-2 text-xs text-stone-600">
            <div className="flex items-center gap-2 text-stone-800 font-medium">
              <Info className="w-4 h-4 text-stone-500 shrink-0" />
              <span>{t('about.bg.boxTitle')}</span>
            </div>
            <p className="text-stone-500 leading-relaxed text-[11px] sm:text-xs">
              {t('about.bg.boxDesc')}
            </p>
          </div>
        </div>
      </div>

      {/* 3. Business Focus */}
      <div ref={focusRevealRef} className="reveal-linear border-t border-stone-200 pt-10 sm:pt-12 space-y-6 sm:space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs uppercase tracking-wider font-semibold text-stone-500">
            {t('about.focus.num')}
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl text-stone-900 font-bold">
            {t('about.focus.title')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {businessFocusItems.map((focus, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 bg-white border border-stone-200 rounded-lg space-y-3"
            >
              <div className="w-8 h-8 rounded-md bg-stone-100 flex items-center justify-center text-stone-800 font-mono text-xs font-semibold">
                0{idx + 1}
              </div>
              <h3 className="font-sans text-lg font-semibold text-stone-900">
                {focus.title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {focus.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Company Values */}
      <div ref={valuesRevealRef} className="reveal-linear border-t border-stone-200 pt-10 sm:pt-12 space-y-6 sm:space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs uppercase tracking-wider font-semibold text-stone-500">
            {t('about.values.num')}
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl text-stone-900 font-bold">
            {t('about.values.title')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {companyValueItems.map((val, idx) => {
            const icons = [
              <ShieldCheck key="1" className="w-5 h-5 text-stone-700" />,
              <Building key="2" className="w-5 h-5 text-stone-700" />,
              <Handshake key="3" className="w-5 h-5 text-stone-700" />,
            ];

            return (
              <div
                key={idx}
                className="p-5 sm:p-6 bg-white border border-stone-200 rounded-lg space-y-3"
              >
                {icons[idx % icons.length]}
                <h3 className="font-sans text-lg font-semibold text-stone-900">
                  {val.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {val.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Inquiries Call to Action */}
      <div
        ref={ctaRevealRef}
        className="reveal-linear p-6 sm:p-10 bg-stone-900 text-white rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
      >
        <div className="space-y-1 max-w-xl">
          <h3 className="font-sans text-xl sm:text-2xl text-white font-bold">
            {t('about.cta.title')}
          </h3>
          <p className="text-xs sm:text-sm text-stone-300">
            {t('about.cta.desc')}
          </p>
        </div>

        <div className="flex gap-3 w-full sm:w-auto">
          <button
            onClick={onOpenInquiry}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider bg-white text-stone-900 hover:bg-stone-100 rounded-md transition-colors cursor-pointer active:bg-stone-200"
          >
            <span>{t('about.cta.button')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
