'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import type { RefObject } from 'react';

import { ROUTES } from '@/shared/config/routes';
import { Link, usePathname } from '@/shared/i18n/navigation';

import { LOGO } from './logo';
import { MobileLanguageSwitcher } from './MobileLanguageSwitcher';
import { headerActions, isActiveNavigationItem, primaryNavigation } from './navigation';

const menuItemClassName =
  'block py-4 text-2xl font-black transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700';

// The current page's item is in the brand blue, underlined.
const menuLinkClassName = `${menuItemClassName} text-brand-navy hover:text-amber-500 aria-[current=page]:text-brand-blue aria-[current=page]:underline aria-[current=page]:underline-offset-8`;

type MobileMenuDialogProps = {
  /** Extra classes on the dialog: the breakpoint it hides at, its entry animation. */
  className: string;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
};

/** The full-screen mobile menu, portalled to <body> by MobileNavigationMenu. */
export function MobileMenuDialog({ className, closeButtonRef, onClose }: MobileMenuDialogProps) {
  const t = useTranslations('header');
  const pathname = usePathname();

  const links = [
    ...primaryNavigation.map((item) => ({
      current: isActiveNavigationItem(pathname, item.href),
      href: item.href,
      label: t(`nav.${item.labelKey}`),
    })),
    null,
    ...headerActions.map((item) => ({ href: item.href, label: t(`actions.${item.labelKey}`) })),
  ];

  return (
    <div
      aria-label={t('mobile.dialogLabel')}
      aria-modal="true"
      className={`fixed inset-0 z-[60] flex flex-col bg-canvas ${className}`}
      role="dialog"
    >
      <div className="site-header flex shrink-0 items-center justify-between border-b border-slate-200 px-5 sm:px-8">
        <Link
          aria-label={t('homeLink')}
          className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
          href={ROUTES.home}
          onClick={onClose}
        >
          <Image alt={t('logoAlt')} className="h-auto w-[148px] sm:w-[172px]" src={LOGO} />
        </Link>
        <button
          aria-label={t('mobile.close')}
          className="-mr-2 flex size-11 cursor-pointer items-center justify-center rounded-full text-brand-navy transition-colors duration-200 ease-out hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          onClick={onClose}
          ref={closeButtonRef}
          type="button"
        >
          <svg
            aria-hidden="true"
            className="size-7"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path d="M6 6 18 18" />
            <path d="M18 6 6 18" />
          </svg>
        </button>
      </div>

      <nav aria-label={t('mobile.navLabel')} className="flex-1 overflow-y-auto px-5 py-8 sm:px-8">
        <ul className="flex flex-col">
          {links.map((link) =>
            link ? (
              <li key={link.label}>
                <Link
                  aria-current={'current' in link && link.current ? 'page' : undefined}
                  className={menuLinkClassName}
                  href={link.href}
                  onClick={onClose}
                >
                  {link.label}
                </Link>
              </li>
            ) : (
              <li aria-hidden="true" key="divider">
                <hr className="mt-1 mb-6 border-t border-slate-200" />
              </li>
            )
          )}
        </ul>

        <MobileLanguageSwitcher itemClassName={menuItemClassName} />
      </nav>
    </div>
  );
}
