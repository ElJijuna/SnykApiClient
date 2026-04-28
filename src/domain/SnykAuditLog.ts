import type { SnykAuditLogAttributes } from './SnykAuditLogAttributes';
import type { SnykAuditLogRelationships } from './SnykAuditLogRelationships';

/**
 * A Snyk audit log entry JSON:API resource object.
 */
export interface SnykAuditLog {
  /** Resource type — always `'audit_log_search_result'` */
  type: 'audit_log_search_result';
  /** Audit log entry UUID */
  id: string;
  /** Audit log attributes */
  attributes: SnykAuditLogAttributes;
  /** Related resources (user) */
  relationships?: SnykAuditLogRelationships;
}
