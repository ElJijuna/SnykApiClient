/**
 * Attributes of a Snyk group resource.
 */
export interface SnykGroupAttributes {
  /** Group display name */
  name: string;
  /** ISO 8601 creation timestamp */
  created_at: string;
  /** ISO 8601 last-update timestamp */
  updated_at: string;
  /** Canonical group slug */
  slug?: string;
  avatar_url?: string;
  logo_url?: string;
}
