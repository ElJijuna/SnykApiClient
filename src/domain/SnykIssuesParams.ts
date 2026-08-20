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
  'scan_item.id'?: string;
  /** Filter by scan item type */
  'scan_item.type'?: 'project' | 'environment';
  /** Filter by issue type */
  type?: 'package_vulnerability' | 'license' | 'cloud' | 'code' | 'custom' | 'config' | 'secrets';
  /** Filter by one or more workflow statuses */
  status?: readonly SnykIssueStatus[];
  /** Filter by one or more effective severity levels */
  effective_severity_level?: readonly SnykIssueSeverity[];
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
  /** Include Snyk Code data flows where available */
  include_code_flows?: boolean;
}
