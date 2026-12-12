import { ROUTES } from '@/shared/config/routes';
import { usePathname } from '@/shared/i18n/navigation';

export type HeaderVariant = 'default' | 'home';

/**
 * The home page wears a transparent header that sits on the hero's ground and scrolls
 * away with it; every other page keeps the fixed, opaque one.
 */
export function useHeaderVariant(): HeaderVariant {
  return usePathname() === ROUTES.home ? 'home' : 'default';
}
