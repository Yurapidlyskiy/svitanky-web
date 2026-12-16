import { useTranslations } from 'next-intl';
import Image from 'next/image';

import type { Project } from '@/shared/posts/types';

import { PLACEHOLDER_SUN } from './content';
import { ProjectActions } from './ProjectActions';
import { ProjectProgress } from './ProjectProgress';
import { StatusBadge } from './StatusBadge';

const MEDIA_HEIGHT = 'h-[220px] min-[600px]:h-[300px]';

// A soft hover: the card rises 4px and its shadow deepens over half a second, easing out
// slowly; the photo zooms in a touch. Only the shadow changes with reduced motion.
const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)]';
const CARD =
  `group flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_0_0_1px_var(--color-pill-ring),0_24px_48px_-32px_rgb(27_93_141/0.35)] transition-[translate,box-shadow] duration-500 ${EASE} ` +
  'hover:shadow-[0_0_0_1px_var(--color-pill-shadow),0_30px_56px_-30px_rgb(27_93_141/0.45)] motion-safe:hover:-translate-y-1';
const PHOTO = `object-cover transition-[scale] duration-700 ${EASE} motion-safe:group-hover:scale-[1.04]`;

type ProjectCardProps = {
  project: Project;
};

/** Photo (or a sun placeholder) with the status on it; title, text, progress, actions. */
export function ProjectCard({ project }: ProjectCardProps) {
  const t = useTranslations('support.projects');

  return (
    <article className={CARD}>
      <div className={`relative overflow-hidden ${MEDIA_HEIGHT}`}>
        {project.image.src ? (
          // The title names the project, so the photo is decorative.
          <Image
            alt=""
            className={PHOTO}
            fill
            sizes="(max-width: 900px) 100vw, 600px"
            src={project.image.src}
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex size-full items-center justify-center bg-[linear-gradient(135deg,var(--color-brand-sky-wash)_0%,var(--color-brand-yellow-wash)_100%)]"
          >
            <Image alt="" className="h-auto w-[150px] opacity-55" src={PLACEHOLDER_SUN} />
          </div>
        )}

        <div className="absolute top-5 left-5">
          <StatusBadge label={t(`status.${project.status}`)} status={project.status} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3.5 px-5 pt-6 pb-6 min-[600px]:px-8 min-[600px]:pt-7 min-[600px]:pb-8">
        <h3 className="text-xl font-black text-brand-blue min-[600px]:text-2xl">{project.title}</h3>
        <p className="text-base leading-[1.6] text-ink-muted">{project.description}</p>

        <div className="mt-auto flex flex-col gap-5 pt-2">
          <ProjectProgress project={project} />
          <ProjectActions project={project} />
        </div>
      </div>
    </article>
  );
}
