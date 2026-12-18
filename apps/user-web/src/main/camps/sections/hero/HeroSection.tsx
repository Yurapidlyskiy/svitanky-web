import { useTranslations } from 'next-intl';

import { montserrat } from '@/shared/fonts/montserrat';

import { RopeStage } from './RopeStage';

// Sky at the top, warming to cream under the arc.
const GROUND =
  'bg-[linear-gradient(180deg,#cfe6f7_0%,var(--color-brand-sky-wash)_70%,#fff3d6_100%)]';

// From 1100px the hero is exactly the first screen, like home: the box under the header
// is a size container and `--u` (one design px) fits the 1440 × 704 design into it, by
// width or by height, whichever is tighter. Below 1100 it is as tall as its content.
const FIT =
  'min-[1100px]:min-h-0 min-[1100px]:flex-1 min-[1100px]:justify-center min-[1100px]:pt-0 min-[1100px]:[container-type:size] ' +
  '[--u:clamp(0.5px,min(100cqw/1440,100cqh/704),1px)]';

const TITLE =
  'relative z-4 mx-auto max-w-[900px] px-5 text-center text-[min(34px,6.8vw)] leading-[1.08] font-black tracking-[0.5px] text-brand-blue ' +
  'min-[640px]:px-7 min-[640px]:text-[48px] min-[1100px]:px-8 min-[1100px]:text-[length:clamp(52px,calc(64*var(--u)),64px)]';

const LEDE =
  'mx-auto mt-[18px] max-w-[360px] text-[16.5px] leading-[1.6] font-medium text-ink ' +
  'min-[640px]:mt-5 min-[640px]:max-w-[540px] min-[640px]:text-lg ' +
  'min-[1100px]:mt-[calc(4*var(--u))] min-[1100px]:max-w-[calc(620*var(--u))] min-[1100px]:text-[length:max(15px,calc(20*var(--u)))]';

/**
 * The camps first screen, under the transparent header: the title, the rope with the
 * camp polaroids sagging right under it, and the lede — no buttons. Below it the
 * content's cream arc rises over the hero's bottom (`--arc-h`, set by the page).
 */
export function HeroSection() {
  const t = useTranslations('camps.hero');

  return (
    <section
      aria-labelledby="camps-hero-title"
      className={`${montserrat.variable} font-montserrat isolate -mt-(--site-header-height) overflow-x-clip pb-[calc(var(--arc-h)+40px)] min-[1100px]:pb-(--arc-h) ${GROUND}`}
    >
      <div className="flex flex-col min-[1100px]:h-first-screen min-[1100px]:min-h-[560px]">
        <div className="h-(--site-header-height) flex-none" />

        <div className={`flex flex-col pt-6 min-[640px]:pt-3 ${FIT}`}>
          <h1 className={TITLE} id="camps-hero-title">
            {t.rich('title', {
              line: (chunks) => <span className="block whitespace-nowrap">{chunks}</span>,
            })}
          </h1>

          <RopeStage />

          <div className="px-5 text-center min-[640px]:px-7 min-[1100px]:px-8">
            <p className={LEDE}>{t('lede')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
