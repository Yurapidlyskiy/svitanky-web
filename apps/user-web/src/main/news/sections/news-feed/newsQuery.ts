import { ROUTES } from '@/shared/config/routes';
import type { NewsItem } from '@/shared/posts/types';

import { NEWS_FILTERS, type NewsFilter } from './types';

type SearchParamValue = string | string[] | undefined;

/** Search params are untrusted input — anything unknown falls back to the default tab. */
export function parseNewsFilter(value: SearchParamValue): NewsFilter {
  const candidate = Array.isArray(value) ? value[0] : value;

  return NEWS_FILTERS.find((filter) => filter === candidate) ?? 'all';
}

/**
 * Where an old link to the projects tab (`?category=projects`, `&status=…`) goes now: the
 * projects on the support page, keeping the status filter. Null for any other link.
 */
export function projectsTabRedirect(
  category: SearchParamValue,
  status: SearchParamValue
): string | null {
  const first = (value: SearchParamValue) => (Array.isArray(value) ? value[0] : value);
  if (first(category) !== 'projects') return null;

  const statusValue = first(status);
  const query = statusValue ? `?${new URLSearchParams({ status: statusValue }).toString()}` : '';

  return `${ROUTES.support}${query}#projects`;
}

export function filterNewsItems(items: NewsItem[], filter: NewsFilter): NewsItem[] {
  const filtered = filter === 'all' ? items : items.filter((item) => item.category === filter);

  return [...filtered].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export const NEWS_FEED_ID = 'news-feed';

export function buildNewsHref(filter: NewsFilter): string {
  return filter === 'all' ? '/news' : `/news?category=${filter}`;
}

export function formatNewsDate(publishedAt: string): string {
  const [year, month, day] = publishedAt.split('-');

  return `${day}.${month}.${year}`;
}
