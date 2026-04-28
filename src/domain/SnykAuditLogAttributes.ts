/**
 * Attributes of a Snyk audit log entry.
 */
export interface SnykAuditLogAttributes {
  /** ISO 8601 timestamp of the event */
  created: string;
  /** Event name (e.g. `'org.user.add'`, `'project.delete'`) */
  event: string;
  /** Additional event payload */
  content: Record<string, unknown>;
}
