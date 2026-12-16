import { useTranslations } from 'next-intl';

import { ArcSection, Reveal } from '@/shared/ui';

import { OriginsCard } from './OriginsCard';

/**
 * The opening of the story, full page width: the village, the turn, and where it began.
 * It opens the page's content on the cream arc over the hero; the hero's "Our story" link
 * scrolls here (`#story`).
 */
export function PrologueSection() {
  const t = useTranslations('about.prologue');

  return (
    <ArcSection aria-labelledby="prologue-title" className="pb-12 lg:pb-16" contained id="story">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <h2
            className="font-heading text-3xl font-black leading-[1.12] text-brand-navy sm:text-4xl xl:text-[3.25rem]"
            id="prologue-title"
          >
            {t.rich('title', {
              accent: (chunks) => <span className="text-brand-amber-strong">{chunks}</span>,
            })}
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-700 sm:text-xl">
            {t('lede')}
          </p>
        </Reveal>

        <Reveal className="flex lg:col-span-5 reveal-from-right" delayMs={150}>
          {/* Same height as the left column; the quote sits at the bottom, the top stays open. */}
          <blockquote className="flex w-full flex-col justify-end rounded-[28px] bg-sand px-7 pb-8 pt-20 sm:px-10 sm:pb-10 lg:pt-10">
            <p className="text-xl font-semibold leading-snug text-brand-navy sm:text-2xl">
              {t('quote')}
            </p>
          </blockquote>
        </Reveal>
      </div>

      <Reveal className="mt-12 lg:mt-16" delayMs={100}>
        <OriginsCard />
      </Reveal>
    </ArcSection>
  );
}
