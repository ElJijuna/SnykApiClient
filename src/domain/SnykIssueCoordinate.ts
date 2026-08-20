import type { SnykIssueRemedy } from './SnykIssueRemedy';

/**
 * A coordinate linking an issue to its remedies and representations.
 */
export interface SnykIssueCoordinate {
  /** Suggested remedies for this coordinate */
  remedies?: SnykIssueRemedy[];
  /** Dependency or path representations */
  representations?: Record<string, unknown>[];
  /** Coordinate state in the latest scan */
  state?: 'open' | 'resolved';
  created_at?: string;
  updated_at?: string;
  last_introduced_at?: string;
  last_resolved_at?: string;
  last_resolved_details?: string;
  reachability?: 'function' | 'package' | 'no-info' | 'not-applicable';
  is_fixable_manually?: boolean;
  is_fixable_snyk?: boolean;
  is_fixable_upstream?: boolean;
  is_patchable?: boolean;
  is_pinnable?: boolean;
  is_upgradeable?: boolean;
  code_flows?: Record<string, unknown>[];
  code_flows_omitted?: boolean;
}
