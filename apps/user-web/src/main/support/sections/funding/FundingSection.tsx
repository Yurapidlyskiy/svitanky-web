import { useTranslations } from 'next-intl';

import { FUNDING_ITEMS } from './content';
import { FundingDirection } from './FundingDirection';

// The horizon: a dotted yellow arc behind the row of circles, wide screens only. It hangs
// from the list, so it passes through the circles whatever the height of the head; its
// apex (y 180 of 420) meets the middle circle's centre (-16px + 98px down the row).
function HorizonArc() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute top-[-98px] left-1/2 hidden -translate-x-1/2 min-[1100px]:block"
      height="420"
      viewBox="0 0 1440 420"
      width="1440"
    >
      <path
        d="M-40 400 Q720 -40 1480 400"
        fill="none"
        opacity=".8"
        stroke="var(--color-brand-yellow)"
        strokeDasharray="2 10"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}

/** What the donations make possible: five round photos standing on the horizon. */
export function FundingSection() {
  const t = useTranslations('support.funding');

  return (
    <section
      aria-labelledby="funding-title"
      className="relative overflow-hidden bg-[linear-gradient(180deg,var(--color-canvas)_0%,var(--color-brand-sky-wash)_100%)] pt-16 pb-20 min-[640px]:pt-24 min-[640px]:pb-[120px]"
      id="funding"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-10 px-5 min-[640px]:gap-14 min-[640px]:px-8">
        <div className="flex max-w-[720px] flex-col items-center gap-4 text-center">
          <h2
            className="text-[22px] leading-[1.2] font-black tracking-[1px] text-brand-blue min-[640px]:text-[26px]"
            id="funding-title"
          >
            {t('title')}
          </h2>
          <p className="text-base leading-[1.65] text-ink-muted min-[640px]:text-lg">{t('lede')}</p>
        </div>

        <div className="relative w-full">
          <HorizonArc />

          <ul className="relative grid w-full grid-cols-2 gap-x-4 gap-y-8 min-[640px]:flex min-[640px]:flex-wrap min-[640px]:justify-center min-[640px]:gap-x-6 min-[640px]:gap-y-10 min-[1100px]:grid min-[1100px]:grid-cols-5 min-[1100px]:items-start min-[1100px]:gap-6">
            {FUNDING_ITEMS.map((item) => (
              <FundingDirection
                item={{
                  accent: item.accent,
                  description: t(`items.${item.id}.description`),
                  icon: item.icon,
                  image: item.image,
                  title: t(`items.${item.id}.title`),
                }}
                key={item.id}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
