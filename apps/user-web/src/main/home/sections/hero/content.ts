import type { StaticImageData } from 'next/image';

import campfire from '../../../../../public/assets/images/home/hero/campfire.jpg';
import candles from '../../../../../public/assets/images/home/hero/candles.jpg';
import church from '../../../../../public/assets/images/home/hero/church.jpg';
import hug from '../../../../../public/assets/images/home/hero/hug.jpg';
import lineup from '../../../../../public/assets/images/home/hero/lineup.jpg';
import mountains from '../../../../../public/assets/images/home/hero/mountains.jpg';
import selfie from '../../../../../public/assets/images/home/hero/selfie.jpg';

type Photo = { src: StaticImageData; position?: string };

const PHOTOS = {
  campfire: { src: campfire },
  candles: { src: candles },
  church: { src: church },
  // Portrait: keep the faces in the landscape crop.
  hug: { position: '50% 25%', src: hug },
  lineup: { src: lineup },
  mountains: { src: mountains },
  selfie: { src: selfie },
} satisfies Record<string, Photo>;

type PhotoName = keyof typeof PHOTOS;

/** A tile's size in stage units; CSS multiplies it by `--u`. */
export const HERO_TILE = { height: 180, width: 240 };

/**
 * One `sizes` for every photo in the section. The browser picks a srcset entry from
 * `sizes` and the pixel ratio, not from the rendered box, so the collage and the strips
 * resolve to the same URL and each photo downloads once.
 */
export const HERO_PHOTO_SIZES = '300px';

/**
 * The collage, in stage units (`--u`). The stage hangs from the top of the hero, 80u down,
 * so the first photos sit 43u under the menu, whole; the bottom and the sides are what the
 * screen crops. Columns 462 and 738 leave y 181–399 empty — the free middle, centred at
 * y 380 (460u from the hero's top), where the copy sits. The outer columns fill monitors
 * up to 3440px wide, the lowest rows fill tall screens. No photo sits next to itself.
 * Each column is `left` plus its tiles as [photo, top].
 */
const COLUMNS: { left: number; tiles: [PhotoName, number][] }[] = [
  {
    left: -642,
    tiles: [
      ['selfie', 111],
      ['hug', 329],
      ['church', 547],
      ['candles', 765],
    ],
  },
  {
    left: -366,
    tiles: [
      ['candles', -1],
      ['lineup', 217],
      ['mountains', 435],
      ['selfie', 653],
      ['mountains', 871],
    ],
  },
  {
    left: -90,
    tiles: [
      ['church', 111],
      ['candles', 329],
      ['lineup', 547],
      ['church', 765],
    ],
  },
  {
    left: 186,
    tiles: [
      ['mountains', -1],
      ['hug', 217],
      ['campfire', 435],
      ['selfie', 653],
      ['hug', 871],
    ],
  },
  {
    left: 462,
    tiles: [
      ['lineup', -37],
      ['church', 618],
      ['candles', 836],
    ],
  },
  {
    left: 738,
    tiles: [
      ['selfie', -37],
      ['mountains', 618],
      ['campfire', 836],
    ],
  },
  {
    left: 1014,
    tiles: [
      ['campfire', -1],
      ['lineup', 217],
      ['hug', 435],
      ['candles', 653],
      ['church', 871],
    ],
  },
  {
    left: 1290,
    tiles: [
      ['mountains', 111],
      ['selfie', 329],
      ['church', 547],
      ['lineup', 765],
    ],
  },
  {
    left: 1566,
    tiles: [
      ['campfire', -1],
      ['candles', 217],
      ['hug', 435],
      ['candles', 653],
      ['campfire', 871],
    ],
  },
  {
    left: 1842,
    tiles: [
      ['lineup', 111],
      ['campfire', 329],
      ['church', 547],
      ['hug', 765],
    ],
  },
];

export type HeroTile = Photo & { id: string; left: number; top: number };

export const HERO_TILES: HeroTile[] = COLUMNS.flatMap(({ left, tiles }) =>
  tiles.map(([name, top]) => ({ ...PHOTOS[name], id: `${name}-${left}-${top}`, left, top }))
);

export type HeroStripPhoto = Photo & { id: string };

function strip(rows: PhotoName[][]): HeroStripPhoto[][] {
  return rows.map((row, r) => row.map((name, i) => ({ ...PHOTOS[name], id: `${name}-${r}-${i}` })));
}

/**
 * When the hero is narrow or tall the frame does not fit: bands of photo rows above and
 * below the copy instead, hung from the top like the frame. The top band is two whole
 * rows under the menu; the bottom band runs from the copy past the first screen, into the
 * zone the next section's arc covers. Rows alternate 6 / 5 photos — wider than any
 * tablet — so centring them offsets them like bricks.
 */
export const HERO_STRIPS = {
  bottom: strip([
    ['campfire', 'selfie', 'candles', 'church', 'lineup'],
    ['lineup', 'hug', 'lineup', 'mountains', 'campfire', 'selfie'],
    ['church', 'selfie', 'candles', 'church', 'mountains'],
    ['mountains', 'campfire', 'mountains', 'selfie', 'hug', 'church'],
  ]),
  top: strip([
    ['church', 'mountains', 'campfire', 'lineup', 'selfie', 'hug'],
    ['candles', 'hug', 'church', 'candles', 'mountains'],
  ]),
};
