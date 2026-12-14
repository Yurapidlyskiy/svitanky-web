import { useTranslations } from 'next-intl';

import { Section } from '@/shared/ui';

import { VALUES } from './content';
import { ValueCard } from './ValueCard';

// One grid for the whole section: the title, then the cards by area (their ids), so the
// cards of a row always share their top and bottom edges. 3 columns from 900px (values on
// the left, mission and vision on the right), 2 from 600px (mission and vision in their
// own row), 1 below.
const GRID =
  "grid grid-cols-1 gap-4 [grid-template-areas:'title'_'child'_'dignity'_'compassion'_'responsibility'_'mission'_'vision'] " +
  "min-[600px]:grid-cols-2 min-[600px]:gap-5 min-[600px]:[grid-template-areas:'title_title'_'child_dignity'_'compassion_responsibility'_'mission_vision'] " +
  "min-[900px]:grid-cols-3 min-[900px]:[grid-template-areas:'title_title_title'_'child_dignity_mission'_'compassion_responsibility_vision']";

export function ValuesSection() {
  const t = useTranslations('home.values');

  return (
    <Section aria-labelledby="values-title" contained id="values">
      <div className={GRID}>
        <h2
          className="mb-3 font-heading text-[30px] leading-[1.02] font-black tracking-[1.2px] text-brand-blue [grid-area:title] min-[600px]:text-[38px]"
          id="values-title"
        >
          {t('title')}
        </h2>

        {VALUES.map((value) => (
          <ValueCard
            accent={value.accent}
            area={value.id}
            key={value.id}
            text={t(`items.${value.id}.description`)}
            title={t(`items.${value.id}.title`)}
          />
        ))}
      </div>
    </Section>
  );
}
