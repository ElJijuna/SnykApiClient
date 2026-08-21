import type { SnykMemberRole } from './SnykMemberRole';
import type { SnykPaginationParams } from './SnykPaginationParams';

/**
 * Query parameters for listing members within an organization.
 *
 * `GET /rest/orgs/{org_id}/members`
 */
export interface SnykMembersParams extends SnykPaginationParams {
  /** Filter by member role */
  role?: SnykMemberRole;
}
