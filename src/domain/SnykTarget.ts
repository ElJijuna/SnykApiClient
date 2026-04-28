import type { SnykTargetAttributes } from './SnykTargetAttributes';

/**
 * A Snyk target JSON:API resource object.
 *
 * Targets represent monitored repositories or locations.
 */
export interface SnykTarget {
  /** Resource type — always `'target'` */
  type: 'target';
  /** Target UUID */
  id: string;
  /** Target attributes */
  attributes: SnykTargetAttributes;
}
