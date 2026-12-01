import { Reveal } from '@/shared/ui';

import { JourneyCard } from './JourneyCard';
import { JourneyPhoto } from './JourneyPhoto';
import type { JourneyMilestone, JourneySide } from './types';

type JourneyRowProps = {
  milestone: JourneyMilestone;
  /** Which side of the centre rail the card sits on from `md` up. Below `md` it is always right. */
  side: JourneySide;
};

// The dot's colour is driven by `useTimelineDots` through `--dot-fill` (0 → idle, 1 → accent).
const DOT_STYLE = {
  backgroundColor:
    'color-mix(in srgb, var(--color-brand-amber-strong) calc(var(--dot-fill, 0) * 100%), #dde8e9)',
} as const;

// Cards slide in from their own side of the rail, photos from the opposite one.
const SLIDE = { left: 'reveal-from-left', right: 'reveal-from-right' } as const;
const OPPOSITE = { left: 'right', right: 'left' } as const;

/** One milestone: the dot on the rail, the card on one side and its photo on the other. */
export function JourneyRow({ milestone, side }: JourneyRowProps) {
  const cardColumn = side === 'left' ? 'md:col-start-1' : 'md:col-start-3';
  const photoColumn = side === 'left' ? 'md:col-start-3' : 'md:col-start-1';

  return (
    <li className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-6 md:grid-cols-[1fr_max-content_1fr] md:gap-x-8 lg:gap-x-12">
      <div className="relative z-10 flex w-8 justify-center md:col-start-2 md:row-start-1">
        <span
          aria-hidden="true"
          className="mt-9 size-[0.9375rem] rounded-full shadow-[0_0_0_8px_var(--color-canvas)] transition-[background-color] duration-200 ease-out md:mt-12"
          data-timeline-dot=""
          style={DOT_STYLE}
        />
      </div>

      <Reveal className={`relative z-20 md:row-start-1 ${cardColumn} ${SLIDE[side]}`}>
        <JourneyCard milestone={milestone} />
      </Reveal>

      {milestone.image ? (
        <Reveal
          className={`col-start-2 md:row-start-1 ${photoColumn} ${SLIDE[OPPOSITE[side]]}`}
          delayMs={150}
        >
          <JourneyPhoto alt={milestone.image.alt} side={side} src={milestone.image.src} />
        </Reveal>
      ) : null}
    </li>
  );
}
