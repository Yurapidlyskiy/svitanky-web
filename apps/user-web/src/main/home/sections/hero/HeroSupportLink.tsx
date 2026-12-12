'use client';

import type { CSSProperties } from 'react';

import { ROUTES } from '@/shared/config/routes';
import { Link } from '@/shared/i18n/navigation';

import { useDelayedNavigation } from './useDelayedNavigation';

/** Eight rays around the circle, every 45°. */
const RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * The hero's call to action — "the sun rises": on hover rays grow round the yellow circle
 * and turn; on press the pill squeezes, the circle pulses and the rays burst, and only
 * then does the link navigate. The motion is in `globals.css` (`.support-sun`).
 */
export function HeroSupportLink({ label }: { label: string }) {
  const { onClick, pressed } = useDelayedNavigation({ href: ROUTES.support });

  return (
    <Link
      className={`support-sun mt-1.5 inline-flex items-center rounded-full bg-white py-2 pr-2 pl-[22px] text-[15px] font-bold text-brand-blue shadow-pill-raised ${pressed ? 'is-pressed' : ''}`}
      href={ROUTES.support}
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
