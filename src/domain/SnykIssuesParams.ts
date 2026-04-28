import type { SnykPaginationParams } from './SnykPaginationParams';
import type { SnykIssueSeverity } from './SnykIssueSeverity';
import type { SnykIssueStatus } from './SnykIssueStatus';

/**
 * Query parameters for listing issues within an organization.
 *
 * `GET /rest/orgs/{org_id}/issues`
 */
export interface SnykIssuesParams extends SnykPaginationParams {
  /** Filter by scan item (project) ID */
  scan_item_id?: string;
  /** Filter by scan item type (e.g. `'project'`) */
  scan_item_type?: string;
  /** Filter by issue type (e.g. `'vuln'`, `'license'`) */
  type?: string;
  /** Filter by workflow status */
  status?: SnykIssueStatus;
  /** Filter by severity level */
  severity?: SnykIssueSeverity;
  /** Filter by ignored state */
  ignored?: boolean;
  /** Filter issues created at or after this ISO 8601 timestamp */
  created_after?: string;
  /** Filter issues created at or before this ISO 8601 timestamp */
  created_before?: string;
  /** Filter issues updated at or after this ISO 8601 timestamp */
  updated_after?: string;
  /** Filter issues updated at or before this ISO 8601 timestamp */
  updated_before?: string;
}
