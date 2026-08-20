import type { RequestFn } from './RequestFn';
import type { SnykIssue } from '../domain/SnykIssue';
import type { SnykCollectionResponse } from '../domain/SnykCollectionResponse';
import type { SnykPackageIssuesParams } from '../domain/SnykPackageIssuesParams';
import type { QueryParams } from './RequestOptions';

/**
 * Represents a Snyk package resource with chainable async methods.
 *
 * The current REST contract exposes issue lookup by Package URL; it does not
 * expose `GET /orgs/{org_id}/packages/{purl}`.
 *
 * @example
 * ```typescript
 * const purl = 'pkg:npm/lodash@4.17.21';
 *
 * // Get issues for this package
 * const issues = await snyk.org('org-id').package(purl).issues({ limit: 100 });
 * ```
 */
export class PackageResource {
  private readonly basePath: string;

  /** @internal */
  constructor(
    private readonly request: RequestFn,
    orgId: string,
    purl: string,
  ) {
    this.basePath = `/orgs/${orgId}/packages/${encodePurl(purl)}`;
  }

  /**
   * Lists issues that affect this package.
   *
   * `GET /rest/orgs/{org_id}/packages/{purl}/issues`
   *
   * @param params - Optional offset pagination: `offset`, `limit`
   * @returns A JSON:API collection response containing issue resources
   */
  async issues(params?: SnykPackageIssuesParams): Promise<SnykCollectionResponse<SnykIssue>> {
    return this.request<SnykCollectionResponse<SnykIssue>>(
      `${this.basePath}/issues`,
      params as unknown as QueryParams,
    );
  }
}

function encodePurl(purl: string): string {
  try {
    return encodeURIComponent(decodeURIComponent(purl));
  } catch {
    return encodeURIComponent(purl);
  }
}
