'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';

import { useCarouselDrag } from './useCarouselDrag';
import { loopDistance } from '@/shared/lib/carousel';

import { AboutArrowButton } from './AboutArrowButton';
import { ABOUT_SLIDES } from './content';

export function AboutSlider() {
  const t = useTranslations('home.about');
  const tCarousel = useTranslations('common.carousel');
  const { active, move, isDragging, dragProgress, unitRef, handlers } = useCarouselDrag({
    count: ABOUT_SLIDES.length,
  });

  return (
    <div
      aria-label={t('sliderLabel')}
      aria-roledescription="carousel"
      className="flex items-center gap-2 sm:gap-3"
      role="region"
    >
      <AboutArrowButton direction="prev" label={tCarousel('prev')} onClick={() => move(-1)} />
      <div
        className={`relative min-w-0 flex-1 touch-pan-y lg:min-h-[360px] lg:self-stretch select-none overflow-hidden rounded-[32px] shadow-[0_24px_48px_-16px_rgb(0_69_116/0.45)] ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        ref={unitRef}
        {...handlers}
      >
        <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:h-full">
          {ABOUT_SLIDES.map((slide, index) => {
            const distance = loopDistance(index, active, ABOUT_SLIDES.length);
            // Off-screen slides jump to the other side instantly, so the loop never rewinds.
            const animate = !isDragging && Math.abs(distance) <= 1;

            return (
              <div
                aria-hidden={index !== active}
                aria-label={tCarousel('slide', { index: index + 1, total: ABOUT_SLIDES.length })}
                aria-roledescription="slide"
                className={`absolute inset-0 ease-[cubic-bezier(0.25,1,0.5,1)] motion-reduce:transition-none ${
                  animate ? 'transition-transform duration-[600ms]' : ''
                }`}
                key={slide.id}
                role="group"
                style={{ transform: `translateX(${(distance + dragProgress) * 100}%)` }}
              >
                <Image
                  alt={t(`slides.${slide.id}`)}
                  className="pointer-events-none object-cover"
                  fill
                  priority={index === 0}
                  sizes="(min-width: 1024px) 640px, 100vw"
                  src={slide.src}
                />
              </div>
            );
          })}
        </div>
      </div>
      <AboutArrowButton direction="next" label={tCarousel('next')} onClick={() => move(1)} />
    </div>
  );
}
