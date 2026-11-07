'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useState } from 'react';
import type { CSSProperties } from 'react';

import { loopDistance } from '@/shared/lib/carousel';

import { GalleryArrowButton } from './GalleryArrowButton';
import { GALLERY_SLIDES } from './content';

/** Card look by distance from the centre; values between tiers are interpolated. */
const TIERS = [
  { x: 0, scale: 1, opacity: 1, blur: 0 },
  { x: 108, scale: 0.88, opacity: 0.5, blur: 6 },
  { x: 200, scale: 0.76, opacity: 0, blur: 10 },
] as const;
const MAX_TIER = TIERS.length - 1;

/** A hovered neighbour sharpens, brightens and leans this share of the way towards the centre. */
const HOVER = { pull: 0.08, opacity: 0.85 } as const;

/** The centre card's width; the step between cards is measured from it. */
const CARD_SIZE = 'aspect-[4/3] w-[80%] sm:w-[62%] lg:w-[52%]';

function lerp(from: number, to: number, progress: number) {
  return from + (to - from) * progress;
}

function cardStyle(distance: number, hovered: boolean): CSSProperties {
  const abs = Math.min(Math.abs(distance), MAX_TIER);
  const lower = TIERS[Math.floor(abs)]!;
  const upper = TIERS[Math.min(Math.floor(abs) + 1, MAX_TIER)]!;
  const progress = abs - Math.floor(abs);
  const x = Math.sign(distance) * lerp(lower.x, upper.x, progress) * (hovered ? 1 - HOVER.pull : 1);

  return {
    transform: `translateX(calc(-50% + ${x}%)) scale(${lerp(lower.scale, upper.scale, progress)})`,
    opacity: hovered ? HOVER.opacity : lerp(lower.opacity, upper.opacity, progress),
    zIndex: Math.round(30 - abs * 10),
    '--card-blur': `${hovered ? 0 : lerp(lower.blur, upper.blur, progress)}px`,
  } as CSSProperties;
}

export function GalleryCoverflow() {
  const t = useTranslations('home.gallery');
  const tCarousel = useTranslations('common.carousel');
  const [active, setActive] = useState(0);
  const move = (direction: 1 | -1) =>
    setActive((current) => (current + direction + GALLERY_SLIDES.length) % GALLERY_SLIDES.length);
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <>
      <div className="relative">
        {GALLERY_SLIDES.map((slide, index) => {
          const distance = loopDistance(index, active, GALLERY_SLIDES.length);
          const isHovered = hovered === index && Math.abs(distance) === 1;

          return (
            <div
              aria-hidden={index !== active}
              aria-label={tCarousel('slide', { index: index + 1, total: GALLERY_SLIDES.length })}
              aria-roledescription="slide"
              className={`absolute top-0 left-1/2 overflow-hidden rounded-[32px] shadow-xl shadow-brand-navy/10 ease-[cubic-bezier(0.25,1,0.5,1)] transition-[transform,opacity,filter] duration-[600ms] motion-reduce:transition-none sm:[filter:blur(var(--card-blur))] ${CARD_SIZE}`}
              key={slide.id}
              onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(index)}
              onPointerLeave={() => setHovered((current) => (current === index ? null : current))}
              role="group"
              style={cardStyle(distance, isHovered)}
            >
              <Image
                alt={t(`slides.${slide.id}`)}
                className="pointer-events-none object-cover"
                fill
                priority={index === 0}
                sizes="(min-width: 1024px) 680px, (min-width: 640px) 62vw, 80vw"
                src={slide.src}
              />
            </div>
          );
        })}

        {/* Sizes the stage to the centre card and anchors the arrows on its edges. */}
        <div className={`pointer-events-none relative z-40 mx-auto ${CARD_SIZE}`}>
          <GalleryArrowButton direction="prev" label={tCarousel('prev')} onClick={() => move(-1)} />
          <GalleryArrowButton direction="next" label={tCarousel('next')} onClick={() => move(1)} />
        </div>
      </div>

      <div
        aria-label={tCarousel('switcher')}
        className="mt-8 flex justify-center gap-3"
        role="tablist"
      >
        {GALLERY_SLIDES.map((slide, index) => (
          <button
            aria-label={tCarousel('goTo', { index: index + 1 })}
            aria-selected={index === active}
            className={`h-3 rounded-full border-2 border-brand-navy transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2 ${
              index === active ? 'w-8 bg-brand-navy' : 'w-3 hover:bg-brand-navy/20'
            }`}
            key={slide.id}
            onClick={() => setActive(index)}
            role="tab"
            type="button"
          />
        ))}
      </div>
    </>
  );
}
