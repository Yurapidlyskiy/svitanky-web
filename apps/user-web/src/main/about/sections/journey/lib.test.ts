import { describe, expect, it } from 'vitest';

import { dotFill } from './lib';

const viewportHeight = 1000;
const height = 16;

describe('dotFill', () => {
  it('is idle while the dot is in the lower part of the viewport', () => {
    expect(dotFill({ height, top: 900, viewportHeight })).toBe(0);
    expect(dotFill({ height, top: 1200, viewportHeight })).toBe(0);
  });

  it('is fully lit once the dot reaches the middle of the viewport', () => {
    expect(dotFill({ height, top: 492, viewportHeight })).toBe(1);
    expect(dotFill({ height, top: -300, viewportHeight })).toBe(1);
  });

  it('blends in just below the middle', () => {
    const fill = dotFill({ height, top: 520, viewportHeight });

    expect(fill).toBeGreaterThan(0);
    expect(fill).toBeLessThan(1);
  });
});
