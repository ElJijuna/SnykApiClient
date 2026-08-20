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
  created_at?: string;
  /** ISO 8601 last-update timestamp */
  updated_at?: string;
  /** Parent group UUID */
  group_id?: string;
  /** Whether non-members can request access */
  access_requests_enabled?: boolean;
}
