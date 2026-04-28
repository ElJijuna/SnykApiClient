import type { SnykResourceRef } from './SnykResourceRef';

/**
 * Relationships of a Snyk project resource.
 */
export interface SnykProjectRelationships {
  /** The target this project belongs to */
  target?: { data: SnykResourceRef };
  /** The organization this project belongs to */
  org?: { data: SnykResourceRef };
}
