import { useTranslations } from 'next-intl';

import { Link } from '@/shared/i18n/navigation';

import { buildProjectsHref, PROJECT_FILTERS } from './lib';
import type { ProjectFilter } from './types';

// Links, not tabs: each status is its own URL (`?status=`), the current one `aria-current`.
// Phones: the four share the full width — the longer labels take more of it, the type
// shrinks with the screen — so all fit on one row without scrolling, down to 320px.
// Hover and press move like the header's menu (header/variants.ts): a hover lifts the
// item and grows it a little, a press squeezes it. Not with reduced motion.
const ITEM =
  'inline-flex min-h-11 w-full items-center justify-center rounded-full px-5 text-[15px] font-bold whitespace-nowrap transition-[background-color,color,translate,scale] duration-200 ease-out max-[599px]:px-1.5 max-[599px]:text-[clamp(11.5px,3.6vw,14px)] ' +
  'motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-105 motion-safe:active:translate-y-0 motion-safe:active:scale-95 ' +
  'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand-blue';

type ProjectStatusFilterProps = {
  activeFilter: ProjectFilter;
};

/** A segmented pill, centred; full width on phones. */
export function ProjectStatusFilter({ activeFilter }: ProjectStatusFilterProps) {
  const t = useTranslations('support.projects');

  return (
    <nav aria-label={t('filtersLabel')} className="w-full min-[600px]:w-auto">
      <ul className="flex gap-1 rounded-full bg-white p-[5px] shadow-[0_0_0_1px_var(--color-pill-ring)]">
        {PROJECT_FILTERS.map((filter) => {
          const isActive = filter === activeFilter;

          return (
            <li className="flex max-[599px]:flex-auto" key={filter}>
              <Link
                aria-current={isActive ? 'page' : undefined}
                className={`${ITEM} ${
                  isActive ? 'bg-brand-blue text-white' : 'text-ink-muted hover:text-brand-blue'
                }`}
                href={buildProjectsHref(filter)}
                scroll={false}
              >
                {t(`filters.${filter}`)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
