import type { StaticImageData } from 'next/image';

import sun from '../../../../../public/assets/brand/logos/LogoSunYellow.svg';
import campfire from '../../../../../public/assets/images/home/hero/campfire.jpg';
import candles from '../../../../../public/assets/images/home/hero/candles.jpg';
import church from '../../../../../public/assets/images/home/hero/church.jpg';
import hug from '../../../../../public/assets/images/home/hero/hug.jpg';
import mountains from '../../../../../public/assets/images/home/hero/mountains.jpg';

/** The sun from the logo (rays + half circle), as a vector: it sits on the house's roof. */
export const HERO_SUN: StaticImageData = sun;

/** The photo in the house's wall. The same file as in the home hero. */
export const HERO_HOUSE_PHOTO = { position: '50% 45%', src: church };

/**
 * The house outline, in its own 440 × 400 box: a gable roof with eaves, a chimney on the
 * right, rounded corners.
 */
export const HOUSE_PATH =
  'M239.0 14.7 L325.3 81.3 Q330.0 85.0 330.0 79.0 L330.0 38.0 Q330.0 30.0 338.0 30.0 L360.0 30.0 Q368.0 30.0 368.0 38.0 L368.0 108.4 Q368.0 114.4 372.7 118.1 L432.1 163.9 Q440.0 170.0 430.0 170.0 L426.0 170.0 Q420.0 170.0 420.0 176.0 L420.0 378.0 Q420.0 400.0 398.0 400.0 L42.0 400.0 Q20.0 400.0 20.0 378.0 L20.0 176.0 Q20.0 170.0 14.0 170.0 L10.0 170.0 Q0.0 170.0 7.9 163.9 L201.0 14.7 Q220.0 0.0 239.0 14.7 Z';

export type HeroCircle = {
  id: string;
  /** Left, top and width in % of the 600 × 560 composition; the circle is square. */
  left: string;
  top: string;
  width: string;
  /** 8px ring for the big circles, 6px for the small ones; 4px on phones. */
  ring: 'thick' | 'thin';
  position?: string;
  src: StaticImageData;
};

/**
 * The round photos around the house, bottom layer first. The same files as in the home
 * hero, so with the same `sizes` they come from the cache.
 */
export const HERO_CIRCLES: HeroCircle[] = [
  {
    id: 'hug',
    left: '0%',
    position: '50% 25%',
    ring: 'thick',
    src: hug,
    top: '56.79%',
    width: '30.67%',
  },
  { id: 'candles', left: '4.75%', ring: 'thin', src: candles, top: '17.23%', width: '19.17%' },
  {
    id: 'campfire',
    left: '77.38%',
    position: '55% 50%',
    ring: 'thin',
    src: campfire,
    top: '3.79%',
    width: '22.62%',
  },
  {
    id: 'mountains',
    left: '73.93%',
    position: '50% 45%',
    ring: 'thick',
    src: mountains,
    top: '68.18%',
    width: '26.07%',
  },
];
