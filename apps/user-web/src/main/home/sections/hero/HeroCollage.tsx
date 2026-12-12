import Image from 'next/image';
import type { CSSProperties } from 'react';

import { HERO_PHOTO_SIZES, HERO_TILE, HERO_TILES } from './content';

/**
 * The decorative photo frame, from 900px: a 1440×760 stage scaled by `--s`, centred and
 * cropped at the sides; it starts 40·s px below the header and runs 40·s px past the
 * hero's bottom edge, which clips it. Tile coordinates are stage px, multiplied in CSS.
 *
 * Every tile is in the first screen, so they load eagerly — but without a preload: the
 * 18 tiles share 7 files (same src, same sizes → same URL), the heading is the LCP
 * element, and 7 preload links would compete with the font and the CSS. Quality stays at
 * the default 75: next.config allows no other value.
 */
export function HeroCollage() {
  return (
    <div
      aria-hidden="true"
      className="absolute top-[calc(40px*var(--s))] left-1/2 hidden h-full min-[900px]:block w-[calc(1440px*var(--s))] -translate-x-1/2"
    >
      {HERO_TILES.map((tile) => (
        <Image
          alt=""
          // Sized by class: preflight's `height: auto` would let a portrait photo grow.
          className="absolute top-[calc(var(--y)*var(--s)*1px)] left-[calc(var(--x)*var(--s)*1px)] h-[calc(180px*var(--s))] w-[calc(240px*var(--s))] rounded-[14px] bg-pill-ring object-cover"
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
  );
}
