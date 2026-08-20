import type { SnykPaginationParams } from './SnykPaginationParams';

/** Query parameters for organizations belonging to a group. */
export interface SnykGroupOrgsParams extends SnykPaginationParams {
  name?: string;
  slug?: string;
  expand?: 'count';
}
