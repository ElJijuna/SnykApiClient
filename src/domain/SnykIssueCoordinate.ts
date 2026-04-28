import type { SnykIssueRemedy } from './SnykIssueRemedy';

/**
 * A coordinate linking an issue to its remedies and representations.
 */
export interface SnykIssueCoordinate {
  /** Suggested remedies for this coordinate */
  remedies?: SnykIssueRemedy[];
  /** Dependency or path representations */
  representations?: Record<string, unknown>[];
}
