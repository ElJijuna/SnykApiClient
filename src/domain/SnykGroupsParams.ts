import type { SnykPaginationParams } from './SnykPaginationParams';

/**
 * Query parameters for listing groups.
 *
 * `GET /rest/groups`
 */
export interface SnykGroupsParams extends SnykPaginationParams {
  /** Filter by group name (exact match) */
  name?: string;
}
