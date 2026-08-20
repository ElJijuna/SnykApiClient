import type { SnykPaginationParams } from './SnykPaginationParams';

/**
 * Query parameters for listing organizations.
 *
 * `GET /rest/orgs`
 */
export interface SnykOrgsParams extends SnykPaginationParams {
  /** Filter by org slug */
  slug?: string;
  /** Filter by org name (exact match) */
  name?: string;
  /** Group ID to filter orgs belonging to that group */
  group_id?: string;
  /** Filter personal organizations */
  is_personal?: boolean;
  /** Expand the authenticated member role */
  expand?: readonly 'member_role'[];
}
