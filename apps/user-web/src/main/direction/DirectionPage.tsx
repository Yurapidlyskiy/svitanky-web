import { useTranslations } from 'next-intl';
import { notFound } from 'next/navigation';

import { findDirection } from '@/shared/config/directions';
import { ROUTES } from '@/shared/config/routes';
import { Link } from '@/shared/i18n/navigation';
import { Section } from '@/shared/ui';

/**
 * A direction's own page — for now a placeholder with its title and description, so the
 * "more" buttons do not lead to a 404. Its real design is a separate task.
 */
export function DirectionPage({ slug }: { slug: string }) {
  const t = useTranslations('common.directions');
  const tPage = useTranslations('direction');
  // The route segment is untrusted; only the three known directions render.
  const id = findDirection(slug)?.id ?? notFound();

  return (
    <Section aria-labelledby="direction-title" className="py-12 lg:py-20" contained id={id}>
      <div className="mx-auto flex max-w-3xl flex-col gap-5">
        <h1
          className="font-heading text-[30px] leading-[1.1] font-black tracking-[1.2px] text-brand-blue min-[600px]:text-[38px]"
          id="direction-title"
        >
          {t(`items.${id}.title`)}
        </h1>
        <p className="text-[17px] leading-[1.65] text-ink-muted">{t(`items.${id}.description`)}</p>
        <Link
          className="self-start font-bold text-brand-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          href={ROUTES.activities}
        >
          {tPage('allDirections')}
        </Link>
      </div>
    </Section>
  );
}
