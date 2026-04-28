import type { SnykIssueSeverity } from './SnykIssueSeverity';
import type { SnykIssueStatus } from './SnykIssueStatus';
import type { SnykIssueProblem } from './SnykIssueProblem';
import type { SnykIssueCoordinate } from './SnykIssueCoordinate';

/**
 * Attributes of a Snyk issue resource.
 */
export interface SnykIssueAttributes {
  /** Issue title */
  title: string;
  /** Current workflow status */
  status: SnykIssueStatus;
  /** Assigned severity level */
  severity: SnykIssueSeverity;
  /** Effective severity (may differ from `severity` after policy overrides) */
  effective_severity_level?: SnykIssueSeverity;
  /** Whether the issue has been ignored */
  ignored: boolean;
  /** ISO 8601 creation timestamp */
  created_at: string;
  /** ISO 8601 last update timestamp */
  updated_at: string;
  /** Issue description */
  description?: string;
  /** Linked vulnerability or license problems */
  problems: SnykIssueProblem[];
  /** Coordinates linking the issue to remediations */
  coordinates?: SnykIssueCoordinate[];
  /** Unique key for this issue within the scan item */
  key?: string;
  /** Issue class identifiers */
  classes?: Array<{ id: string; type: string }>;
}
