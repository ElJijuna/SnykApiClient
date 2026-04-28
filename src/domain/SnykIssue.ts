import type { SnykIssueAttributes } from './SnykIssueAttributes';
import type { SnykIssueRelationships } from './SnykIssueRelationships';

/**
 * A Snyk issue JSON:API resource object.
 */
export interface SnykIssue {
  /** Resource type — always `'issue'` */
  type: 'issue';
  /** Issue UUID */
  id: string;
  /** Issue attributes */
  attributes: SnykIssueAttributes;
  /** Related resources (organization, scan item) */
  relationships?: SnykIssueRelationships;
}
