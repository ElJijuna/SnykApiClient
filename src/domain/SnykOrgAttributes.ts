/**
 * Attributes of a Snyk organization resource.
 */
export interface SnykOrgAttributes {
  /** Organization display name */
  name: string;
  /** URL-safe identifier */
  slug: string;
  /** Whether this org belongs to a personal account */
  is_personal: boolean;
  /** ISO 8601 creation timestamp */
  created: string;
}
