import type { SnykOrgAttributes } from './SnykOrgAttributes';

/**
 * A Snyk organization JSON:API resource object.
 */
export interface SnykOrg {
  /** Resource type — always `'org'` */
  type: 'org';
  /** Organization UUID */
  id: string;
  /** Organization attributes */
  attributes: SnykOrgAttributes;
}
