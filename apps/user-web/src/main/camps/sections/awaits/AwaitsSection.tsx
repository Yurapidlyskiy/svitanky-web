import { useTranslations } from 'next-intl';

import { AwaitCard } from './AwaitCard';
import { AwaitsCollage } from './AwaitsCollage';
import { AWAITS_ITEMS } from './content';

/**
 * What a camp holds: the title over the polaroid collage on the left, four cards 2 × 2
 * on the right, the title on one line over the photos,
 * on a soft blue band. Tablets: the collage above the cards; phones: two photos, the
 * cards in a column.
 */
export function AwaitsSection() {
  const t = useTranslations('camps.awaits');

  return (
    <section
      aria-labelledby="awaits-title"
      className="relative overflow-x-clip bg-[linear-gradient(180deg,var(--color-canvas)_0%,var(--color-brand-sky-wash)_18%,var(--color-brand-sky-wash)_82%,var(--color-canvas)_100%)] pt-16 pb-20 min-[640px]:pt-20 min-[640px]:pb-24 min-[1100px]:pt-24 min-[1100px]:pb-[120px]"
      id="awaits"
    >
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-5 min-[640px]:px-8 min-[1100px]:grid-cols-[410px_minmax(0,1fr)] min-[1100px]:gap-14 min-[1280px]:grid-cols-[480px_minmax(0,1fr)]">
        <div className="flex flex-col items-center gap-12 min-[1100px]:gap-10">
          <h2
            className="text-center text-[clamp(32px,3.4vw,44px)] leading-[1.1] font-black tracking-[0.3px] text-balance text-brand-blue min-[1100px]:text-[clamp(30px,2.6vw,38px)] min-[1100px]:whitespace-nowrap"
            id="awaits-title"
          >
            {t('title')}
          </h2>
          <AwaitsCollage />
        </div>

        <ul className="grid grid-cols-1 gap-4 px-1 min-[640px]:grid-cols-2 min-[640px]:gap-5 min-[1100px]:gap-6">
          {AWAITS_ITEMS.map(({ id, tilt }) => (
            <AwaitCard
              key={id}
              text={t(`items.${id}.text`)}
              tilt={tilt}
              title={t(`items.${id}.title`)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
