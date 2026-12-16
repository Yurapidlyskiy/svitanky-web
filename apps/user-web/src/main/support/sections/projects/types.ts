import type { ProjectStatus } from '@/shared/posts/types';

/** The status tabs above the list: one per status, plus everything at once. */
export type ProjectFilter = 'all' | ProjectStatus;
