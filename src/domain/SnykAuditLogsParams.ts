import type { SnykPaginationParams } from './SnykPaginationParams';

/**
 * Query parameters for listing audit log entries.
 *
 * `GET /rest/orgs/{org_id}/audit_logs/search`
 * `GET /rest/groups/{group_id}/audit_logs/search`
 */
export interface SnykAuditLogsParams extends SnykPaginationParams {
  /** Filter by event name (e.g. `'org.user.add'`) */
  event?: string;
  /** Exclude entries matching this event name */
  exclude_event?: string;
  /** Filter entries from this ISO 8601 timestamp (inclusive) */
  from?: string;
  /** Filter entries up to this ISO 8601 timestamp (inclusive) */
  to?: string;
  /** Filter by the user ID who performed the action */
  user_id?: string;
  /** Filter by project ID involved in the event */
  project_id?: string;
}
