'use client';

import { useTranslations } from 'next-intl';

import { Link, usePathname } from '@/shared/i18n/navigation';

import { primaryNavigation } from './navigation';
import type { HeaderVariant } from './useHeaderVariant';
import { HEADER_CLASSES, navItemClassName } from './variants';

export function PrimaryNavigation({ variant }: { variant: HeaderVariant }) {
  const t = useTranslations('header.nav');
  const pathname = usePathname();

  return (
    <nav aria-label={t('label')}>
      <ul className={HEADER_CLASSES.navList[variant]}>
        {primaryNavigation.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <li key={item.href}>
              <Link
                aria-current={isActive ? 'page' : undefined}
                className={navItemClassName(variant, isActive)}
                href={item.href}
              >
                {t(item.labelKey)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
