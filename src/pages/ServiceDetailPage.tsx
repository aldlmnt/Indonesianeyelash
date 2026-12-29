import React from 'react';
import { ArrowLeft, Sliders, FlaskConical, CheckCircle2, Palette, ShieldCheck, Layers, Sparkles, Tag, Boxes } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { NavLink } from '../components/common/NavLink';
import { SERVICE_FAQS } from '../data/serviceFaqs';
import { optimizedImage } from '../utils/image';
import { useScrollReveal } from '../hooks/useScrollReveal';

export type ServiceType = 'oem' | 'odm' | 'private-label' | 'moq-production' | 'quality-development';

export interface ServiceDetailPageProps {
  serviceId: ServiceType;
  onNavigate: (page: string, extra?: string) => void;
  onOpenInquiry: (productName?: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  serviceId,
  onNavigate,
  onOpenInquiry,
}) => {
  const { t, language } = useLanguage();
  const headerRevealRef = useScrollReveal<HTMLDivElement>();
  const imageRevealRef = useScrollReveal<HTMLDivElement>();
  const explanationRevealRef = useScrollReveal<HTMLDivElement>();
  const focusRevealRef = useScrollReveal<HTMLDivElement>();
  const ctaRevealRef = useScrollReveal<HTMLDivElement>();

  // Service configuration map
  const getServiceData = () => {
    switch (serviceId) {
      case 'oem':
        return {
          title: t('serviceDetail.oem.title'),
          subtitle: t('serviceDetail.oem.subtitle'),
          image: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793259214/Kedip_Magnetic_Lashes_in_Bloom.png',
          imageAlt: 'OEM False Eyelash Contract Manufacturing in Indonesia by Sentra Digimarket',
          kickerBadge: 'Contract Manufacturing',
          explanationHeadline: t('serviceDetail.oem.headline'),
          p1: t('serviceDetail.oem.p1'),
          p2: t('serviceDetail.oem.p2'),
          p3: t('serviceDetail.oem.p3'),
          focusAreas: [
            { number: '01', title: t('serviceDetail.oem.focus1.title'), desc: t('serviceDetail.oem.focus1.desc'), icon: Sliders },
            { number: '02', title: t('serviceDetail.oem.focus2.title'), desc: t('serviceDetail.oem.focus2.desc'), icon: Layers },
            { number: '03', title: t('serviceDetail.oem.focus3.title'), desc: t('serviceDetail.oem.focus3.desc'), icon: CheckCircle2 },
            { number: '04', title: t('serviceDetail.oem.focus4.title'), desc: t('serviceDetail.oem.focus4.desc'), icon: ShieldCheck },
          ],
          ctaTitle: t('serviceDetail.oem.cta.title'),
          ctaText: t('serviceDetail.oem.cta.text'),
          inquiryTarget: 'OEM Contract Manufacturing Inquiry',
        };
      case 'odm':
        return {
          title: t('serviceDetail.odm.title'),
          subtitle: t('serviceDetail.odm.subtitle'),
          image: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793345475/Gemini_Generated_Image_u4w124u4w124u4w1.jpg',
          imageAlt: 'ODM Turnkey Eyelash Solutions and Custom Design by Sentra Digimarket Indonesia',
          kickerBadge: 'Turnkey Solutions',
          explanationHeadline: t('serviceDetail.odm.headline'),
          p1: t('serviceDetail.odm.p1'),
          p2: t('serviceDetail.odm.p2'),
          p3: t('serviceDetail.odm.p3'),
          focusAreas: [
            { number: '01', title: t('serviceDetail.odm.focus1.title'), desc: t('serviceDetail.odm.focus1.desc'), icon: Sparkles },
            { number: '02', title: t('serviceDetail.odm.focus2.title'), desc: t('serviceDetail.odm.focus2.desc'), icon: Layers },
            { number: '03', title: t('serviceDetail.odm.focus3.title'), desc: t('serviceDetail.odm.focus3.desc'), icon: CheckCircle2 },
            { number: '04', title: t('serviceDetail.odm.focus4.title'), desc: t('serviceDetail.odm.focus4.desc'), icon: Palette },
          ],
          ctaTitle: t('serviceDetail.odm.cta.title'),
          ctaText: t('serviceDetail.odm.cta.text'),
          inquiryTarget: 'ODM Turnkey Solutions Inquiry',
        };
      case 'private-label':
        return {
          title: t('serviceDetail.privateLabel.title'),
          subtitle: t('serviceDetail.privateLabel.subtitle'),
          image: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793345477/Set_Bulu_Mata_Magnetis_Premium.png',
          imageAlt: 'Private Label False Eyelash Packaging and Branding Manufacturing in Indonesia',
          kickerBadge: 'Bespoke Branding',
          explanationHeadline: t('serviceDetail.privateLabel.headline'),
          p1: t('serviceDetail.privateLabel.p1'),
          p2: t('serviceDetail.privateLabel.p2'),
          p3: t('serviceDetail.privateLabel.p3'),
          focusAreas: [
            { number: '01', title: t('serviceDetail.privateLabel.focus1.title'), desc: t('serviceDetail.privateLabel.focus1.desc'), icon: Tag },
            { number: '02', title: t('serviceDetail.privateLabel.focus2.title'), desc: t('serviceDetail.privateLabel.focus2.desc'), icon: Palette },
            { number: '03', title: t('serviceDetail.privateLabel.focus3.title'), desc: t('serviceDetail.privateLabel.focus3.desc'), icon: CheckCircle2 },
            { number: '04', title: t('serviceDetail.privateLabel.focus4.title'), desc: t('serviceDetail.privateLabel.focus4.desc'), icon: Boxes },
          ],
          ctaTitle: t('serviceDetail.privateLabel.cta.title'),
          ctaText: t('serviceDetail.privateLabel.cta.text'),
          inquiryTarget: 'Private Label Packaging Inquiry',
        };
      case 'moq-production':
        return {
          title: t('serviceDetail.moq.title'),
          subtitle: t('serviceDetail.moq.subtitle'),
          image: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793345476/Gemini_Generated_Image_31l1x931l1x931l1.jpg',
          imageAlt: 'Flexible Low MOQ False Eyelash Production by Sentra Digimarket, Semarang Indonesia',
          kickerBadge: 'Scalable Production',
          explanationHeadline: t('serviceDetail.moq.headline'),
          p1: t('serviceDetail.moq.p1'),
          p2: t('serviceDetail.moq.p2'),
          p3: t('serviceDetail.moq.p3'),
          focusAreas: [
            { number: '01', title: t('serviceDetail.moq.focus1.title'), desc: t('serviceDetail.moq.focus1.desc'), icon: Boxes },
            { number: '02', title: t('serviceDetail.moq.focus2.title'), desc: t('serviceDetail.moq.focus2.desc'), icon: Layers },
            { number: '03', title: t('serviceDetail.moq.focus3.title'), desc: t('serviceDetail.moq.focus3.desc'), icon: CheckCircle2 },
            { number: '04', title: t('serviceDetail.moq.focus4.title'), desc: t('serviceDetail.moq.focus4.desc'), icon: ShieldCheck },
          ],
          ctaTitle: t('serviceDetail.moq.cta.title'),
          ctaText: t('serviceDetail.moq.cta.text'),
          inquiryTarget: '100 Units MOQ Production Inquiry',
        };
      case 'quality-development':
      default:
        return {
          title: t('quality.title'),
          subtitle: t('quality.subtitle'),
          image: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793263351/WhatsApp_Image_2026-10-29_at_15.39.48_1.jpg',
          imageAlt: 'Eyelash Quality Control and Product Development Craftsmanship in Indonesia',
          kickerBadge: 'Quality Assurance',
          explanationHeadline: t('quality.section.explanation'),
          p1: t('quality.p1'),
          p2: t('quality.p2'),
          p3: t('quality.p3'),
          focusAreas: [
            { number: '01', title: t('quality.focus1.title'), desc: t('quality.focus1.desc'), icon: Sliders },
            { number: '02', title: t('quality.focus2.title'), desc: t('quality.focus2.desc'), icon: FlaskConical },
            { number: '03', title: t('quality.focus3.title'), desc: t('quality.focus3.desc'), icon: CheckCircle2 },
            { number: '04', title: t('quality.focus4.title'), desc: t('quality.focus4.desc'), icon: Palette },
          ],
          ctaTitle: t('quality.cta.title'),
          ctaText: t('quality.cta.text'),
          inquiryTarget: 'Quality & Product Development Inquiry',
        };
    }
  };

  const service = getServiceData();
  const faqs = SERVICE_FAQS[serviceId][language];

  const relatedLinks: { page: string; extra?: string; label: string }[] = [
    { page: 'products', extra: 'cluster', label: t('serviceDetail.related.cluster') },
    { page: 'products', extra: 'magnetic', label: t('serviceDetail.related.magnetic') },
    { page: 'products', extra: 'regular', label: t('serviceDetail.related.regular') },
    { page: 'services/oem', label: t('serviceDetail.oem.title') },
    { page: 'services/odm', label: t('serviceDetail.odm.title') },
    { page: 'services/private-label', label: t('serviceDetail.privateLabel.title') },
    { page: 'services/moq-production', label: t('serviceDetail.moq.title') },
    { page: 'services/quality-development', label: t('quality.title') },
  ].filter((link) => link.page !== `services/${serviceId}`);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-12 sm:space-y-16 overflow-x-hidden font-sans">
      {/* Navigation Breadcrumb / Back to Home */}
      <nav aria-label="Breadcrumb" className="pt-2">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-stone-500">
          <NavLink
            page="home" onNavigate={onNavigate}
            className="min-h-[44px] inline-flex items-center gap-1.5 text-stone-600 hover:text-stone-900 transition-colors font-medium cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('serviceDetail.backToHome')}</span>
          </NavLink>
          <span className="text-stone-300">/</span>
          <span className="text-stone-500 font-normal">{t('serviceDetail.breadcrumb.services')}</span>
          <span className="text-stone-300">/</span>
          <span className="text-stone-900 font-semibold truncate">
            {service.title}
          </span>
        </div>
      </nav>

      {/* Section 1: Page Heading (Strict visual hierarchy: 1. Eyebrow "LEARN MORE", 2. Main title, 3. Subtitle, 4. Image) */}
      <header ref={headerRevealRef} className="reveal-linear max-w-3xl space-y-3 sm:space-y-4">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-stone-700 bg-stone-100 border border-stone-200/90 px-3 py-1 rounded-md inline-block">
            {t('serviceDetail.eyebrow')}
          </span>
        </div>
        <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 text-balance">
          {service.title}
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-stone-600 font-normal leading-relaxed">
          {service.subtitle}
        </p>
      </header>

      {/* Section 2: Main Image (Clean presentation without text overlay) */}
      <section ref={imageRevealRef} className="reveal-linear">
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] max-h-[520px] rounded-2xl sm:rounded-3xl overflow-hidden border border-stone-200/90 bg-stone-100 shadow-sm">
          <img
            src={optimizedImage(service.image, 1400)}
            alt={service.imageAlt}
            className="w-full h-full object-cover object-center"
            loading="eager"
            fetchPriority="high"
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
              {service.kickerBadge}
            </span>
          </div>

          <h2 className="font-sans text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
            {service.explanationHeadline}
          </h2>

          <div className="space-y-4 text-sm sm:text-base text-stone-600 leading-relaxed font-normal">
            <p>{service.p1}</p>
            <p>{service.p2}</p>
            <p>{service.p3}</p>
          </div>
        </div>
      </section>

      {/* Section 4: Key Focus Areas (Clean, balanced 4-item grid) */}
      <section ref={focusRevealRef} className="reveal-linear space-y-6 sm:space-y-8">
        <div>
          <span className="text-xs uppercase tracking-widest text-stone-500 font-semibold block mb-2">
            {t('serviceDetail.capabilities')}
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
            {t('serviceDetail.focusTitle')}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {service.focusAreas.map((area, idx) => {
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

      {/* Section 5: Buyer questions, always visible so the answers can be read and indexed */}
      <section className="space-y-6 sm:space-y-8">
        <h2 className="font-sans text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
          {t('faq.title')}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-8">
          {faqs.map((faq) => (
            <div key={faq.q} className="space-y-2">
              <h3 className="font-sans text-base sm:text-lg font-bold text-stone-900 tracking-tight">{faq.q}</h3>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 6: Related products and services */}
      <nav aria-label={t('serviceDetail.related.title')} className="space-y-4">
        <h2 className="font-sans text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
          {t('serviceDetail.related.title')}
        </h2>
        <ul className="flex flex-wrap gap-3">
          {relatedLinks.map((link) => (
            <li key={`${link.page}/${link.extra ?? ''}`}>
              <NavLink
                page={link.page}
                extra={link.extra}
                onNavigate={onNavigate}
                className="min-h-[44px] inline-flex items-center px-4 py-2 text-sm font-medium text-stone-800 bg-white border border-stone-200 rounded-md hover:bg-stone-50 transition-colors"
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Section 7: Contact CTA (Text only, centered, no decorative arrow) */}
      <section
        ref={ctaRevealRef}
        className="reveal-linear bg-stone-900 text-white rounded-2xl sm:rounded-3xl p-8 sm:p-12 lg:p-14 shadow-md"
      >
        <div className="max-w-2xl space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-stone-400 block">
            {t('serviceDetail.startProject')}
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white text-balance">
            {service.ctaTitle}
          </h2>
          <p className="text-sm sm:text-base text-stone-300 leading-relaxed font-normal">
            {service.ctaText}
          </p>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => onOpenInquiry(service.inquiryTarget)}
              className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-stone-900 bg-white hover:bg-stone-100 rounded-md transition-colors cursor-pointer shadow-sm active:bg-stone-200 text-center"
            >
              <span>{t('serviceDetail.cta.button')}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
