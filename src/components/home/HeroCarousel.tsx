import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_IMAGE } from '../../data/products';
import { useLanguage } from '../../i18n/LanguageContext';

interface HeroCarouselProps {
  onNavigate: (page: string, categoryOrProductId?: string) => void;
  onOpenInquiry: (productName?: string) => void;
  onScrollToCategories?: () => void;
}

interface SlideData {
  id: number;
  kickerKey: string;
  titleKey: string;
  subtitleKey: string;
  ctaPrimaryKey: string;
  ctaSecondaryKey: string;
  imageSrc: string;
  captionTitleKey?: string;
  captionDescKey?: string;
  badge1Key: string;
  badge2Key: string;
  badge3Key: string;
  onPrimaryClick: () => void;
  onSecondaryClick: () => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  onNavigate,
  onOpenInquiry,
  onScrollToCategories,
}) => {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Centralized slide configurations
  const slides: SlideData[] = [
    {
      id: 0,
      kickerKey: 'hero.slide1.kicker',
      titleKey: 'hero.slide1.title',
      subtitleKey: 'hero.slide1.subtitle',
      ctaPrimaryKey: 'hero.slide1.ctaPrimary',
      ctaSecondaryKey: 'hero.slide1.ctaSecondary',
      imageSrc: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793263351/WhatsApp_Image_2026-10-29_at_15.39.47.jpg',
      captionTitleKey: 'hero.slide1.captionTitle',
      badge1Key: 'hero.slide1.badge1',
      badge2Key: 'hero.slide1.badge2',
      badge3Key: 'hero.slide1.badge3',
      onPrimaryClick: () => onNavigate('products'),
      onSecondaryClick: () => onNavigate('contact'),
    },
    {
      id: 1,
      kickerKey: 'hero.slide2.kicker',
      titleKey: 'hero.slide2.title',
      subtitleKey: 'hero.slide2.subtitle',
      ctaPrimaryKey: 'hero.slide2.ctaPrimary',
      ctaSecondaryKey: 'hero.slide2.ctaSecondary',
      imageSrc: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793263351/WhatsApp_Image_2026-10-29_at_15.39.48.jpg',
      captionTitleKey: 'hero.slide2.captionTitle',
      badge1Key: 'hero.slide2.badge1',
      badge2Key: 'hero.slide2.badge2',
      badge3Key: 'hero.slide2.badge3',
      onPrimaryClick: () => onNavigate('products'),
      onSecondaryClick: () => {
        if (onScrollToCategories) {
          onScrollToCategories();
        } else {
          onNavigate('products');
        }
      },
    },
    {
      id: 2,
      kickerKey: 'hero.slide3.kicker',
      titleKey: 'hero.slide3.title',
      subtitleKey: 'hero.slide3.subtitle',
      ctaPrimaryKey: 'hero.slide3.ctaPrimary',
      ctaSecondaryKey: 'hero.slide3.ctaSecondary',
      imageSrc: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793263351/WhatsApp_Image_2026-10-29_at_15.39.48_1.jpg',
      captionTitleKey: 'hero.slide3.captionTitle',
      badge1Key: 'hero.slide3.badge1',
      badge2Key: 'hero.slide3.badge2',
      badge3Key: 'hero.slide3.badge3',
      onPrimaryClick: () => onNavigate('contact'),
      onSecondaryClick: () => onOpenInquiry(),
    },
  ];

  const totalSlides = slides.length;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // 5-second automatic progression with cleanup and hover-pause
  useEffect(() => {
    // If reduced motion is requested, do not autoplay
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    if (isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isPaused, nextSlide, currentSlide]);

  return (
    <section
      className="relative pt-4 sm:pt-10 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Indonesianeyelash Manufacturing Carousel"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 12-column grid layout with clean mobile spacing */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center min-h-0 lg:min-h-[440px]">
          {/* Left Column: Synchronized text content with linear transition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {slides.map((slide, index) => {
              const isActive = index === currentSlide;
              return (
                <div
                  key={slide.id}
                  className={`hero-carousel-slide space-y-4 sm:space-y-6 ${
                    isActive
                      ? 'opacity-100 translate-y-0 relative z-10'
                      : 'opacity-0 -translate-y-2 pointer-events-none absolute inset-0 hidden'
                  }`}
                  aria-hidden={!isActive}
                >
                  {/* Slide Title */}
                  <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl text-stone-900 tracking-tight font-semibold sm:font-bold leading-[1.15] text-balance">
                    {t(slide.titleKey)}
                  </h1>

                  {/* Slide Subtitle */}
                  <p className="text-stone-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl font-normal">
                    {t(slide.subtitleKey)}
                  </p>

                  {/* CTAs with >= 44px tap targets */}
                  <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      onClick={slide.onPrimaryClick}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-white bg-stone-900 hover:bg-stone-800 rounded-md transition-colors cursor-pointer shadow-xs active:bg-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
                    >
                      <span>{t(slide.ctaPrimaryKey)}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={slide.onSecondaryClick}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-stone-800 bg-white hover:bg-stone-50 border border-stone-200 rounded-md transition-colors cursor-pointer active:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
                    >
                      <span>{t(slide.ctaSecondaryKey)}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Hero Visual Studio Shot Carousel with Linear Crossfade */}
          <div className="lg:col-span-6 flex flex-col space-y-3">
            <div className="relative aspect-[16/10] sm:aspect-[16/10] rounded-xl overflow-hidden bg-stone-200 border border-stone-200/80 shadow-md">
              {slides.map((slide, index) => {
                const isActive = index === currentSlide;
                return (
                  <div
                    key={slide.id}
                    className={`hero-carousel-slide absolute inset-0 w-full h-full ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <img
                      src={slide.imageSrc}
                      alt={t(slide.titleKey)}
                      className="w-full h-full object-cover object-center"
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                );
              })}
            </div>

            {/* Carousel Navigation Strip: 3 Pagination Indicators & Prev/Next Controls */}
            <div className="flex items-center justify-between pt-1 px-1 text-stone-600">
              {/* Pagination Indicators (1, 2, 3) */}
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Slides"
              >
                {slides.map((_, idx) => {
                  const isActive = idx === currentSlide;
                  return (
                    <button
                      key={idx}
                      onClick={() => goToSlide(idx)}
                      role="tab"
                      aria-selected={isActive}
                      aria-label={t('hero.carousel.slideIndicator', { number: idx + 1 })}
                      className="min-h-[44px] min-w-[32px] flex items-center justify-center p-1 group cursor-pointer focus-visible:outline-none"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all duration-300 ${
                          isActive
                            ? 'w-8 bg-stone-900'
                            : 'w-2 bg-stone-300 group-hover:bg-stone-500'
                        }`}
                      />
                    </button>
                  );
                })}
                <span className="text-[11px] font-mono text-stone-400 ml-1">
                  0{currentSlide + 1} / 0{totalSlides}
                </span>
              </div>

              {/* Prev / Next Arrow Controls with >= 44x44px touch targets */}
              <div className="flex items-center gap-1">
                <button
                  onClick={prevSlide}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 active:bg-stone-300/60 rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-stone-800"
                  aria-label={t('hero.carousel.prev')}
                >
                  <ChevronLeft className="w-4 h-4 stroke-[2]" />
                </button>
                <button
                  onClick={nextSlide}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 active:bg-stone-300/60 rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-stone-800"
                  aria-label={t('hero.carousel.next')}
                >
                  <ChevronRight className="w-4 h-4 stroke-[2]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
