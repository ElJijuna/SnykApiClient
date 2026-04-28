import type { SnykPaginationParams } from './SnykPaginationParams';
import type { SnykMemberRole } from './SnykMemberRole';

/**
 * Query parameters for listing members within an organization.
 *
 * `GET /rest/orgs/{org_id}/members`
 */
export interface SnykMembersParams extends SnykPaginationParams {
  /** Filter by member role */
  role?: SnykMemberRole;
}
