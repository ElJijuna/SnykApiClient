/**
 * Attributes of a Snyk target resource.
 */
export interface SnykTargetAttributes {
  /** Human-readable display name of the target */
  display_name: string;
  /** URL of the target repository or location */
  url: string | null;
  /** ISO 8601 creation timestamp */
  created_at?: string;
  /** Whether the target repository is private */
  is_private: boolean;
}
