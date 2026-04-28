/**
 * A vulnerability or policy problem linked to a Snyk issue.
 */
export interface SnykIssueProblem {
  /** Problem type (e.g. `'vulnerability'`, `'license'`) */
  type: string;
  /** Problem identifier (e.g. CVE or Snyk ID) */
  id: string;
  /** Data source (e.g. `'NVD'`, `'RHSA'`) */
  source: string;
  /** URL to the advisory or problem details */
  url?: string;
  /** ISO 8601 timestamp when the vulnerability was publicly disclosed */
  disclosed_at?: string;
  /** ISO 8601 timestamp when the issue was first discovered by Snyk */
  discovered_at?: string;
  /** ISO 8601 timestamp of the last update */
  updated_at?: string;
}
