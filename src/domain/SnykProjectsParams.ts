import type { SnykPaginationParams } from './SnykPaginationParams';
import type { SnykProjectBusinessCriticality } from './SnykProjectBusinessCriticality';
import type { SnykProjectLifecycle } from './SnykProjectLifecycle';
import type { SnykProjectEnvironment } from './SnykProjectEnvironment';

/**
 * Query parameters for listing projects within an organization.
 *
 * `GET /rest/orgs/{org_id}/projects`
 */
export interface SnykProjectsParams extends SnykPaginationParams {
  /** Filter by one or more target IDs */
  target_id?: readonly string[];
  /** Filter by target file path */
  target_file?: string;
  /** Filter by branch / tag reference */
  target_reference?: string;
  /** Filter by the target runtime */
  target_runtime?: string;
  /** Request only the collection count */
  meta_count?: 'only';
  /** Filter by project IDs */
  ids?: readonly string[];
  /** Filter by exact project names */
  names?: readonly string[];
  /** Filter by project name prefixes */
  names_start_with?: readonly string[];
  /** Filter by project origins */
  origins?: readonly string[];
  /** Filter by project types (for example `npm` or `maven`) */
  types?: readonly string[];
  /** Expand related resources in the response */
  expand?: readonly 'target'[];
  /** Include latest issue counts in resource metadata */
  'meta.latest_issue_counts'?: boolean;
  /** Include latest dependency total in resource metadata */
  'meta.latest_dependency_total'?: boolean;
  /** Filter CLI-monitored projects before this ISO timestamp */
  cli_monitored_before?: string;
  /** Filter CLI-monitored projects after this ISO timestamp */
  cli_monitored_after?: string;
  /** Filter by importing user public IDs */
  importing_user_public_id?: readonly string[];
  /** Filter by tags encoded as `key:value` */
  tags?: readonly string[];
  /** Filter by all provided business criticality values */
  business_criticality?: readonly SnykProjectBusinessCriticality[];
  /** Filter by all provided environments */
  environment?: readonly SnykProjectEnvironment[];
  /** Filter by all provided lifecycle stages */
  lifecycle?: readonly SnykProjectLifecycle[];
}
