import React, { useState, useEffect, useCallback, useRef } from 'react';
import { optimizedImage } from '../utils/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_IMAGES, GalleryImage } from '../data/results';

interface ResultsPageProps {
  onOpenInquiry?: (productName?: string) => void;
  onNavigate?: (page: string) => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = () => {
  const [activePreviewIndex, setActivePreviewIndex] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const totalImages = GALLERY_IMAGES.length;
  const activeImage: GalleryImage | null =
    activePreviewIndex !== null ? GALLERY_IMAGES[activePreviewIndex] : null;

  // Next image
  const handleNext = useCallback(() => {
    setActivePreviewIndex((prev) => (prev !== null ? (prev + 1) % totalImages : 0));
  }, [totalImages]);

  // Previous image
  const handlePrev = useCallback(() => {
    setActivePreviewIndex((prev) =>
      prev !== null ? (prev - 1 + totalImages) % totalImages : totalImages - 1
    );
  }, [totalImages]);

  // Close preview
  const handleClose = useCallback(() => {
    setActivePreviewIndex(null);
  }, []);

  // Desktop keyboard navigation (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (activePreviewIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePreviewIndex, handleClose, handleNext, handlePrev]);

  // Lock background scroll when preview is active
  useEffect(() => {
    if (activePreviewIndex !== null) {
      const originalStyle = window.getComputedStyle(document.body).overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalStyle;
      };
    }
  }, [activePreviewIndex]);

  // Mobile swipe support for touching previous / next
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchEndX - touchStartXRef.current;

    // Minimum swipe threshold of 45px
    if (Math.abs(diffX) > 45) {
      if (diffX < 0) {
        handleNext(); // Swiped left -> next
      } else {
        handlePrev(); // Swiped right -> prev
      }
    }
    touchStartXRef.current = null;
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 overflow-x-hidden">
      {/* Semantic H1 for SEO Heading Hierarchy */}
      <h1 className="sr-only">
        Eyelash Look Results &amp; Manufacturing Gallery | SENTRA DIGIMARKET
      </h1>
      {/* 
        Results Image Gallery:
        - 2 columns on mobile
        - 3 columns on tablet and desktop
        - Clean, compact spacing (gap-3 sm:gap-4)
        - Strict 4:5 aspect ratio on all thumbnail frames with object-cover
        - Preserves uncropped original aspect ratio in lightbox modal
      */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        {GALLERY_IMAGES.map((item, index) => (
          <div
            key={item.id}
            className="w-full"
          >
            <button
              onClick={() => setActivePreviewIndex(index)}
              className="group block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 rounded-md sm:rounded-lg overflow-hidden bg-stone-100"
              aria-label={`View image ${index + 1}`}
            >
              <div
                className="relative w-full aspect-[4/5] overflow-hidden rounded-md sm:rounded-lg"
              >
                <img
                  src={optimizedImage(item.imageUrl, 800)}
                  alt={item.alt}
                  className="w-full h-full object-cover object-center transition-transform duration-200 ease-linear group-hover:scale-[1.03]"
                  loading={index < 4 ? 'eager' : 'lazy'}
                />
                {/* Subtle hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200 ease-linear" />
              </div>
            </button>
          </div>
        ))}
      </div>

      {/* 
        Centered Full-Screen Image Preview Overlay
        - Dark semi-transparent background
        - Preserves natural aspect ratio with object-contain
        - Close button, backdrop click, Escape key
        - Prev / Next controls with keyboard arrows and mobile swipe
      */}
      {activeImage && activePreviewIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image Preview"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-xs transition-opacity duration-200 ease-linear"
          onClick={handleClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Elegant Close Button in Top-Right Corner */}
          <button
            onClick={handleClose}
            className="absolute top-3 right-3 sm:top-5 sm:right-5 z-20 min-h-[44px] min-w-[44px] flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 active:bg-white/20 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Close preview"
          >
            <X className="w-6 h-6 stroke-[2]" />
          </button>

          {/* Previous Navigation Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-20 min-h-[44px] min-w-[44px] flex items-center justify-center text-white/90 bg-black/40 hover:bg-black/70 hover:text-white active:bg-black/90 border border-white/20 rounded-full transition-colors cursor-pointer shadow-lg backdrop-blur-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2]" />
          </button>

          {/* Next Navigation Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-20 min-h-[44px] min-w-[44px] flex items-center justify-center text-white/90 bg-black/40 hover:bg-black/70 hover:text-white active:bg-black/90 border border-white/20 rounded-full transition-colors cursor-pointer shadow-lg backdrop-blur-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5 stroke-[2]" />
          </button>

          {/* Central Image Container: Preserves aspect ratio with object-contain */}
          <div
            className="relative max-h-[90vh] max-w-[90vw] flex items-center justify-center select-none"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={optimizedImage(activeImage.imageUrl, 1600)}
              alt={activeImage.alt}
              className="max-h-[90vh] max-w-[90vw] w-auto h-auto object-contain rounded-sm sm:rounded-md shadow-2xl transition-opacity duration-150 ease-linear"
            />
          </div>
        </div>
      )}
    </div>
  );
};
