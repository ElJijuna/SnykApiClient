import type { SnykPaginationParams } from './SnykPaginationParams';
import type { SnykIssueSeverity } from './SnykIssueSeverity';

/**
 * Query parameters for listing issues affecting a package.
 *
 * `GET /rest/orgs/{org_id}/packages/{purl}/issues`
 */
export interface SnykPackageIssuesParams extends SnykPaginationParams {
  /** Filter by severity level */
  severity?: SnykIssueSeverity;
}
