/**
 * Links object returned by the Snyk REST API (JSON:API spec).
 */
export interface SnykLinks {
  /** URL of the current page */
  self?: string;
  /** URL of the first page */
  first?: string;
  /** URL of the last page */
  last?: string;
  /** URL of the previous page */
  prev?: string;
  /** URL of the next page (cursor-based pagination) */
  next?: string;
  /** URL of a related resource */
  related?: string;
}
