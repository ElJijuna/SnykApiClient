/**
 * A minimal JSON:API resource linkage object used in `relationships`.
 */
export interface SnykResourceRef {
  /** Resource type (e.g. `'org'`, `'project'`, `'target'`) */
  type: string;
  /** Resource UUID */
  id: string;
}
