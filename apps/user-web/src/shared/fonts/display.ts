import { Balsamiq_Sans } from 'next/font/google';

/**
 * The hand-written display face (`font-display`). Declared here rather than in the root
 * layout, so only the routes that render it preload it. Only bold is used.
 * Put `displayFont.variable` on the element that carries `font-display`.
 */
export const displayFont = Balsamiq_Sans({
  subsets: ['cyrillic', 'latin'],
  variable: '--font-balsamiq',
  weight: '700',
});
