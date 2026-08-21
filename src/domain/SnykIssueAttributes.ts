import type { SnykIssueCoordinate } from './SnykIssueCoordinate';
import type { SnykIssueProblem } from './SnykIssueProblem';
import type { SnykIssueSeverity } from './SnykIssueSeverity';
import type { SnykIssueStatus } from './SnykIssueStatus';

/**
 * Attributes of a Snyk issue resource.
 */
export interface SnykIssueAttributes {
  /** Issue title */
  title: string;
  /** Current workflow status */
  status: SnykIssueStatus;
  /**
   * Legacy severity field. Current REST responses use
   * `effective_severity_level` and may omit this property.
   */
  severity?: SnykIssueSeverity;
  /** Effective severity after policy overrides */
  effective_severity_level: SnykIssueSeverity;
  /** Whether the issue has been ignored */
  ignored: boolean;
  /** ISO 8601 creation timestamp */
  created_at: string;
  /** ISO 8601 last update timestamp */
  updated_at: string;
  /** Issue description */
  description?: string;
  /** Linked vulnerability or license problems */
  problems?: SnykIssueProblem[];
  /** Coordinates linking the issue to remediations */
  coordinates?: SnykIssueCoordinate[];
  /** Unique key for this issue within the scan item */
  key?: string;
  /** Issue class identifiers */
  classes?: Array<{
    id: string;
    type: string;
    source: string;
    url?: string;
  }>;
  /** Issue category from the REST issue model */
  type?: string;
  /** Opaque identifier for the analysis tool */
  tool?: string;
  /** SAST asset identifier */
  key_asset?: string;
  /** CVSS severity sources */
  severities?: unknown[];
  /** Resolution details */
  resolution?: Record<string, unknown>;
  /** Risk details */
  risk?: Record<string, unknown>;
  /** Exploit maturity and source details */
  exploit_details?: Record<string, unknown>;
}
