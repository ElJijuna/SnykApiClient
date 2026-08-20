/**
 * A suggested remedy for a Snyk issue.
 */
export interface SnykIssueRemedy {
  /** Remedy type (e.g. `'indeterminate'`, `'manual'`) */
  type: string;
  /** Human-readable description of the remedy */
  description?: string;
  correlation_id?: string;
  meta?: {
    schema_version: string;
    data: Record<string, unknown>;
  };
  /** @deprecated Current REST responses use `meta.data`. */
  details?: Record<string, unknown>;
}
