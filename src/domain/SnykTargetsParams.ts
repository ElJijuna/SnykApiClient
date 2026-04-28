import type { SnykPaginationParams } from './SnykPaginationParams';

/**
 * Query parameters for listing targets within an organization.
 *
 * `GET /rest/orgs/{org_id}/targets`
 */
export interface SnykTargetsParams extends SnykPaginationParams {
  /** Filter by display name (exact match) */
  display_name?: string;
  /** Filter by repository URL */
  url?: string;
  /** Filter by whether the target is private */
  is_private?: boolean;
  /** Filter targets created at or after this ISO 8601 timestamp */
  created_gte?: string;
  /** Filter targets created at or before this ISO 8601 timestamp */
  created_lte?: string;
  /** Exclude targets with no projects */
  exclude_empty?: boolean;
  /** Filter by remote URL */
  remoteUrl?: string;
}
