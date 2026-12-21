import { useTranslations } from 'next-intl';

import { Section } from '@/shared/ui';

import { VIDEO_ID } from './content';
import { YouTubePlayer } from './YouTubePlayer';

/**
 * The foundation's film, between "what awaits" and the FAQ. Its padding keeps it at the
 * page's section gap from both (132 / 108 / 94px), as from the intro to "what awaits".
 */
export function VideoSection() {
  const t = useTranslations('camps.video');

  return (
    <Section
      aria-label={t('label')}
      className="pt-3.5 pb-[78px] min-[640px]:pt-3 min-[640px]:pb-[92px] min-[1100px]:pb-[116px]"
      contained
    >
      <div className="w-full rounded-[36px] bg-white p-4 pb-8 pr-8 shadow-sm sm:p-8 sm:pb-10 sm:pr-10">
        <YouTubePlayer
          playLabel={t('play', { title: t('title') })}
          title={t('title')}
          videoId={VIDEO_ID}
        />
      </div>
    </Section>
  );
}
