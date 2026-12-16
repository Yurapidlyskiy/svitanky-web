import { useLocale, useTranslations } from 'next-intl';

import { calculateProgress } from '@/shared/lib/progress';
import type { Project } from '@/shared/posts/types';

import { formatAmount } from './lib';

type ProjectProgressProps = {
  project: Project;
};

/** Raised of the goal, the percentage, and the bar — solid blue once the project is done. */
export function ProjectProgress({ project }: ProjectProgressProps) {
  const t = useTranslations('support.projects');
  const locale = useLocale();
  const percent = calculateProgress(project.raised, project.goal);
  // A sliver of a start would be invisible: anything raised shows at least 2 %.
  const barWidth = project.raised > 0 ? Math.max(2, percent) : 0;
  const fill =
    project.status === 'completed'
      ? 'bg-brand-blue'
      : 'bg-[linear-gradient(90deg,var(--color-brand-yellow),#ffb02e)]';

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[15px] text-ink-muted">
          {t.rich('amount', {
            goal: formatAmount(project.goal, locale),
            raised: formatAmount(project.raised, locale),
            strong: (chunks) => (
              <strong className="text-lg font-extrabold text-brand-blue">{chunks}</strong>
            ),
          })}
        </p>
        <p className="text-lg font-black text-brand-blue">{t('percent', { percent })}</p>
      </div>

      <div
        aria-label={t('progressLabel', { percent })}
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={percent}
        className="h-2.5 w-full overflow-hidden rounded-full bg-brand-sky-wash"
        role="progressbar"
      >
        <div className={`h-full rounded-full ${fill}`} style={{ width: `${barWidth}%` }} />
      </div>
    </div>
  );
}
