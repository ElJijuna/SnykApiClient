import type { SnykPaginationParams } from './SnykPaginationParams';

export type SnykMembershipSortOrder = 'ASC' | 'DESC';

/** Query parameters shared by organization and group memberships. */
export interface SnykMembershipsParams extends SnykPaginationParams {
  sort_by?: 'username' | 'user_display_name' | 'email' | 'login_method' | 'role_name';
  sort_order?: SnykMembershipSortOrder;
  email?: string;
  user_id?: string;
  username?: string;
  role_name?: string;
}

/** Query parameters for group memberships. */
export interface SnykGroupMembershipsParams extends SnykMembershipsParams {
  include_group_membership_count?: boolean;
}
