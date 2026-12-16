import type { ReactNode } from 'react';

import type { FundingIconName } from './types';

const SHAPES: Record<FundingIconName, ReactNode> = {
  book: (
    <>
      <path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5z" />
      <path d="M12 6.5v13" />
    </>
  ),
  chat: (
    <>
      <path d="M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16h-8l-4 3.5V16H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5z" />
      <path d="M8 9.5h8M8 12.5h5" />
    </>
  ),
  'home-heart': (
    <>
      <path d="M4 10.5 12 4l8 6.5V20H4z" />
      <path d="M12 17.2s-2.8-1.7-2.8-3.5a1.4 1.4 0 0 1 2.8-.5 1.4 1.4 0 0 1 2.8.5c0 1.8-2.8 3.5-2.8 3.5z" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19.5c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
      <path d="M15.5 5.2a3 3 0 0 1 0 5.6M17.6 14.8c1.6.6 2.6 2.2 2.9 4.7" />
    </>
  ),
  tent: (
    <>
      <path d="M3 20h18" />
      <path d="M12 4 4 20M12 4l8 16" />
      <path d="M12 13.5 9.5 20M12 13.5l2.5 6.5" />
    </>
  ),
};

type FundingIconProps = {
  className?: string;
  name: FundingIconName;
  strokeWidth: number;
};

/** A direction's line icon, in `currentColor`. Decorative. */
export function FundingIcon({ className, name, strokeWidth }: FundingIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
      viewBox="0 0 24 24"
    >
      {SHAPES[name]}
    </svg>
  );
}
