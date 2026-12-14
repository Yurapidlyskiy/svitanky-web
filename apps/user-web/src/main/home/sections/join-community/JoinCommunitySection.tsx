import { useTranslations } from 'next-intl';

import { ROUTES } from '@/shared/config/routes';
import { Section, SunriseLink } from '@/shared/ui';

// A pale blue band, set off from the page by arcs above and below — the same curve as the
// about section's arc under the hero (`--arc-h`, HomePage). One `::before`, wider than the
// screen, with elliptical corners at both ends; the section crops its sides. The copy sits
// in the flat middle, an arc's height plus 56px in from either edge.
const BAND =
  'isolate overflow-x-clip bg-transparent py-[calc(var(--arc-h)+56px)] ' +
  'before:absolute before:inset-y-0 before:left-[-20%] before:-z-1 before:w-[140%] before:rounded-[50%/var(--arc-h)] before:bg-brand-sky-band ' +
  'max-[599px]:before:left-[-40%] max-[599px]:before:w-[180%]';

/**
 * The invitation to give monthly. The site has one donation form, on the support page —
 * this section leads there instead of repeating it.
 */
export function JoinCommunitySection() {
  const t = useTranslations('home.joinCommunity');

  return (
    <Section aria-labelledby="join-community-title" className={BAND} contained id="join-community">
      <div className="mx-auto flex max-w-[1000px] flex-col items-center text-center">
        <h2
          className="font-heading text-[30px] leading-[1.1] font-black tracking-[1.2px] text-balance text-brand-blue min-[600px]:text-[38px]"
          id="join-community-title"
        >
          {t('title')}
        </h2>
        <div className="mt-6 space-y-4 text-base leading-[1.65] font-medium text-ink-muted min-[600px]:text-[17px]">
          <p>{t('p1')}</p>
          <p>{t('p2')}</p>
        </div>
        <SunriseLink className="mt-8" href={ROUTES.support} label={t('support')} />
      </div>
    </Section>
  );
}
