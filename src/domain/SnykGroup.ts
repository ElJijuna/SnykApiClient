import type { SnykGroupAttributes } from './SnykGroupAttributes';

/**
 * A Snyk group JSON:API resource object.
 */
export interface SnykGroup {
  /** Resource type — always `'group'` */
  type: 'group';
  /** Group UUID */
  id: string;
  /** Group attributes */
  attributes: SnykGroupAttributes;
}
