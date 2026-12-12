'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { MobileMenuDialog } from './MobileMenuDialog';
import type { HeaderVariant } from './useHeaderVariant';
import { HEADER_CLASSES } from './variants';

/** The burger button and the open/close behaviour of the full-screen menu. */
export function MobileNavigationMenu({ variant }: { variant: HeaderVariant }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const t = useTranslations('header.mobile');
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setIsMounted(true), []);

  useEffect(() => {
    if (!isOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false);
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
    openButtonRef.current?.focus();
  }

  // The home first screen is static, so its menu appears without the fade.
  const dialogClassName = `${HEADER_CLASSES.dialogBreakpoint[variant]} ${
    variant === 'default' ? 'animate-in fade-in-0 duration-200' : ''
  }`;

  return (
    <>
      <button
        aria-expanded={isOpen}
        aria-label={t('open')}
        className={HEADER_CLASSES.burger[variant]}
        onClick={() => setIsOpen(true)}
        ref={openButtonRef}
        type="button"
      >
        <svg
          aria-hidden="true"
          className={variant === 'home' ? 'size-6' : 'size-7'}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </svg>
      </button>

      {isMounted && isOpen
        ? createPortal(
            <MobileMenuDialog
              className={dialogClassName}
              closeButtonRef={closeButtonRef}
              onClose={closeMenu}
            />,
            document.body
          )
        : null}
    </>
  );
}
