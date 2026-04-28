import type { SnykResourceRef } from './SnykResourceRef';

/**
 * Relationships of a Snyk audit log entry.
 */
export interface SnykAuditLogRelationships {
  /** The user who performed the action */
  user?: { data: SnykResourceRef };
}
