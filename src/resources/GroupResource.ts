import type { RequestFn } from './RequestFn';
import type { SnykGroup } from '../domain/SnykGroup';
import type { SnykOrg } from '../domain/SnykOrg';
import type { SnykAuditLog } from '../domain/SnykAuditLog';
import type { SnykResponse } from '../domain/SnykResponse';
import type { SnykCollectionResponse } from '../domain/SnykCollectionResponse';
import type { SnykOrgsParams } from '../domain/SnykOrgsParams';
import type { SnykAuditLogsParams } from '../domain/SnykAuditLogsParams';

/**
 * Represents a Snyk group resource with chainable async methods.
 *
 * Implements `PromiseLike<SnykResponse<SnykGroup>>` so it can be awaited directly
 * to fetch the group, while also exposing sub-resource methods.
 *
 * @example
 * ```typescript
 * // Await directly to get group info
 * const response = await snyk.group('group-id');
 * const group = response.data;
 *
 * // List orgs in the group
 * const orgs = await snyk.group('group-id').orgs();
 *
 * // Get audit logs for the group
 * const logs = await snyk.group('group-id').auditLogs({ event: 'org.user.add' });
 * ```
 */
export class GroupResource implements PromiseLike<SnykResponse<SnykGroup>> {
  private readonly basePath: string;

  /** @internal */
  constructor(
    private readonly request: RequestFn,
    groupId: string,
  ) {
    this.basePath = `/groups/${groupId}`;
  }

  /**
   * Allows the resource to be awaited directly, resolving with the group response.
   * Delegates to {@link GroupResource.get}.
   */
  then<TResult1 = SnykResponse<SnykGroup>, TResult2 = never>(
    onfulfilled?: ((value: SnykResponse<SnykGroup>) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,
  ): PromiseLike<TResult1 | TResult2> {
    return this.get().then(onfulfilled, onrejected);
  }

  /**
   * Fetches the group details.
   *
   * `GET /rest/groups/{group_id}`
   *
   * @returns A JSON:API response containing the group resource
   */
  async get(): Promise<SnykResponse<SnykGroup>> {
    return this.request<SnykResponse<SnykGroup>>(this.basePath);
  }

  /**
   * Lists all organizations within this group.
   *
   * `GET /rest/groups/{group_id}/orgs`
   *
   * @param params - Optional filters: `slug`, `name`, `starting_after`, `ending_before`, `limit`
   * @returns A JSON:API collection response containing organization resources
   */
  async orgs(params?: SnykOrgsParams): Promise<SnykCollectionResponse<SnykOrg>> {
    return this.request<SnykCollectionResponse<SnykOrg>>(
      `${this.basePath}/orgs`,
      params as Record<string, string | number | boolean>,
    );
  }

  /**
   * Searches audit log entries for this group.
   *
   * `GET /rest/groups/{group_id}/audit_logs/search`
   *
   * @param params - Optional filters: `event`, `exclude_event`, `from`, `to`,
   *   `user_id`, `project_id`, `starting_after`, `ending_before`, `limit`
   * @returns A JSON:API collection response containing audit log entries
   */
  async auditLogs(params?: SnykAuditLogsParams): Promise<SnykCollectionResponse<SnykAuditLog>> {
    return this.request<SnykCollectionResponse<SnykAuditLog>>(
      `${this.basePath}/audit_logs/search`,
      params as Record<string, string | number | boolean>,
    );
  }
}
