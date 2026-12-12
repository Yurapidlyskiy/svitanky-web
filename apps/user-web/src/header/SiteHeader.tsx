'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';

import { ROUTES } from '@/shared/config/routes';
import { montserrat } from '@/shared/fonts/montserrat';
import { Link } from '@/shared/i18n/navigation';

import { HeaderActions } from './HeaderActions';
import { LOGO } from './logo';
import { MobileNavigationMenu } from './MobileNavigationMenu';
import { PrimaryNavigation } from './PrimaryNavigation';
import { useHeaderVariant } from './useHeaderVariant';
import { HEADER_CLASSES as C } from './variants';

/** A client component only to pick the variant from the path; it holds no state. */
export function SiteHeader() {
  const t = useTranslations('header');
  const variant = useHeaderVariant();

  return (
    <header className={`${montserrat.variable} ${C.frame[variant]}`} data-variant={variant}>
      <div className={C.inner[variant]}>
        <Link aria-label={t('homeLink')} className={C.logoLink[variant]} href={ROUTES.home}>
          <Image
            alt={t('logoAlt')}
            className={`h-auto w-[148px] sm:w-[172px] ${
              variant === 'default'
                ? 'transition-opacity duration-200 ease-out group-hover:opacity-85'
                : ''
            }`}
            // In view on load but never the LCP element: fetch it now, without a preload.
            loading="eager"
            src={LOGO}
          />
        </Link>
        <div className={C.navSlot[variant]}>
          <PrimaryNavigation variant={variant} />
        </div>
        <div className={C.actionsSlot[variant]}>
          <HeaderActions variant={variant} />
          <MobileNavigationMenu variant={variant} />
        </div>
      </div>
    </header>
  );
}
