import { describe, expect, it } from 'vitest';

import { loopDistance } from './carousel';

describe('loopDistance', () => {
  it('measures plain distances inside the loop', () => {
    expect(loopDistance(2, 2, 5)).toBe(0);
    expect(loopDistance(3, 2, 5)).toBe(1);
    expect(loopDistance(1, 2, 5)).toBe(-1);
  });

  it('wraps the long way round to the short one', () => {
    expect(loopDistance(0, 4, 5)).toBe(1);
    expect(loopDistance(4, 0, 5)).toBe(-1);
    expect(loopDistance(3, 0, 5)).toBe(-2);
  });

  it('keeps every distance within half the loop', () => {
    for (let active = 0; active < 4; active++) {
      const distances = [0, 1, 2, 3].map((index) => loopDistance(index, active, 4));
      expect(new Set(distances).size).toBe(4);
      distances.forEach((distance) => expect(Math.abs(distance)).toBeLessThanOrEqual(2));
    }
  });
});
