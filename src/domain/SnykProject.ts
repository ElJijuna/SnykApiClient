import type { SnykProjectAttributes } from './SnykProjectAttributes';
import type { SnykProjectRelationships } from './SnykProjectRelationships';

/**
 * A Snyk project JSON:API resource object.
 */
export interface SnykProject {
  /** Resource type — always `'project'` */
  type: 'project';
  /** Project UUID */
  id: string;
  /** Project attributes */
  attributes: SnykProjectAttributes;
  /** Related resources (target, org) */
  relationships?: SnykProjectRelationships;
}
