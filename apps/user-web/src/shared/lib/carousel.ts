/** Signed distance of slide `index` from `active`, the short way round a looping carousel. */
export function loopDistance(index: number, active: number, count: number) {
  let diff = index - active;
  if (diff > count / 2) diff -= count;
  if (diff < -count / 2) diff += count;
  return diff;
}
