/**
 * Query parameters for listing issues affecting a package.
 *
 * `GET /rest/orgs/{org_id}/packages/{purl}/issues`
 */
export interface SnykPackageIssuesParams {
  /** Zero-based result offset */
  offset?: number;
  /** Maximum number of results to return */
  limit?: number;
}
