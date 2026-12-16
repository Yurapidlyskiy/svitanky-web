import { Montserrat } from 'next/font/google';

/**
 * The home first screen's face (`font-montserrat`): the home header and the hero.
 * The header renders on every route, so this preloads site-wide — the price of a home
 * navigation without a font swap. Montserrat is variable on Google Fonts, so the five
 * weights come as one file per subset.
 * Put `montserrat.variable` on the element that carries `font-montserrat`.
 */
export const montserrat = Montserrat({
  display: 'swap',
  subsets: ['cyrillic', 'latin'],
  variable: '--font-montserrat-face',
  weight: ['500', '600', '700', '800', '900'],
});
