import type { SnykResourceRef } from './SnykResourceRef';

/**
 * Relationships of a Snyk project resource.
 */
export interface SnykProjectRelationships {
  /** The target this project belongs to */
  target?: { data: SnykResourceRef };
  /** The organization this project belongs to */
  organization?: { data: SnykResourceRef };
  /** User who imported the project */
  importer?: { data: SnykResourceRef };
  /** Project owner */
  owner?: { data: SnykResourceRef };
}
