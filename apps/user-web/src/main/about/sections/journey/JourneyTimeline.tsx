'use client';

import { useRef, type ReactNode } from 'react';

import { useTimelineDots } from './useTimelineDots';

type JourneyTimelineProps = {
  children: ReactNode;
};

// The rail's ends fade into the page ground.
const FADE_TOP = 'bg-linear-to-b from-canvas to-transparent';
const FADE_BOTTOM = 'bg-linear-to-t from-canvas to-transparent';

/**
 * The centre rail plus the milestone list. The accent bar is `position: sticky` with its
 * bottom edge pinned to the middle of the viewport, so the rail fills up to wherever the
 * reader is looking — in both scroll directions, with no JavaScript. `overflow-clip` on the
 * rail hides the part of the bar above the timeline (and, unlike `hidden`, keeps sticky alive).
 */
export function JourneyTimeline({ children }: JourneyTimelineProps) {
  const listRef = useRef<HTMLOListElement>(null);

  useTimelineDots({ listRef });

  return (
    <div className="relative mx-auto mt-12 grid w-full max-w-7xl md:mt-18 lg:mt-20">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 flex w-8 flex-col items-center overflow-clip md:left-1/2 md:-translate-x-1/2"
      >
        <div className={`absolute top-0 z-10 h-16 w-1 ${FADE_TOP}`} />
        <div className="sticky top-0 -mt-[50vh] h-[50vh] w-[3px] shrink-0 bg-brand-amber-strong" />
        <div className="h-full w-[3px] bg-[#d9dadb]" />
        <div className={`absolute bottom-0 z-10 h-16 w-1 ${FADE_BOTTOM}`} />
      </div>

      <ol className="relative grid gap-12 md:gap-20" ref={listRef}>
        {children}
      </ol>
    </div>
  );
}
