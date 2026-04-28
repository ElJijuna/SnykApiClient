import type { RequestFn } from './RequestFn';
import type { SnykProject } from '../domain/SnykProject';
import type { SnykResponse } from '../domain/SnykResponse';

/**
 * Represents a Snyk project resource with chainable async methods.
 *
 * Implements `PromiseLike<SnykResponse<SnykProject>>` so it can be awaited directly
 * to fetch the project data.
 *
 * @example
 * ```typescript
 * // Await directly to get project info
 * const response = await snyk.org('org-id').project('proj-id');
 * const project = response.data;
 * console.log(project.attributes.name);
 * ```
 */
export class ProjectResource implements PromiseLike<SnykResponse<SnykProject>> {
  private readonly basePath: string;

  /** @internal */
  constructor(
    private readonly request: RequestFn,
    orgId: string,
    projectId: string,
  ) {
    this.basePath = `/orgs/${orgId}/projects/${projectId}`;
  }

  /**
   * Allows the resource to be awaited directly, resolving with the project response.
   * Delegates to {@link ProjectResource.get}.
   */
  then<TResult1 = SnykResponse<SnykProject>, TResult2 = never>(
    onfulfilled?: ((value: SnykResponse<SnykProject>) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,
  ): PromiseLike<TResult1 | TResult2> {
    return this.get().then(onfulfilled, onrejected);
  }

  /**
   * Fetches the project details.
   *
   * `GET /rest/orgs/{org_id}/projects/{project_id}`
   *
   * @returns A JSON:API response containing the project resource
   */
  async get(): Promise<SnykResponse<SnykProject>> {
    return this.request<SnykResponse<SnykProject>>(this.basePath);
  }
}
