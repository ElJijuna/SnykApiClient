import type { RequestFn } from './RequestFn';
import type { SnykGroup } from '../domain/SnykGroup';
import type { SnykOrg } from '../domain/SnykOrg';
import type { SnykAuditLogSearch } from '../domain/SnykAuditLog';
import type { SnykResponse } from '../domain/SnykResponse';
import type { SnykCollectionResponse } from '../domain/SnykCollectionResponse';
import type { SnykGroupOrgsParams } from '../domain/SnykGroupOrgsParams';
import type { SnykAuditLogsParams } from '../domain/SnykAuditLogsParams';
import type { SnykIssuesParams } from '../domain/SnykIssuesParams';
import type { SnykIssueParams } from '../domain/SnykIssueParams';
import type { SnykIssue } from '../domain/SnykIssue';
import type { SnykGroupMembership } from '../domain/SnykMembership';
import type { SnykGroupMembershipsParams } from '../domain/SnykMembershipsParams';
import type { QueryParams } from './RequestOptions';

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
 * const logs = await snyk.group('group-id').auditLogs({ events: ['org.user.add'] });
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
  async orgs(params?: SnykGroupOrgsParams): Promise<SnykCollectionResponse<SnykOrg>> {
    return this.request<SnykCollectionResponse<SnykOrg>>(
      `${this.basePath}/orgs`,
      params as unknown as QueryParams,
    );
  }

  /** Lists issues across all organizations in this group. */
  async issues(params?: SnykIssuesParams): Promise<SnykCollectionResponse<SnykIssue>> {
    return this.request<SnykCollectionResponse<SnykIssue>>(
      `${this.basePath}/issues`,
      params as unknown as QueryParams,
    );
  }

  /** Fetches one issue in this group. */
  async issue(issueId: string, params?: SnykIssueParams): Promise<SnykResponse<SnykIssue>> {
    return this.request<SnykResponse<SnykIssue>>(
      `${this.basePath}/issues/${issueId}`,
      params as unknown as QueryParams,
    );
  }

  /** Lists memberships in this group. */
  async memberships(
    params?: SnykGroupMembershipsParams,
  ): Promise<SnykCollectionResponse<SnykGroupMembership>> {
    return this.request<SnykCollectionResponse<SnykGroupMembership>>(
      `${this.basePath}/memberships`,
      params as unknown as QueryParams,
    );
  }

  /**
   * Searches audit log entries for this group.
   *
   * `GET /rest/groups/{group_id}/audit_logs/search`
   *
   * @param params - Optional filters: `event`, `exclude_event`, `from`, `to`,
   *   `user_id`, `project_id`, `starting_after`, `ending_before`, `limit`
   * @returns A JSON:API response whose `data.items` contains audit log entries
   */
  async auditLogs(params?: SnykAuditLogsParams): Promise<SnykResponse<SnykAuditLogSearch>> {
    return this.request<SnykResponse<SnykAuditLogSearch>>(
      `${this.basePath}/audit_logs/search`,
      params as unknown as QueryParams,
    );
  }
}
