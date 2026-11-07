import { useTranslations } from 'next-intl';

import { Section } from '@/shared/ui';

import { GalleryCoverflow } from './GalleryCoverflow';

export function GallerySection() {
  const t = useTranslations('home.gallery');

  return (
    <Section
      aria-label={t('label')}
      aria-roledescription="carousel"
      className="overflow-x-clip py-4"
      contained
      id="gallery"
    >
      <GalleryCoverflow />
    </Section>
  );
}
