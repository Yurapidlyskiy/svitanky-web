import { useTranslations } from 'next-intl';

import { Section } from '@/shared/ui';

import { AboutSlider } from './AboutSlider';

// The section opens with a cream arc over the hero's photos, below the first screen: it
// pulls itself up by `--arc-h` (plus the page gap), so the arc's top meets the first
// screen's bottom edge. The arc is a `::before` wider than the screen, cropped by the
// section's own `overflow-x-clip`; flatter on phones. No shadow over it.
const ARC =
  'isolate overflow-x-clip bg-transparent mt-[calc(-1*(var(--arc-h)+var(--section-gap)))] pt-[calc(var(--arc-h)+30px)] ' +
  'before:absolute before:top-0 before:left-[-20%] before:-z-1 before:h-full before:w-[140%] before:rounded-[50%_50%_0_0/var(--arc-h)_var(--arc-h)_0_0] before:bg-canvas ' +
  'max-[599px]:before:left-[-40%] max-[599px]:before:w-[180%]';

const PARAGRAPHS = ['p1', 'p2', 'p3', 'p4'] as const;

/** Who the community is, beside a photo slider. No visible title: the text opens it. */
export function AboutSection() {
  const t = useTranslations('home.about');

  return (
    <Section aria-labelledby="about-title" className={ARC} contained id="about">
      <h2 className="sr-only" id="about-title">
        {t('title')}
      </h2>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-12">
        <div className="space-y-6 self-center text-base font-medium leading-relaxed text-slate-800 sm:text-lg">
          {PARAGRAPHS.map((key) => (
            <p key={key}>{t(key)}</p>
          ))}
          <p className="font-extrabold text-sky-800">{t('motto')}</p>
        </div>
        <AboutSlider />
      </div>
    </Section>
  );
}
