/**
 * Links object returned by the Snyk REST API (JSON:API spec).
 */
export interface SnykLinkObject {
  href: string;
  meta?: Record<string, unknown>;
}

export type SnykLink = string | SnykLinkObject;

export interface SnykLinks {
  /** URL of the current page */
  self?: SnykLink;
  /** URL of the first page */
  first?: SnykLink;
  /** URL of the last page */
  last?: SnykLink;
  /** URL of the previous page */
  prev?: SnykLink;
  /** URL of the next page (cursor-based pagination) */
  next?: SnykLink;
  /** URL of a related resource */
  related?: SnykLink;
}
