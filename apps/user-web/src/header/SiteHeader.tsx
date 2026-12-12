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
import { FRAME_CLASSES, HEADER_CLASSES as C } from './variants';

/** A client component only to pick the frame from the path; it holds no state. */
export function SiteHeader() {
  const t = useTranslations('header');
  const variant = useHeaderVariant();

  return (
    <header className={`${montserrat.variable} ${FRAME_CLASSES[variant]}`} data-variant={variant}>
      <div className={C.inner}>
        <Link aria-label={t('homeLink')} className={C.logoLink} href={ROUTES.home}>
          <Image
            alt={t('logoAlt')}
            className={C.logo}
            // In view on load but never the LCP element: fetch it now, without a preload.
            loading="eager"
            src={LOGO}
          />
        </Link>
        <div className={C.navSlot}>
          <PrimaryNavigation />
        </div>
        <div className={C.actionsSlot}>
          <HeaderActions />
          <MobileNavigationMenu />
        </div>
      </div>
    </header>
  );
}
