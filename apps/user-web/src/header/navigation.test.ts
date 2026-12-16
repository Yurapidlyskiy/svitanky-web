import { describe, expect, it } from 'vitest';

import { isActiveNavigationItem } from './navigation';

describe('isActiveNavigationItem', () => {
  it('marks the item of the current page', () => {
    expect(isActiveNavigationItem('/about', '/about')).toBe(true);
  });

  it('marks the item of a subpage', () => {
    expect(isActiveNavigationItem('/activities/camps', '/activities')).toBe(true);
  });

  it('leaves other pages unmarked, including ones sharing a prefix', () => {
    expect(isActiveNavigationItem('/', '/about')).toBe(false);
    expect(isActiveNavigationItem('/news', '/about')).toBe(false);
    expect(isActiveNavigationItem('/about-us', '/about')).toBe(false);
  });
});
