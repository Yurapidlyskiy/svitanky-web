import Image from 'next/image';
import type { CSSProperties } from 'react';

import { HERO_PHOTO_SIZES } from '@/shared/config/heroPhotos';

import { HERO_TILE, HERO_TILES } from './content';

/**
 * The decorative photo frame, in `--u` units: centred horizontally and hung from the top
 * of the hero, so the top photos are whole and evenly spaced from the menu, and only the
 * bottom and the sides get cropped. Hidden while the hero shows the photo strips instead.
 *
 * Every tile is in the first screen, so they load eagerly — but without a preload: the
 * tiles share 7 files (same src, same sizes → same URL), and a preload link per tile
 * would compete with the font and the CSS. Quality stays at the default 75: next.config
 * allows no other value.
 */
export function HeroCollage() {
  return (
    <div aria-hidden="true" className="absolute inset-0 hero-bands:hidden">
      <div className="absolute top-[calc(80*var(--u))] left-1/2 w-[calc(1440*var(--u))] -translate-x-1/2">
        {HERO_TILES.map((tile) => (
          <Image
            alt=""
            // Sized by class: preflight's `height: auto` would let a portrait photo grow.
            className="hero-tile absolute top-[calc(var(--y)*var(--u))] left-[calc(var(--x)*var(--u))] h-[calc(180*var(--u))] w-[calc(240*var(--u))] rounded-[14px] bg-pill-ring object-cover"
            height={HERO_TILE.height}
            key={tile.id}
            loading="eager"
            sizes={HERO_PHOTO_SIZES}
            src={tile.src}
            style={
              { '--x': tile.left, '--y': tile.top, objectPosition: tile.position } as CSSProperties
            }
            width={HERO_TILE.width}
          />
        ))}
      </div>
    </div>
  );
}
