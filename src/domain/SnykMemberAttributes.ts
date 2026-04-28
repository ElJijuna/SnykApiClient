import type { SnykMemberRole } from './SnykMemberRole';

/**
 * Attributes of a Snyk organization member.
 */
export interface SnykMemberAttributes {
  /** Member email address */
  email: string;
  /** Full display name */
  name: string;
  /** Username */
  username: string;
  /** Role within the organization */
  role: SnykMemberRole;
  /** ISO 8601 timestamp when the membership was created */
  created: string;
}
