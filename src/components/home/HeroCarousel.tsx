import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { NavLink } from '../common/NavLink';
import { optimizedImage } from '../../utils/image';

interface HeroCarouselProps {
  onNavigate: (page: string, categoryOrProductId?: string) => void;
  onOpenInquiry?: (productName?: string) => void;
  onScrollToCategories?: () => void;
}

interface CarouselSlideImage {
  id: number;
  imageSrc: string;
  altText: string;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  onNavigate,
}) => {
  const { t, language } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Exact 3 existing carousel images in original order with bilingual alt texts
  const slides: CarouselSlideImage[] = [
    {
      id: 0,
      imageSrc: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793263351/WhatsApp_Image_2026-10-29_at_15.39.47.jpg',
      altText:
        language === 'ID'
          ? 'Pabrik produsen bulu mata palsu Indonesia buatan tangan oleh Sentra Digimarket Semarang'
          : 'Indonesian eyelash manufacturer handcrafted synthetic false eyelashes craftsmanship by Sentra Digimarket',
    },
    {
      id: 1,
      imageSrc: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793263351/WhatsApp_Image_2026-10-29_at_15.39.48.jpg',
      altText:
        language === 'ID'
          ? 'Lini produksi maklon OEM dan ODM bulu mata palsu oleh Sentra Digimarket, Semarang, Jawa Tengah'
          : 'OEM and ODM false eyelash production line with custom lash styles by Sentra Digimarket, Semarang Indonesia',
    },
    {
      id: 2,
      imageSrc: 'https://res.cloudinary.com/apexk0bo/image/upload/v1793263351/WhatsApp_Image_2026-10-29_at_15.39.48_1.jpg',
      altText:
        language === 'ID'
          ? 'Pemeriksaan kontrol kualitas bulu mata palsu dan pengemasan private label untuk brand kosmetik global'
          : 'Artisan eyelash quality control inspection and private label false eyelash packaging for global brands',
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
      aria-label="SENTRA DIGIMARKET Hero Presentation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 12-column grid layout with clean mobile spacing */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center min-h-0 lg:min-h-[440px]">
          {/* Left Column: Fixed, stationary brand content that remains identical across all slides */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-4 sm:space-y-6">
            {/* Main Headline */}
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl text-stone-900 tracking-tight font-semibold sm:font-bold leading-[1.15] text-balance">
              {t('hero.title')}
            </h1>

            {/* Description */}
            <p className="text-stone-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl font-normal">
              {t('hero.subtitle')}
            </p>

            {/* Fixed CTA Buttons */}
            <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <NavLink
                page="products" onNavigate={onNavigate}
                className="min-h-[44px] inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-white bg-stone-900 hover:bg-stone-800 rounded-md transition-colors cursor-pointer shadow-xs active:bg-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 text-center"
              >
                <span>{t('hero.cta.explore')}</span>
              </NavLink>

              <NavLink
                page="contact" onNavigate={onNavigate}
                className="min-h-[44px] inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-stone-800 bg-white hover:bg-stone-50 border border-stone-200 rounded-md transition-colors cursor-pointer active:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 text-center"
              >
                <span>{t('hero.cta.contact')}</span>
              </NavLink>
            </div>
          </div>

          {/* Right Column: Hero Visual Carousel with Smooth Crossfade */}
          <div className="lg:col-span-6 flex flex-col space-y-3">
            <div className="relative aspect-[16/10] sm:aspect-[16/10] rounded-xl overflow-hidden bg-stone-200 border border-stone-200/80 shadow-md">
              {slides.map((slide, index) => {
                const isActive = index === currentSlide;
                return (
                  <div
                    key={slide.id}
                    className={`hero-carousel-slide absolute inset-0 w-full h-full transition-opacity duration-500 ease-in-out ${
                      isActive ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <img
                      src={optimizedImage(slide.imageSrc, 1000)}
                      srcSet={`${optimizedImage(slide.imageSrc, 500)} 500w, ${optimizedImage(slide.imageSrc, 1000)} 1000w`}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      alt={slide.altText}
                      className="w-full h-full object-cover object-center"
                      loading={index === 0 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : 'auto'}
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
                aria-label="Hero Slides"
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
                  type="button"
                  onClick={prevSlide}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 active:bg-stone-300/60 rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-stone-800"
                  aria-label={t('hero.carousel.prev')}
                >
                  <ChevronLeft className="w-4 h-4 stroke-[2]" />
                </button>
                <button
                  type="button"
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
