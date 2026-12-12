import { ROUTES } from '@/shared/config/routes';
import { usePathname } from '@/shared/i18n/navigation';

export type HeaderVariant = 'default' | 'home';

/**
 * The header looks the same everywhere; only its frame differs. On the home page it is
 * transparent, sits on the hero's ground and scrolls away with it; on every other page
 * it is fixed and opaque.
 */
export function useHeaderVariant(): HeaderVariant {
  return usePathname() === ROUTES.home ? 'home' : 'default';
}
