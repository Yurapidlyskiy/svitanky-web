import { useTranslations } from 'next-intl';

import { ROUTES } from '@/shared/config/routes';
import { SunriseLink } from '@/shared/ui';

// Collage: centred in the frame's free middle, 460u below the hero's top, every size in
// `--u`. Strips (`hero-bands`): in the flow between the two bands, fixed sizes.
const LAYOUT =
  'pointer-events-auto absolute top-[calc(460*var(--u))] left-1/2 flex w-[calc(480*var(--u))] -translate-1/2 flex-col items-center gap-[calc(20*var(--u))] text-center ' +
  'hero-bands:static hero-bands:mx-auto hero-bands:w-auto hero-bands:max-w-[480px] hero-bands:flex-none hero-bands:translate-none hero-bands:gap-5 hero-bands:px-6 hero-bands:py-8 ' +
  'hero-phone:px-5 hero-phone:py-6';

// Each line stays whole; on phones `min()` keeps the heading inside a hero narrower
// than ~360px. No negative tracking: Montserrat's т has almost no side bearings, so
// even -0.02em makes it touch its neighbours (гт, ст, та).
const HEADING =
  'text-[length:calc(46*var(--u))] leading-[1.12] font-extrabold whitespace-nowrap text-ink hero-bands:text-[42px] hero-phone:text-[length:min(34px,9.4cqw)]';

const LEDE =
  'text-[length:max(14px,calc(15*var(--u)))] leading-[1.65] font-medium text-ink-muted hero-bands:text-[15px]';

/** Heading, lede and call to action. */
export function HeroCopy() {
  const t = useTranslations('home.hero');

  return (
    <div className={LAYOUT}>
      <h1 className={HEADING} id="hero-title">
        {t.rich('title', {
          accent: (chunks) => <span className="text-brand-blue">{chunks}</span>,
          br: () => <br />,
        })}
      </h1>
      <p className={LEDE}>{t('lede')}</p>
      <SunriseLink className="mt-1.5" href={ROUTES.support} label={t('support')} />
    </div>
  );
}
