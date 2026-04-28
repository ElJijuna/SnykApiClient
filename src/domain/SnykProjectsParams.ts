import type { SnykPaginationParams } from './SnykPaginationParams';
import type { SnykProjectStatus } from './SnykProjectStatus';
import type { SnykProjectBusinessCriticality } from './SnykProjectBusinessCriticality';
import type { SnykProjectLifecycle } from './SnykProjectLifecycle';
import type { SnykProjectEnvironment } from './SnykProjectEnvironment';

/**
 * Query parameters for listing projects within an organization.
 *
 * `GET /rest/orgs/{org_id}/projects`
 */
export interface SnykProjectsParams extends SnykPaginationParams {
  /** Filter by project name prefix */
  names_start_with?: string;
  /** Filter by project status */
  status?: SnykProjectStatus;
  /** Filter by target ID */
  target_id?: string;
  /** Filter by target file path */
  target_file?: string;
  /** Filter by branch / tag reference */
  target_reference?: string;
  /** Filter by tag key */
  'tags.key'?: string;
  /** Filter by tag value */
  'tags.value'?: string;
  /** Filter by project type (e.g. `'npm'`, `'maven'`) */
  type?: string;
  /** Expand related resources in the response (e.g. `'target'`) */
  expand?: 'target';
  /** Filter by business criticality */
  business_criticality?: SnykProjectBusinessCriticality;
  /** Filter by environment */
  environment?: SnykProjectEnvironment;
  /** Filter by lifecycle */
  lifecycle?: SnykProjectLifecycle;
}
