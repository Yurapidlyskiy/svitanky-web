'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';

import type { HeaderVariant } from './useHeaderVariant';
import { useLanguageSwitch } from './useLanguageSwitch';
import { HEADER_CLASSES } from './variants';

/** Desktop language dropdown. Languages still being translated are listed but disabled. */
export function LanguageMenu({ variant }: { variant: HeaderVariant }) {
  const t = useTranslations('header.language');
  const [isOpen, setIsOpen] = useState(false);
  const { current, isPending, languages, locale, switchTo } = useLanguageSwitch();

  if (languages.length < 2) return null;

  function select(nextLocale: string) {
    setIsOpen(false);
    switchTo(nextLocale);
  }

  // The home first screen is static: no rotating chevron, no popping menu.
  const motion = variant === 'default';

  return (
    <div className="relative">
      <button
        aria-busy={isPending}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={t('current', { locale })}
        className={HEADER_CLASSES.language[variant]}
        onClick={() => setIsOpen((wasOpen) => !wasOpen)}
        type="button"
      >
        {current?.code}
        <svg
          aria-hidden="true"
          className={`size-3 ${motion ? 'transition-transform duration-200 ease-out' : ''} ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
          viewBox="0 0 24 24"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {isOpen && (
        <div
          aria-label={t('menuLabel')}
          className={`absolute right-0 top-full z-10 mt-2 flex min-w-full origin-top-right flex-col gap-1 rounded-2xl border-2 border-sky-800 bg-white p-1 shadow-lg ${
            motion ? 'animate-in fade-in-0 zoom-in-95 slide-in-from-top-1 duration-150' : ''
          }`}
          role="menu"
        >
          {languages.map((option) => (
            <button
              aria-current={option.locale === locale ? 'true' : undefined}
              aria-disabled={!option.available || undefined}
              className={`flex w-full items-center justify-between gap-3 whitespace-nowrap rounded-xl px-4 py-2 text-left text-sm font-bold transition-colors focus-visible:outline-none ${
                option.locale === locale
                  ? 'bg-sky-100 text-sky-800'
                  : option.available
                    ? 'text-sky-800 hover:bg-sky-100 focus-visible:bg-sky-100'
                    : 'cursor-not-allowed text-sky-800/45'
              }`}
              disabled={!option.available}
              key={option.locale}
              lang={option.locale}
              onClick={() => select(option.locale)}
              role="menuitem"
              type="button"
            >
              {option.label}
              {!option.available && (
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-700">
                  {t('soon')}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
