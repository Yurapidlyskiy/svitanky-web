import { useTranslations } from 'next-intl';
import Image from 'next/image';

import type { DirectionFocalPoint } from '@/shared/config/directions';

import { SunriseLink } from './SunriseLink';

type DirectionCardProps = {
  description: string;
  href: string;
  image: { src: string; alt: string };
  imageFocalPoint?: DirectionFocalPoint;
  imageSide?: 'left' | 'right';
  title: string;
};

// From 900px the photo and the copy sit side by side, the photo's column the wider one,
// on the side `imageSide` asks for; below, the photo is always on top.
const COLUMNS = {
  left: 'min-[900px]:grid-cols-[1.15fr_1fr]',
  right: 'min-[900px]:grid-cols-[1fr_1.15fr]',
};

/**
 * A direction: photo and copy, no gap between them. The card clips its corners; the
 * "more" button sits 48px+ from any edge, so its rays (~13px past the pill) stay whole.
 */
export function DirectionCard({
  description,
  href,
  image,
  imageFocalPoint = 'center',
  imageSide = 'left',
  title,
}: DirectionCardProps) {
  const t = useTranslations('common.directions');

  return (
    <article
      className={`grid min-h-[360px] overflow-hidden rounded-[24px] bg-white shadow-card ${COLUMNS[imageSide]}`}
    >
      <div
        className={`relative aspect-[16/10] min-[900px]:aspect-auto ${imageSide === 'right' ? 'min-[900px]:order-2' : ''}`}
      >
        <Image
          alt={image.alt}
          className={`object-cover ${imageFocalPoint === 'upper' ? 'object-[center_34%]' : 'object-center'}`}
          fill
          sizes="(max-width: 899px) 100vw, 660px"
          src={image.src}
        />
      </div>

      <div className="flex flex-col justify-center gap-4 px-6 py-7 min-[600px]:px-14 min-[600px]:py-12">
        <h3 className="text-2xl leading-[1.15] font-extrabold text-brand-blue min-[600px]:text-[30px]">
          {title}
        </h3>
        <p className="max-w-[440px] text-base leading-[1.65] text-ink-muted min-[600px]:text-[17px]">
          {description}
        </p>
        <SunriseLink
          ariaLabel={t('moreLabel', { title })}
          className="mt-2 self-start"
          href={href}
          label={t('more')}
        />
      </div>
    </article>
  );
}
