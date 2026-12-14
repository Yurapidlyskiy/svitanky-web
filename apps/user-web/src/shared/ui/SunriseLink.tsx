'use client';

import type { CSSProperties } from 'react';

import { cn } from '@project/common-ui';

import { useDelayedNavigation } from '@/shared/hooks';
import { Link } from '@/shared/i18n/navigation';

/** Eight rays around the circle, every 45°. */
const RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

type SunriseLinkProps = {
  /** The accessible name, when the visible label alone is not unique on the page. */
  ariaLabel?: string;
  className?: string;
  href: string;
  label: string;
};

/**
 * The white pill with a yellow circle — "the sun rises": on hover rays grow round the
 * circle and turn; on press the pill squeezes, the circle pulses and the rays burst, and
 * only then does the link navigate. The motion is in `globals.css` (`.support-sun`); the
 * rays reach ~13px past the pill, so keep that much room inside any clipping parent.
 */
export function SunriseLink({ ariaLabel, className, href, label }: SunriseLinkProps) {
  const { onClick, pressed } = useDelayedNavigation({ href });

  return (
    <Link
      aria-label={ariaLabel}
      className={cn(
        'support-sun inline-flex items-center rounded-full bg-white py-2 pr-2 pl-[22px] text-[15px] font-bold text-brand-blue shadow-pill-raised',
        pressed && 'is-pressed',
        className
      )}
      href={href}
      onClick={onClick}
    >
      {label}
      <span
        aria-hidden="true"
        className="support-sun-ic flex shrink-0 items-center justify-center rounded-full bg-brand-yellow"
      >
        <span className="support-sun-rays">
          {RAY_ANGLES.map((angle) => (
            <i key={angle} style={{ '--r': `${angle}deg` } as CSSProperties} />
          ))}
        </span>
        <svg
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}
