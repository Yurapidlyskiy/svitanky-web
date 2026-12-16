import type { ProjectStatus } from '@/shared/posts/types';

// The lamp left of the label: a fundraiser's yellow one breathes light, a planned
// project's blue one blinks slowly (globals.css `.lamp-glow` / `.lamp-blink`), a
// completed one is a still blue circle with a tick.
const LAMP: Record<ProjectStatus, string> = {
  active: 'lamp-glow size-2.5 bg-brand-yellow',
  completed: '-my-1 -mr-0.5 -ml-1 flex size-[18px] items-center justify-center bg-brand-blue',
  planned: 'lamp-blink size-2.5 bg-brand-blue',
};

type StatusBadgeProps = {
  label: string;
  status: ProjectStatus;
};

/**
 * A project's status: a white pill that reads on any photo, with a coloured lamp. Kept in
 * this section until the project page needs it too — then it moves to `shared/ui`.
 */
export function StatusBadge({ label, status }: StatusBadgeProps) {
  return (
    <span className="inline-flex items-center gap-2.5 rounded-full bg-white py-2 pr-[15px] pl-3 text-[13.5px] leading-[1.1] font-bold whitespace-nowrap text-ink shadow-[0_0_0_1px_var(--color-pill-ring),0_8px_18px_-10px_rgb(27_93_141/0.55)]">
      <i aria-hidden="true" className={`relative flex-none rounded-full ${LAMP[status]}`}>
        {status === 'completed' ? (
          <svg className="size-3" fill="none" viewBox="0 0 16 16">
            <path
              d="M4.5 8.3l2.3 2.3 4.7-4.9"
              stroke="white"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.2"
            />
          </svg>
        ) : null}
      </i>
      {label}
    </span>
  );
}
