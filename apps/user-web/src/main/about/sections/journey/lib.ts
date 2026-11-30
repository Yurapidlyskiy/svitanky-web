// A dot's scroll progress runs 0 → 1 from "its top meets the bottom of the viewport" to
// "its bottom leaves the top". It turns accent between these two points — 0.5 is the
// viewport's middle, where the sticky accent bar ends.
const FILL_START = 0.45;
const FILL_END = 0.5;

type DotGeometry = {
  height: number;
  /** `getBoundingClientRect().top`, in px from the top of the viewport. */
  top: number;
  viewportHeight: number;
};

/** How far a timeline dot is filled with the accent colour, 0 to 1. */
export function dotFill({ height, top, viewportHeight }: DotGeometry): number {
  const progress = (viewportHeight - top) / (viewportHeight + height);
  const fill = (progress - FILL_START) / (FILL_END - FILL_START);

  return Math.min(1, Math.max(0, fill));
}
