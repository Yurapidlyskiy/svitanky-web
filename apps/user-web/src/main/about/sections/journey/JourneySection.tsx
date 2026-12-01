import { useTranslations } from 'next-intl';

import { Section, SectionHeading } from '@/shared/ui';

import { JOURNEY_MILESTONES } from './content';
import { JourneyRow } from './JourneyRow';
import { JourneyTimeline } from './JourneyTimeline';
import type { JourneyMilestone } from './types';

export function JourneySection() {
  const t = useTranslations('about.journey');

  const milestones: JourneyMilestone[] = JOURNEY_MILESTONES.map((milestone) => {
    const key = `milestones.${milestone.id}` as const;

    return {
      image:
        'image' in milestone
          ? { alt: t(`${key}.imageAlt` as never), src: milestone.image }
          : undefined,
      isCurrent: 'isCurrent' in milestone,
      story: Array.from({ length: milestone.storyParagraphs }, (_, index) =>
        t(`${key}.story.p${index + 1}` as never)
      ),
      summary: t(`${key}.summary`),
      title: t(`${key}.title`),
      year: t(`${key}.year`),
    };
  });

  return (
    <Section
      aria-label={t('title')}
      className="overflow-x-clip pb-20 pt-8 md:pb-28 lg:pt-12"
      id="journey"
    >
      <SectionHeading lede={t('lede')} tone="navy">
        {t('title')}
      </SectionHeading>

      <JourneyTimeline>
        {milestones.map((milestone, index) => (
          <JourneyRow
            key={milestone.year}
            milestone={milestone}
            side={index % 2 === 0 ? 'right' : 'left'}
          />
        ))}
      </JourneyTimeline>
    </Section>
  );
}
