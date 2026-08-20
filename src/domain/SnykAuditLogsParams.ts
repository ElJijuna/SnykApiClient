/**
 * Query parameters for listing audit log entries.
 *
 * `GET /rest/orgs/{org_id}/audit_logs/search`
 * `GET /rest/groups/{group_id}/audit_logs/search`
 */
export interface SnykAuditLogsParams {
  /** Cursor returned by the preceding audit-log response */
  cursor?: string;
  /** Filter entries from this ISO 8601 timestamp (inclusive) */
  from?: string;
  /** Filter entries up to this ISO 8601 timestamp (inclusive) */
  to?: string;
  /** Filter by the user ID who performed the action */
  user_id?: string;
  /** Filter by project ID involved in the event */
  project_id?: string;
  /** Maximum number of entries to return */
  size?: number;
  /** Sort order */
  sort_order?: 'ASC' | 'DESC';
  /** Filter by event names */
  events?: readonly string[];
  /** Exclude matching event names */
  exclude_events?: readonly string[];
}
