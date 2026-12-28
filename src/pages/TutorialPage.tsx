import React, { useRef, useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

export interface TutorialPageProps {
  category: 'cluster' | 'magnetic';
  onNavigateHome?: () => void;
  onBackToCategory?: (category: 'cluster' | 'magnetic') => void;
}

const TUTORIAL_VIDEOS = {
  cluster: 'https://res.cloudinary.com/apexk0bo/video/upload/v1793261224/1029_1.mp4',
  magnetic: 'https://res.cloudinary.com/apexk0bo/video/upload/v1793261225/1029_1_1.mp4',
} as const;

export const TutorialPage: React.FC<TutorialPageProps> = ({
  category,
  onNavigateHome,
  onBackToCategory,
}) => {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);
  const revealRef = useScrollReveal<HTMLDivElement>();

  const handleBack = () => {
    if (onNavigateHome) {
      onNavigateHome();
    } else if (onBackToCategory) {
      onBackToCategory(category);
    }
  };

  const videoUrl = TUTORIAL_VIDEOS[category];
  const isCluster = category === 'cluster';

  // Ensure autoplay attempt on mount
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      setVideoError(false);
      video.muted = true;
      video.playsInline = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // In case of autoplay policy restriction or loading issue
          // Video element remains muted and ready
        });
      }
    }
  }, [category, videoUrl]);

  const stepNumbers = ['01', '02', '03', '04', '05', '06'];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 sm:space-y-10 overflow-x-hidden">
      {/* 1. Header with small back arrow button and titles */}
      <div ref={revealRef} className="reveal-linear space-y-4">
        <div className="flex items-center">
          <button
            onClick={handleBack}
            aria-label={t('tutorial.backToCategory')}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center -ml-2 p-2 text-stone-600 hover:text-stone-900 rounded-md transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-1">
          <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900">
            {isCluster ? t('tutorial.cluster.heading') : t('tutorial.magnetic.heading')}
          </h1>
          <p className="font-sans text-lg sm:text-xl font-medium text-stone-600">
            {isCluster
              ? t('tutorial.cluster.subtitle')
              : t('tutorial.magnetic.subtitle')}
          </p>
        </div>
      </div>

      {/* 2. Responsive video player with continuous looping, muted autoplay, no controls, and seamless edge alignment */}
      <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden border border-stone-200/80 shadow-xs">
        {videoError ? (
          <div className="absolute inset-0 flex items-center justify-center p-6 text-center bg-stone-100 text-stone-600">
            <p className="text-sm font-medium">{t('tutorial.videoFallback')}</p>
          </div>
        ) : (
          <video
            ref={videoRef}
            src={videoUrl}
            autoPlay
            muted
            loop
            playsInline
            controls={false}
            preload="auto"
            onEnded={(e) => {
              e.currentTarget.currentTime = 0;
              void e.currentTarget.play();
            }}
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover block scale-[1.015] origin-center"
          />
        )}
      </div>

      {/* 3. STEP-BY-STEP GUIDE Section */}
      <section className="space-y-6 pt-2">
        <div className="border-b border-stone-200 pb-3">
          <h2 className="font-sans text-xs uppercase tracking-widest text-stone-500 font-semibold">
            {t('tutorial.guideTitle')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {stepNumbers.map((numStr, index) => {
            const stepIndex = index + 1;
            const prefix = isCluster ? 'tutorial.cluster' : 'tutorial.magnetic';
            const titleKey = `${prefix}.step${stepIndex}.title`;
            const descKey = `${prefix}.step${stepIndex}.desc`;

            return (
              <div
                key={numStr}
                className="bg-white border border-stone-200/80 rounded-lg p-5 sm:p-6 space-y-2 flex flex-col justify-start transition-shadow hover:shadow-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-stone-500 bg-stone-100 px-2 py-0.5 rounded">
                    {numStr}
                  </span>
                  <h3 className="font-sans text-base sm:text-lg font-semibold text-stone-900">
                    {t(titleKey)}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-normal pt-1">
                  {t(descKey)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Bottom Back to Products Button */}
      <div className="pt-6 sm:pt-8 border-t border-stone-200 flex justify-center sm:justify-start">
        <button
          onClick={handleBack}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider bg-stone-900 text-white hover:bg-stone-800 rounded-md transition-colors cursor-pointer active:bg-stone-950"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('tutorial.backToProducts')}</span>
        </button>
      </div>
    </div>
  );
};
