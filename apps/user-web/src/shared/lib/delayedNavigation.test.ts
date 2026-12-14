import { describe, expect, it } from 'vitest';

import { shouldAnimateClick } from './delayedNavigation';

const PLAIN = { altKey: false, button: 0, ctrlKey: false, metaKey: false, shiftKey: false };

describe('shouldAnimateClick', () => {
  it('animates a plain primary click', () => {
    expect(shouldAnimateClick(PLAIN, false)).toBe(true);
  });

  it.each(['altKey', 'ctrlKey', 'metaKey', 'shiftKey'] as const)(
    'leaves a click with %s to the browser',
    (key) => {
      expect(shouldAnimateClick({ ...PLAIN, [key]: true }, false)).toBe(false);
    }
  );

  it('leaves a middle or right click to the browser', () => {
    expect(shouldAnimateClick({ ...PLAIN, button: 1 }, false)).toBe(false);
    expect(shouldAnimateClick({ ...PLAIN, button: 2 }, false)).toBe(false);
  });

  it('navigates at once when the visitor asked for reduced motion', () => {
    expect(shouldAnimateClick(PLAIN, true)).toBe(false);
  });
});
