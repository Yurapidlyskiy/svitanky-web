import type { StaticImageData } from 'next/image';

import logo from '../../public/assets/brand/logos/LogoMainYell&Blue.svg';

/**
 * The logo as a vector: sharp at any pixel density, ~2.7 KB gzipped against ~15 KB for the
 * AVIF the optimiser made of the PNG. The static import gives it a hashed, immutable URL;
 * next/image skips the optimiser for SVG on its own.
 */
export const LOGO: StaticImageData = logo;
