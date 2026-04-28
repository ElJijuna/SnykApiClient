import type { RequestFn } from './RequestFn';
import type { SnykPackage } from '../domain/SnykPackage';
import type { SnykIssue } from '../domain/SnykIssue';
import type { SnykResponse } from '../domain/SnykResponse';
import type { SnykCollectionResponse } from '../domain/SnykCollectionResponse';
import type { SnykPackageIssuesParams } from '../domain/SnykPackageIssuesParams';

/**
 * Represents a Snyk package resource with chainable async methods.
 *
 * Implements `PromiseLike<SnykResponse<SnykPackage>>` so it can be awaited directly
 * to fetch the package data.
 *
 * @example
 * ```typescript
 * const purl = encodeURIComponent('pkg:npm/lodash@4.17.21');
 *
 * // Await directly to get package info
 * const response = await snyk.org('org-id').package(purl);
 *
 * // Get issues for this package
 * const issues = await snyk.org('org-id').package(purl).issues({ severity: 'high' });
 * ```
 */
export class PackageResource implements PromiseLike<SnykResponse<SnykPackage>> {
  private readonly basePath: string;

  /** @internal */
  constructor(
    private readonly request: RequestFn,
    orgId: string,
    purl: string,
  ) {
    this.basePath = `/orgs/${orgId}/packages/${purl}`;
  }

  /**
   * Allows the resource to be awaited directly, resolving with the package response.
   * Delegates to {@link PackageResource.get}.
   */
  then<TResult1 = SnykResponse<SnykPackage>, TResult2 = never>(
    onfulfilled?: ((value: SnykResponse<SnykPackage>) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,
  ): PromiseLike<TResult1 | TResult2> {
    return this.get().then(onfulfilled, onrejected);
  }

  /**
   * Fetches the package details.
   *
   * `GET /rest/orgs/{org_id}/packages/{purl}`
   *
   * @returns A JSON:API response containing the package resource
   */
  async get(): Promise<SnykResponse<SnykPackage>> {
    return this.request<SnykResponse<SnykPackage>>(this.basePath);
  }

  /**
   * Lists issues that affect this package.
   *
   * `GET /rest/orgs/{org_id}/packages/{purl}/issues`
   *
   * @param params - Optional: `severity`, `starting_after`, `ending_before`, `limit`
   * @returns A JSON:API collection response containing issue resources
   */
  async issues(params?: SnykPackageIssuesParams): Promise<SnykCollectionResponse<SnykIssue>> {
    return this.request<SnykCollectionResponse<SnykIssue>>(
      `${this.basePath}/issues`,
      params as Record<string, string | number | boolean>,
    );
  }
}
