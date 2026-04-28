import type { SnykMemberAttributes } from './SnykMemberAttributes';

/**
 * A Snyk organization member JSON:API resource object.
 */
export interface SnykMember {
  /** Resource type — always `'member'` */
  type: 'member';
  /** Member UUID */
  id: string;
  /** Member attributes */
  attributes: SnykMemberAttributes;
}
