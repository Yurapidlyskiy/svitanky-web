import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

import { TRUST_POINTS } from './content';
import type { TrustPointIcon } from './types';

const ICON_SHAPE: Record<TrustPointIcon, ReactNode> = {
  lock: (
    <>
      <rect height="10" rx="2.5" width="14" x="5" y="10.5" />
      <path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" />
    </>
  ),
  heart: (
    <path d="M12 20s-7.5-4.6-9.6-9.2C1 7.6 3 4 6.6 4c2.1 0 3.6 1.2 5.4 3.2C13.8 5.2 15.3 4 17.4 4 21 4 23 7.6 21.6 10.8 19.5 15.4 12 20 12 20z" />
  ),
  community: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19.5c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
      <path d="M15.5 5.2a3 3 0 0 1 0 5.6M17.6 14.8c1.6.6 2.6 2.2 2.9 4.7" />
    </>
  ),
};

// Three columns split by thin lines; on phones a column, the lines between the rows.
const ITEM =
  'flex items-center gap-3 border-t border-pill-ring py-3 first:border-t-0 first:pt-0 last:pb-0 ' +
  'min-[640px]:border-t-0 min-[640px]:border-l min-[640px]:px-4 min-[640px]:py-0 min-[640px]:first:border-l-0 min-[640px]:first:pl-0 min-[640px]:last:pr-0';

export function TrustBadges() {
  const t = useTranslations('support.becomeRay.trust');

  return (
    <ul
      aria-label={t('label')}
      className="mt-1 grid grid-cols-1 border-t border-pill-ring pt-5 min-[640px]:grid-cols-3"
    >
      {TRUST_POINTS.map((point) => (
        <li className={ITEM} key={point.icon}>
          <span className="flex size-10 flex-none items-center justify-center rounded-full bg-brand-sky-wash">
            <svg
              aria-hidden="true"
              className="size-5 text-brand-blue"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              {ICON_SHAPE[point.icon]}
            </svg>
          </span>

          <p className="text-[13.5px] leading-[1.4] font-semibold text-ink">
            {t.rich(point.id, { line: (chunks) => <span className="block">{chunks}</span> })}
          </p>
        </li>
      ))}
    </ul>
  );
}
