/**
 * A suggested remedy for a Snyk issue.
 */
export interface SnykIssueRemedy {
  /** Remedy type (e.g. `'indeterminate'`, `'manual'`) */
  type: string;
  /** Human-readable description of the remedy */
  description: string;
  /** Additional remedy details */
  details?: Record<string, unknown>;
}
