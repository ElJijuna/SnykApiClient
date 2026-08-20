import type { SnykAuditLogAttributes } from './SnykAuditLogAttributes';
/**
 * One item within the audit-log search response.
 */
export interface SnykAuditLog extends SnykAuditLogAttributes {}

/** Data payload returned by current organization/group audit-log endpoints. */
export interface SnykAuditLogSearch {
  type?: string;
  items: SnykAuditLog[];
}
