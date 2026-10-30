import React from 'react';
import {
  ArrowRight,
  Layers,
  Sparkles,
  Boxes,
  Tag,
  Award,
  Gift,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Play,
  Magnet,
  PenTool,
  Lock,
  ShieldCheck,
  Handshake,
  TrendingDown,
  Scale,
  Plus,
  Minus,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import { CATEGORY_METADATA } from '../data/products';
import { COMPANY_INFO } from '../data/company';
import { HeroCarousel } from '../components/home/HeroCarousel';
import { useLanguage } from '../i18n/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface HomePageProps {
  onNavigate: (page: string, categoryOrProductId?: string) => void;
  onOpenInquiry: (productName?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenInquiry,
}) => {
  const { t } = useLanguage();

  // Scroll reveal hooks for remaining flow sections
  const categoriesRevealRef = useScrollReveal<HTMLDivElement>();
  const moqRevealRef = useScrollReveal<HTMLDivElement>();
  const contactRevealRef = useScrollReveal<HTMLDivElement>();

  // Part 1: Highlighted Business Capabilities
  const part1Capabilities = [
    {
      icon: Layers,
      title: t('home.part1.cap1.title'),
      desc: t('home.part1.cap1.desc'),
    },
    {
      icon: Sparkles,
      title: t('home.part1.cap2.title'),
      desc: t('home.part1.cap2.desc'),
    },
    {
      icon: Tag,
      title: t('home.part1.cap3.title'),
      desc: t('home.part1.cap3.desc'),
    },
    {
      icon: TrendingDown,
      title: t('home.part1.cap4.title'),
      desc: t('home.part1.cap4.desc'),
    },
  ];

  // Part 2: Highlighted Business Values
  const part2Values = [
    {
      icon: Lock,
      title: t('home.part2.val1.title'),
      desc: t('home.part2.val1.desc'),
    },
    {
      icon: ShieldCheck,
      title: t('home.part2.val2.title'),
      desc: t('home.part2.val2.desc'),
    },
    {
      icon: Handshake,
      title: t('home.part2.val3.title'),
      desc: t('home.part2.val3.desc'),
    },
    {
      icon: Scale,
      title: t('home.part2.val4.title'),
      desc: t('home.part2.val4.desc'),
    },
  ];

  // Frequently Asked Questions (FAQ) State and Content
  const [openFaqIndex, setOpenFaqIndex] = React.useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  const faqItems = [
    {
      q: t('faq.q1'),
      a: t('faq.a1'),
    },
    {
      q: t('faq.q2'),
      a: t('faq.a2'),
    },
    {
      q: t('faq.q3'),
      a: t('faq.a3'),
    },
    {
      q: t('faq.q4'),
      a: t('faq.a4'),
    },
  ];

  // 5 Stacking Editorial Cards Data (Consistently structured editorial panels)
  const stackingCards = [
    {
      id: 'oem',
      number: '01',
      tag: 'OEM',
      title: t('home.cards.oem.title'),
      description: t('home.cards.oem.desc'),
      ctaText: t('home.cards.oem.cta'),
      onCtaClick: () => onOpenInquiry('OEM Contract Manufacturing Inquiry'),
      image: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793259214/Kedip_Magnetic_Lashes_in_Bloom.png',
      imageAlt: 'OEM false eyelash manufacturing and curl precision',
      imageCaption: 'Client-specified curl curvatures, band engineering & volume density',
      icon: Layers,
    },
    {
      id: 'odm',
      number: '02',
      tag: 'ODM',
      title: t('home.cards.odm.title'),
      description: t('home.cards.odm.desc'),
      ctaText: t('home.cards.odm.cta'),
      onCtaClick: () => onOpenInquiry('ODM Turnkey Solutions Inquiry'),
      image: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793345475/Gemini_Generated_Image_u4w124u4w124u4w1.jpg',
      imageAlt: 'ODM turnkey eyelash innovations and trending designs',
      imageCaption: 'Ready-to-market silhouettes & trend-setting lash designs',
      icon: Sparkles,
    },
    {
      id: 'private-label',
      number: '03',
      tag: 'Private Label',
      title: t('home.cards.privateLabel.title'),
      description: t('home.cards.privateLabel.desc'),
      ctaText: t('home.cards.privateLabel.cta'),
      onCtaClick: () => onOpenInquiry('Private Label Packaging Inquiry'),
      image: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793345477/Set_Bulu_Mata_Magnetis_Premium.png',
      imageAlt: 'Custom private label eyelash packaging and bespoke branding',
      imageCaption: 'Custom packaging palettes, logo foil stamping & barcoding',
      icon: Tag,
    },
    {
      id: 'moq-production',
      number: '04',
      tag: 'Production',
      title: t('home.cards.moq.title'),
      description: t('home.cards.moq.desc'),
      ctaText: t('home.cards.moq.cta'),
      onCtaClick: () => onOpenInquiry('100 Units MOQ Production Inquiry'),
      image: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793345476/Gemini_Generated_Image_31l1x931l1x931l1.jpg',
      imageAlt: 'Flexible false eyelash production lines and low MOQ fulfillment',
      imageCaption: 'Low 100 MOQ · Scalable factory capacity · Scheduled timelines',
      icon: Boxes,
    },
    {
      id: 'quality-development',
      number: '05',
      tag: 'Quality',
      title: t('home.cards.quality.title'),
      description: t('home.cards.quality.desc'),
      ctaText: t('home.cards.quality.cta'),
      onCtaClick: () => onOpenInquiry('Free Product Sample Evaluation Request'),
      image: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793263351/WhatsApp_Image_2026-10-29_at_15.39.48_1.jpg',
      imageAlt: 'Skilled artisan eyelash craftsmanship and rigorous quality inspection',
      imageCaption: 'Handcrafted precision · Multi-stage QC · Free evaluation samples',
      icon: Award,
    },
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-20 overflow-x-clip">
      {/* =========================================================================
          SECTION A: HERO SECTION
          Headline: "Your Strategic Partner in Beauty Manufacturing"
          Supporting copy, 2 CTAs: "Explore Our Products" & "Contact Us"
          Visual: Professional 3-slide hero slider with Cloudinary imagery
         ========================================================================= */}
      <HeroCarousel
        onNavigate={onNavigate}
        onOpenInquiry={onOpenInquiry}
      />

      {/* =========================================================================
          PART 1 — SENTRA DIGIMARKET
          Main Headline: "Your Strategic Partner in Beauty Manufacturing"
          Introductory copy + 4 Highlighted Business Capabilities cards
         ========================================================================= */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 max-w-4xl">
          <div className="inline-flex items-center gap-2">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-stone-700 bg-stone-100 border border-stone-200/90 px-3 py-1 rounded-md">
              {t('home.part1.kicker')}
            </span>
          </div>

          <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-stone-900 tracking-tight text-balance">
            {t('home.part1.headline')}
          </h2>

          <div className="pt-2 space-y-3.5 text-xs sm:text-base text-stone-600 leading-relaxed font-normal">
            <p>{t('home.part1.p1')}</p>
            <p>{t('home.part1.p2')}</p>
            <p>{t('home.part1.p3')}</p>
            <p>{t('home.part1.p4')}</p>
            <p className="font-medium text-stone-800">{t('home.part1.p5')}</p>
          </div>
        </div>

        {/* Highlighted Business Capabilities (4 Cards in balanced grid) */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {part1Capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <div
                key={idx}
                className="group bg-white border border-stone-200/90 rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow-xs hover:shadow-md hover:border-stone-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-stone-100 border border-stone-200/80 flex items-center justify-center text-stone-900 mb-4 group-hover:bg-stone-900 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-sans text-base sm:text-lg font-bold text-stone-900 tracking-tight mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                    {cap.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          PART 2 — BEAUTY PRODUCT DEVELOPMENT & PRIVATE LABEL
          Location: Semarang, Indonesia
          Narrative + Bold Closing + 4 Highlighted Value Points
         ========================================================================= */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-100/70 border border-stone-200/90 rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xs">
          <div className="space-y-4 max-w-4xl">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-stone-500" />
              <span className="text-xs uppercase tracking-widest text-stone-500 font-semibold">
                {t('home.part2.kicker')}
              </span>
            </div>

            <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900 tracking-tight text-balance">
              {t('home.part2.headline')}
            </h2>

            <div className="space-y-3.5 text-xs sm:text-base text-stone-600 leading-relaxed pt-2 font-normal">
              <p>{t('home.part2.p1')}</p>
              <p>{t('home.part2.p2')}</p>
              <p>{t('home.part2.p3')}</p>
              <p>{t('home.part2.p4')}</p>
            </div>

            {/* Prominent Bold Closing Statement */}
            <div className="mt-6 p-4 sm:p-5 bg-white border-l-4 border-stone-900 rounded-r-xl shadow-xs">
              <p className="text-sm sm:text-base lg:text-lg font-bold text-stone-900 leading-snug">
                {t('home.part2.closing')}
              </p>
            </div>
          </div>

          {/* Highlighted Value Points (4 Cards) */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {part2Values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-stone-200/80 rounded-xl p-5 sm:p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-stone-100 flex items-center justify-center text-stone-800 mb-3.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-sans text-sm sm:text-base font-bold text-stone-900 mb-1.5">
                      {val.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                      {val.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          STACKING CARDS ON SCROLL INTERACTION
          Layered scrolling experience where 5 large content cards progressively
          overlap and stack on top of one another using pure CSS position: sticky:
          - Card 1: About Indonesian Eyelash
          - Card 2: OEM Manufacturing
          - Card 3: ODM Solutions
          - Card 4: Private Label
          - Card 5: Why Choose Indonesian Eyelash
         ========================================================================= */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Lead / Kicker */}
        <div className="mb-8 sm:mb-12 max-w-3xl space-y-2.5">
          <span className="text-xs uppercase tracking-widest text-stone-500 font-semibold block">
            Manufacturing &amp; Partnerships
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl text-stone-900 font-bold tracking-tight text-balance">
            Complete False Eyelash Production Capabilities
          </h2>
          <p className="text-xs sm:text-base text-stone-600 leading-relaxed font-normal">
            From handcrafted artisan production to turnkey ODM innovations and bespoke private label packaging, explore how our Indonesian facility supports your beauty brand at every scale.
          </p>
        </div>

        {/* Vertical Stacking Sequence (Consistent Editorial Panels) */}
        <div className="relative">
          {stackingCards.map((card, index) => {
            const Icon = card.icon;
            const isLast = index === stackingCards.length - 1;
            const mobileTop = `calc(5.25rem + ${index * 10}px)`;
            const tabletTop = `calc(6rem + ${index * 12}px)`;
            const desktopTop = `calc(7rem + ${index * 16}px)`;
            const zIndexValue = (index + 1) * 10;

            return (
              <div
                key={card.id}
                className={`editorial-stack-card bg-white border border-stone-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 shadow-[0_-4px_24px_rgba(0,0,0,0.05),0_12px_30px_rgba(0,0,0,0.08)] transition-all ${
                  isLast ? 'mb-16 sm:mb-20' : 'mb-24 sm:mb-32 lg:mb-44'
                }`}
                style={{
                  ['--mobile-top' as string]: mobileTop,
                  ['--tablet-top' as string]: tabletTop,
                  ['--desktop-top' as string]: desktopTop,
                  zIndex: zIndexValue,
                }}
              >
                {/* Unified Card Frame: Identical desktop dimensions & column proportions */}
                <div className="lg:h-[380px] xl:h-[390px] flex flex-col justify-between">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch h-full">
                    {/* Left Column: Icon + Kicker, Prominent Heading, Brief Description, and Desktop CTA */}
                    <div className="lg:col-span-6 flex flex-col justify-between py-1 space-y-4 lg:space-y-0">
                      <div className="space-y-3 sm:space-y-4">
                        {/* Decorative Icon & Tag */}
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-stone-100 border border-stone-200/80 flex items-center justify-center text-stone-800 shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="text-xs uppercase tracking-widest text-stone-500 font-bold">
                            {card.number} · {card.tag}
                          </span>
                        </div>

                        {/* Short, Prominent Heading */}
                        <h3 className="font-sans text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight text-balance">
                          {card.title}
                        </h3>

                        {/* Concise 1-3 Sentence Description */}
                        <p className="text-stone-600 text-xs sm:text-sm lg:text-[15px] leading-relaxed font-normal max-w-xl">
                          {card.description}
                        </p>
                      </div>

                      {/* Desktop CTA (Bottom-aligned in left column) */}
                      {card.ctaText && (
                        <div className="pt-2 sm:pt-4 hidden lg:block">
                          <button
                            type="button"
                            onClick={card.onCtaClick}
                            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-stone-900 hover:bg-stone-800 rounded-md transition-colors cursor-pointer shadow-xs active:bg-stone-950"
                          >
                            <span>{card.ctaText}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Right Column: One Relevant Image Filling Designated Area Neatly */}
                    <div className="lg:col-span-6 h-full min-h-[200px] sm:min-h-[240px] lg:min-h-0">
                      <div className="relative rounded-xl overflow-hidden border border-stone-200/80 bg-stone-100 shadow-xs h-full w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto">
                        <img
                          src={card.image}
                          alt={card.imageAlt}
                          className="w-full h-full object-cover object-center"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-white">
                          <span className="text-[11px] font-semibold tracking-wider uppercase block">
                            {card.title}
                          </span>
                          <p className="text-xs text-stone-200 font-light mt-0.5 truncate">
                            {card.imageCaption}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mobile CTA (Appears cleanly below image on mobile) */}
                  {card.ctaText && (
                    <div className="pt-4 lg:hidden block border-t border-stone-100 mt-4">
                      <button
                        type="button"
                        onClick={card.onCtaClick}
                        className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-stone-900 hover:bg-stone-800 rounded-md transition-colors cursor-pointer shadow-xs active:bg-stone-950"
                      >
                        <span>{card.ctaText}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          SECTION D: OUR PRODUCT CATEGORIES
          4 Categories: Full Strip Eyelashes, DIY Cluster Lashes, Magnetic Eyelashes, Magnetic Eyeliner
          Preserves HOW TO USE buttons on Cluster and Magnetic lashes!
         ========================================================================= */}
      <section id="categories-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={categoriesRevealRef} className="reveal-linear space-y-8 sm:space-y-12">
          {/* Section Header */}
          <div className="max-w-2xl space-y-2">
            <span className="text-xs uppercase tracking-widest text-stone-500 font-semibold">
              {t('categories.kicker')}
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl text-stone-900 font-bold tracking-tight text-balance">
              {t('categories.title')}
            </h2>
            <p className="text-xs sm:text-base text-stone-600 leading-relaxed font-normal">
              {t('categories.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {/* Category 1: Full Strip Eyelashes */}
            <div className="group bg-white border border-stone-200/90 rounded-xl overflow-hidden flex flex-col transition-all hover:shadow-md">
              <button
                type="button"
                onClick={() => onNavigate('products', 'regular')}
                aria-label={`View ${t('categories.regular.title')} collection`}
                className="relative aspect-[4/3] bg-stone-100 overflow-hidden block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-inset"
              >
                <img
                  src={CATEGORY_METADATA.regular.heroImage}
                  alt={t('categories.regular.title')}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>

              <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-stone-500 font-medium">
                    <Sparkles className="w-3.5 h-3.5 text-stone-700 shrink-0" />
                    <span>{t('categories.regular.feature')}</span>
                  </div>
                  <h3 className="font-sans text-lg sm:text-xl font-bold text-stone-900">
                    {t('categories.regular.title')}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                    {t('categories.regular.desc')}
                  </p>
                </div>
                <div className="pt-3 border-t border-stone-100">
                  <button
                    onClick={() => onNavigate('products', 'regular')}
                    className="min-h-[40px] inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-900 hover:text-stone-700 transition-colors cursor-pointer"
                  >
                    <span>{t('categories.regular.cta')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Category 2: DIY Cluster Lashes (With HOW TO USE button) */}
            <div className="group bg-white border border-stone-200/90 rounded-xl overflow-hidden flex flex-col transition-all hover:shadow-md">
              <button
                type="button"
                onClick={() => onNavigate('products', 'cluster')}
                aria-label={`View ${t('categories.cluster.title')} collection`}
                className="relative aspect-[4/3] bg-stone-100 overflow-hidden block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-inset"
              >
                <img
                  src={CATEGORY_METADATA.cluster.heroImage}
                  alt={t('categories.cluster.title')}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>

              {/* HOW TO USE Button directly below thumbnail */}
              <div className="px-5 sm:px-6 pt-4 pb-0">
                <button
                  type="button"
                  onClick={() => onNavigate('tutorial', 'cluster')}
                  className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-900 bg-stone-100 hover:bg-stone-900 hover:text-white border border-stone-200/90 rounded-md transition-all duration-200 cursor-pointer shadow-xs active:bg-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{t('tutorial.howToUse')}</span>
                </button>
              </div>

              <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-stone-500 font-medium">
                    <Layers className="w-3.5 h-3.5 text-stone-700 shrink-0" />
                    <span>{t('categories.cluster.feature')}</span>
                  </div>
                  <h3 className="font-sans text-lg sm:text-xl font-bold text-stone-900">
                    {t('categories.cluster.title')}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                    {t('categories.cluster.desc')}
                  </p>
                </div>
                <div className="pt-3 border-t border-stone-100">
                  <button
                    onClick={() => onNavigate('products', 'cluster')}
                    className="min-h-[40px] inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-900 hover:text-stone-700 transition-colors cursor-pointer"
                  >
                    <span>{t('categories.cluster.cta')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Category 3: Magnetic Eyelashes (With HOW TO USE button) */}
            <div className="group bg-white border border-stone-200/90 rounded-xl overflow-hidden flex flex-col transition-all hover:shadow-md">
              <button
                type="button"
                onClick={() => onNavigate('products', 'magnetic')}
                aria-label={`View ${t('categories.magnetic.title')} collection`}
                className="relative aspect-[4/3] bg-stone-100 overflow-hidden block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-inset"
              >
                <img
                  src={CATEGORY_METADATA.magnetic.heroImage}
                  alt={t('categories.magnetic.title')}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>

              {/* HOW TO USE Button directly below thumbnail */}
              <div className="px-5 sm:px-6 pt-4 pb-0">
                <button
                  type="button"
                  onClick={() => onNavigate('tutorial', 'magnetic')}
                  className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-900 bg-stone-100 hover:bg-stone-900 hover:text-white border border-stone-200/90 rounded-md transition-all duration-200 cursor-pointer shadow-xs active:bg-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{t('tutorial.howToUse')}</span>
                </button>
              </div>

              <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-stone-500 font-medium">
                    <Magnet className="w-3.5 h-3.5 text-stone-700 shrink-0" />
                    <span>{t('categories.magnetic.feature')}</span>
                  </div>
                  <h3 className="font-sans text-lg sm:text-xl font-bold text-stone-900">
                    {t('categories.magnetic.title')}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                    {t('categories.magnetic.desc')}
                  </p>
                </div>
                <div className="pt-3 border-t border-stone-100">
                  <button
                    onClick={() => onNavigate('products', 'magnetic')}
                    className="min-h-[40px] inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-900 hover:text-stone-700 transition-colors cursor-pointer"
                  >
                    <span>{t('categories.magnetic.cta')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Category 4: Magnetic Eyeliner (No HOW TO USE button) */}
            <div className="group bg-white border border-stone-200/90 rounded-xl overflow-hidden flex flex-col transition-all hover:shadow-md">
              <button
                type="button"
                onClick={() => onNavigate('products', 'eyeliner-magnetic')}
                aria-label={`View ${t('categories.eyeliner.title')} collection`}
                className="relative aspect-[4/3] bg-stone-100 overflow-hidden block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-inset"
              >
                <img
                  src={CATEGORY_METADATA['eyeliner-magnetic'].heroImage}
                  alt={t('categories.eyeliner.title')}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </button>

              <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-stone-500 font-medium">
                    <PenTool className="w-3.5 h-3.5 text-stone-700 shrink-0" />
                    <span>{t('categories.eyeliner.feature')}</span>
                  </div>
                  <h3 className="font-sans text-lg sm:text-xl font-bold text-stone-900">
                    {t('categories.eyeliner.title')}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal">
                    {t('categories.eyeliner.desc')}
                  </p>
                </div>
                <div className="pt-3 border-t border-stone-100">
                  <button
                    onClick={() => onNavigate('products', 'eyeliner-magnetic')}
                    className="min-h-[40px] inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-900 hover:text-stone-700 transition-colors cursor-pointer"
                  >
                    <span>{t('categories.eyeliner.cta')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* =========================================================================
          SECTION F: MINIMUM ORDER QUANTITY (MOQ) AND FREE SAMPLES
          Prominent B2B Commercial Policies:
          - Card 1: MOQ: 100 Lashes
          - Card 2: Free Product Samples Available (shipping paid by customer)
            + Button "Request Free Samples"
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={moqRevealRef} className="reveal-linear space-y-8 sm:space-y-12">
          {/* Section Header */}
          <div className="max-w-2xl space-y-2">
            <span className="text-xs uppercase tracking-widest text-stone-500 font-semibold">
              {t('commercial.kicker')}
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl text-stone-900 font-bold tracking-tight text-balance">
              {t('commercial.title')}
            </h2>
            <p className="text-xs sm:text-base text-stone-600 leading-relaxed font-normal">
              {t('commercial.subtitle')}
            </p>
          </div>

          {/* 2 Prominent Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Policy Card 1: MOQ 100 Lashes */}
            <div className="bg-white border border-stone-200/90 rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between shadow-xs">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-widest text-stone-500 font-semibold block">
                  {t('commercial.moq.badge')}
                </span>
                <div className="space-y-1">
                  <h3 className="font-sans text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
                    {t('commercial.moq.heading')}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {t('commercial.moq.desc')}
                </p>

                <div className="pt-2 border-t border-stone-100 space-y-2.5">
                  <div className="flex items-start gap-2.5 text-xs text-stone-700">
                    <CheckCircle2 className="w-4 h-4 text-stone-900 mt-0.5 shrink-0" />
                    <span>{t('commercial.moq.p1')}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-stone-700">
                    <CheckCircle2 className="w-4 h-4 text-stone-900 mt-0.5 shrink-0" />
                    <span>{t('commercial.moq.p2')}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-stone-700">
                    <CheckCircle2 className="w-4 h-4 text-stone-900 mt-0.5 shrink-0" />
                    <span>{t('commercial.moq.p3')}</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => onOpenInquiry('100 Units MOQ Production Inquiry')}
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-stone-900 hover:bg-stone-800 rounded-md transition-colors cursor-pointer shadow-xs active:bg-stone-950"
                >
                  <span>{t('hero.cta.contact')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Policy Card 2: Free Product Samples Available */}
            <div className="bg-white border border-stone-200/90 rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between shadow-xs">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-widest text-stone-500 font-semibold block">
                  {t('commercial.samples.badge')}
                </span>
                <div className="space-y-1">
                  <h3 className="font-sans text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
                    {t('commercial.samples.heading')}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {t('commercial.samples.desc')}
                </p>

                {/* Terms highlight */}
                <div className="p-3.5 bg-stone-50 border border-stone-200/80 rounded-lg flex items-start gap-2.5 text-xs text-stone-700">
                  <Gift className="w-4 h-4 text-stone-800 shrink-0 mt-0.5" />
                  <span className="font-medium leading-relaxed">
                    {t('commercial.samples.terms')}
                  </span>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Free Product Sample Evaluation Request')}
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-stone-900 hover:bg-stone-800 rounded-md transition-colors cursor-pointer shadow-xs active:bg-stone-950"
                >
                  <Gift className="w-4 h-4" />
                  <span>{t('commercial.samples.cta')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION: FREQUENTLY ASKED QUESTIONS (FAQ)
          Dropdown accordion with exactly 4 questions, Plus/Minus toggle, single-open state
         ========================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8 sm:space-y-10">
          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl text-stone-900 font-bold tracking-tight text-balance">
              {t('faq.title')}
            </h2>
            <p className="text-xs sm:text-base text-stone-600 leading-relaxed font-normal">
              {t('faq.subtitle')}
            </p>
          </div>

          {/* Accordion List */}
          <div className="border-t border-b border-stone-200 divide-y divide-stone-200">
            {faqItems.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="transition-colors">
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 rounded-sm"
                  >
                    <span className="font-sans text-sm sm:text-base font-semibold text-stone-900 group-hover:text-stone-700 transition-colors">
                      {item.q}
                    </span>
                    <span
                      className={`shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-colors ${
                        isOpen
                          ? 'bg-stone-900 text-white'
                          : 'bg-stone-100 text-stone-600 group-hover:bg-stone-200'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4 stroke-[2.5]" />
                      ) : (
                        <Plus className="w-4 h-4 stroke-[2.5]" />
                      )}
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-in-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 sm:pb-6 text-xs sm:text-sm text-stone-600 leading-relaxed max-w-3xl font-normal">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION G: CONTACT AND INQUIRY SECTION
          Heading: "Let's Build Your Beauty Brand Together"
          Contact points (Semarang, WhatsApp, Email) + Primary CTA
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={contactRevealRef}
          className="reveal-linear bg-stone-900 text-white rounded-2xl p-6 sm:p-10 lg:p-12 space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Heading & Description */}
            <div className="lg:col-span-7 space-y-3">
              <span className="text-xs uppercase tracking-widest text-stone-400 font-semibold">
                {t('home.contact.kicker')}
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl text-white font-bold tracking-tight text-balance">
                {t('home.contact.title')}
              </h2>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-normal max-w-xl">
                {t('home.contact.desc')}
              </p>
            </div>

            {/* Right: Actions */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
              <button
                type="button"
                onClick={() => onOpenInquiry()}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider bg-white text-stone-900 hover:bg-stone-100 rounded-md transition-colors cursor-pointer shadow-xs active:bg-stone-200"
              >
                <span>{t('home.contact.cta')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white border border-stone-700 hover:bg-stone-800 rounded-md transition-colors cursor-pointer text-center"
              >
                <WhatsAppIcon className="w-[19px] h-[19px]" />
                <span>{t('home.contact.whatsapp')}</span>
              </a>
            </div>
          </div>

          {/* Contact Details Grid */}
          <div className="pt-6 border-t border-stone-800 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-stone-300">
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-stone-400 shrink-0" />
              <div>
                <span className="text-[11px] uppercase tracking-wider text-stone-400 block font-medium">
                  {t('contact.location.title')}
                </span>
                <span className="text-stone-200 font-semibold text-xs sm:text-sm">
                  {COMPANY_INFO.location}
                </span>
              </div>
            </div>

            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-white transition-colors group"
            >
              <Phone className="w-4 h-4 text-stone-400 group-hover:text-emerald-400 shrink-0" />
              <div>
                <span className="text-[11px] uppercase tracking-wider text-stone-400 block font-medium">
                  {t('contact.whatsapp.title')}
                </span>
                <span className="font-mono text-stone-200 font-semibold text-xs sm:text-sm">
                  {COMPANY_INFO.phone}
                </span>
              </div>
            </a>

            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-center gap-3 hover:text-white transition-colors group"
            >
              <Mail className="w-4 h-4 text-stone-400 group-hover:text-stone-200 shrink-0" />
              <div className="min-w-0">
                <span className="text-[11px] uppercase tracking-wider text-stone-400 block font-medium">
                  {t('contact.email.title')}
                </span>
                <span className="font-mono text-stone-200 font-semibold text-xs sm:text-sm truncate block">
                  {COMPANY_INFO.email}
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
