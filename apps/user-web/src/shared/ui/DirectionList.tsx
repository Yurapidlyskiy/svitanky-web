import { useTranslations } from 'next-intl';

import { DIRECTIONS } from '@/shared/config/directions';

import { DirectionCard } from './DirectionCard';

type DirectionListProps = {
  className?: string;
  /** Load the first photo eagerly — only when the list is near the top of the page. */
  priorityFirst?: boolean;
};

/** The three direction cards, photos alternating sides. */
export function DirectionList({ className = '', priorityFirst = false }: DirectionListProps) {
  const t = useTranslations('common.directions');

  return (
    <div className={`flex flex-col gap-8 lg:gap-10 ${className}`}>
      {DIRECTIONS.map(({ id, image, ...direction }, index) => (
        <DirectionCard
          key={id}
          {...direction}
          description={t(`items.${id}.description`)}
          image={{ alt: t(`items.${id}.imageAlt`), src: image }}
          imageSide={index % 2 === 0 ? 'left' : 'right'}
          priority={priorityFirst && index === 0}
          title={t(`items.${id}.title`)}
        />
      ))}
    </div>
  );
}
