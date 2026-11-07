'use client';

import { useCallback, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';

type UseCarouselDragOptions = {
  /** Number of slides; navigation wraps around. */
  count: number;
  /** Share of one slide unit the pointer must travel to switch slides. */
  triggerRatio?: number;
};

/**
 * Active-slide state plus pointer dragging for a looping carousel.
 * `unitRef` marks the element whose width is one slide step.
 */
export function useCarouselDrag({ count, triggerRatio = 0.15 }: UseCarouselDragOptions) {
  const [active, setActive] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [unit, setUnit] = useState(1);
  const unitRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const dragOffsetRef = useRef(0);

  const getUnit = useCallback(() => unitRef.current?.clientWidth || 1, []);

  const move = useCallback(
    (direction: 1 | -1) => setActive((current) => (current + direction + count) % count),
    [count]
  );

  const onPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStartX.current = event.clientX;
    setUnit(getUnit());
    setIsDragging(true);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (dragStartX.current === null) return;
    dragOffsetRef.current = event.clientX - dragStartX.current;
    setDragOffset(dragOffsetRef.current);
  };

  const onPointerEnd = () => {
    if (dragStartX.current === null) return;
    const progress = dragOffsetRef.current / getUnit();

    if (progress <= -triggerRatio) move(1);
    if (progress >= triggerRatio) move(-1);

    dragStartX.current = null;
    dragOffsetRef.current = 0;
    setDragOffset(0);
    setIsDragging(false);
  };

  return {
    active,
    setActive,
    move,
    isDragging,
    /** Current drag distance in slide units (negative = towards the next slide). */
    dragProgress: dragOffset / unit,
    unitRef,
    handlers: {
      onPointerCancel: onPointerEnd,
      onPointerDown,
      onPointerMove,
      onPointerUp: onPointerEnd,
    },
  };
}
