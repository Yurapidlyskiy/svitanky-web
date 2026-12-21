import { ROUTES } from '@/shared/config/routes';
import { usePathname } from '@/shared/i18n/navigation';

export type HeaderVariant = 'default' | 'home';

/** Pages whose hero runs up under the header: one ground for both, like the home page. */
const TRANSPARENT_HEADER_PATHS: string[] = [
  ROUTES.home,
  ROUTES.about,
  ROUTES.camps,
  ROUTES.support,
];

/**
 * The header looks the same everywhere; only its frame differs. On a page with its own
 * gradient hero (home, about, camps, support) it is transparent, sits on the hero's ground and scrolls
 * away with it; on every other page it is fixed and opaque.
 */
export function useHeaderVariant(): HeaderVariant {
  return TRANSPARENT_HEADER_PATHS.includes(usePathname()) ? 'home' : 'default';
}
