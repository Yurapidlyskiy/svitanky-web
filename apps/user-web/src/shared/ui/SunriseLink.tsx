'use client';

import type { CSSProperties } from 'react';

import { cn } from '@project/common-ui';

import { useDelayedNavigation } from '@/shared/hooks';
import { Link } from '@/shared/i18n/navigation';
import { inPageTarget } from '@/shared/lib/delayedNavigation';

/** Eight rays around the circle, every 45°. */
const RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

/** The arrow in the circle: onward to another page, or down to a section below. */
const ARROW_PATHS = {
  down: ['M12 5v14', 'm6 13 6 6 6-6'],
  right: ['M5 12h14', 'm13 6 6 6-6 6'],
};

type SunriseLinkProps = {
  /** The accessible name, when the visible label alone is not unique on the page. */
  ariaLabel?: string;
  className?: string;
  /** An in-page `#id` scrolls to that section (use `icon="down"`); a path navigates. */
  href: string;
  icon?: keyof typeof ARROW_PATHS;
  label: string;
};

/**
 * The white pill with a yellow circle — "the sun rises": on hover rays grow round the
 * circle and turn; on press the pill squeezes, the circle pulses and the rays burst, and
 * only then does the link navigate. The motion is in `globals.css` (`.support-sun`); the
 * rays reach ~13px past the pill, so keep that much room inside any clipping parent.
 */
export function SunriseLink({
  ariaLabel,
  className,
  href,
  icon = 'right',
  label,
}: SunriseLinkProps) {
  const { onClick, pressed } = useDelayedNavigation({ href });
  // An in-page link stays a plain anchor: the locale-aware Link would prefix the path.
  const Anchor = inPageTarget(href) === null ? Link : 'a';

  return (
    <Anchor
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
          {ARROW_PATHS[icon].map((d) => (
            <path d={d} key={d} />
          ))}
        </svg>
      </span>
    </Anchor>
  );
}
