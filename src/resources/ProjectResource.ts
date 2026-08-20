import type { RequestFn } from './RequestFn';
import type { SnykProject } from '../domain/SnykProject';
import type { SnykResponse } from '../domain/SnykResponse';
import type { SnykProjectParams } from '../domain/SnykProjectParams';
import type {
  SnykProjectUpdate,
  SnykProjectUpdateParams,
} from '../domain/SnykProjectUpdate';
import type {
  SnykSbomDocument,
  SnykSbomParams,
  SnykSbomXmlFormat,
} from '../domain/SnykSbom';
import type { QueryParams } from './RequestOptions';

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
    private readonly projectId: string,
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
  async get(params?: SnykProjectParams): Promise<SnykResponse<SnykProject>> {
    return this.request<SnykResponse<SnykProject>>(
      this.basePath,
      params as unknown as QueryParams,
    );
  }

  /** Updates mutable project attributes and owner. */
  async update(
    update: SnykProjectUpdate,
    params?: SnykProjectUpdateParams,
  ): Promise<SnykResponse<SnykProject>> {
    return this.request<SnykResponse<SnykProject>>(
      this.basePath,
      params as unknown as QueryParams,
      {
        method: 'PATCH',
        body: {
          data: {
            type: 'project',
            id: this.projectId,
            attributes: update.attributes,
            relationships: {
              owner: {
                data: {
                  type: 'user',
                  id: update.ownerId,
                },
              },
            },
          },
        },
      },
    );
  }

  /** Deletes this project. */
  async delete(): Promise<void> {
    return this.request<void>(this.basePath, undefined, {
      method: 'DELETE',
      responseType: 'void',
    });
  }

  /** Returns the latest SBOM for this project as JSON. */
  async sbom(params?: SnykSbomParams & { format?: Exclude<SnykSbomParams['format'], SnykSbomXmlFormat> }): Promise<SnykSbomDocument>;
  /** Returns the latest SBOM for this project as XML text. */
  async sbom(params: SnykSbomParams & { format: SnykSbomXmlFormat }): Promise<string>;
  async sbom(params: SnykSbomParams = {}): Promise<SnykSbomDocument | string> {
    const isXml = params.format?.endsWith('+xml') ?? false;
    return this.request<SnykSbomDocument | string>(
      `${this.basePath}/sbom`,
      params as unknown as QueryParams,
      {
        responseType: isXml ? 'text' : 'json',
        accept: isXml ? 'application/vnd.cyclonedx+xml' : 'application/json',
      },
    );
  }
}
