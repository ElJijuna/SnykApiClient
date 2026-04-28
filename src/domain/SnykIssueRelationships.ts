import type { SnykResourceRef } from './SnykResourceRef';

/**
 * Relationships of a Snyk issue resource.
 */
export interface SnykIssueRelationships {
  /** The organization this issue belongs to */
  organization?: { data: SnykResourceRef };
  /** The scan item (project) this issue was found in */
  scan_item?: { data: SnykResourceRef & { attributes?: { type: string } } };
}
