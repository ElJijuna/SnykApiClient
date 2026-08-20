import type { RequestFn } from './RequestFn';
import type { SnykOrg } from '../domain/SnykOrg';
import type { SnykProject } from '../domain/SnykProject';
import type { SnykTarget } from '../domain/SnykTarget';
import type { SnykIssue } from '../domain/SnykIssue';
import type { SnykAuditLogSearch } from '../domain/SnykAuditLog';
import type { SnykResponse } from '../domain/SnykResponse';
import type { SnykCollectionResponse } from '../domain/SnykCollectionResponse';
import type { SnykProjectsParams } from '../domain/SnykProjectsParams';
import type { SnykTargetsParams } from '../domain/SnykTargetsParams';
import type { SnykIssuesParams } from '../domain/SnykIssuesParams';
import type { SnykAuditLogsParams } from '../domain/SnykAuditLogsParams';
import type { SnykIssueParams } from '../domain/SnykIssueParams';
import type { SnykOrgParams } from '../domain/SnykOrgParams';
import type { SnykOpenSourceSettings } from '../domain/SnykOpenSourceSettings';
import type { SnykMembershipsParams } from '../domain/SnykMembershipsParams';
import type { SnykOrgMembership } from '../domain/SnykMembership';
import type { QueryParams } from './RequestOptions';
import { ProjectResource } from './ProjectResource';
import { PackageResource } from './PackageResource';

/**
 * Represents a Snyk organization resource with chainable async methods.
 *
 * Implements `PromiseLike<SnykResponse<SnykOrg>>` so it can be awaited directly
 * to fetch the organization, while also exposing sub-resource methods.
 *
 * @example
 * ```typescript
 * // Await directly to get org info
 * const response = await snyk.org('org-id');
 * const org = response.data;
 *
 * // List projects
 * const projects = await snyk.org('org-id').projects({ types: ['npm'] });
 *
 * // Get a specific project
 * const project = await snyk.org('org-id').project('proj-id');
 *
 * // List issues
 * const issues = await snyk.org('org-id').issues({ effective_severity_level: ['critical'] });
 *
 * // List targets
 * const targets = await snyk.org('org-id').targets();
 *
 * // Get a specific target
 * const target = await snyk.org('org-id').target('target-id');
 *
 * // List memberships
 * const memberships = await snyk.org('org-id').memberships({ role_name: 'org.admin' });
 *
 * // Get audit logs
 * const logs = await snyk.org('org-id').auditLogs({ events: ['org.user.add'] });
 *
 * // Get package issues
 * const pkgIssues = await snyk.org('org-id')
 *   .package('pkg:npm/lodash@4.17.21')
 *   .issues({ limit: 100 });
 * ```
 */
export class OrgResource implements PromiseLike<SnykResponse<SnykOrg>> {
  private readonly basePath: string;

  /** @internal */
  constructor(
    private readonly request: RequestFn,
    private readonly orgId: string,
  ) {
    this.basePath = `/orgs/${orgId}`;
  }

  /**
   * Allows the resource to be awaited directly, resolving with the org response.
   * Delegates to {@link OrgResource.get}.
   */
  then<TResult1 = SnykResponse<SnykOrg>, TResult2 = never>(
    onfulfilled?: ((value: SnykResponse<SnykOrg>) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,
  ): PromiseLike<TResult1 | TResult2> {
    return this.get().then(onfulfilled, onrejected);
  }

  /**
   * Fetches the organization details.
   *
   * `GET /rest/orgs/{org_id}`
   *
   * @returns A JSON:API response containing the organization resource
   */
  async get(params?: SnykOrgParams): Promise<SnykResponse<SnykOrg>> {
    return this.request<SnykResponse<SnykOrg>>(
      this.basePath,
      params as unknown as QueryParams,
    );
  }

  // ─── Projects ──────────────────────────────────────────────────────────────

  /**
   * Lists all projects within this organization.
   *
   * `GET /rest/orgs/{org_id}/projects`
   *
   * @param params - Optional filters: `types`, `origins`, `target_id`, `target_file`,
   *   `target_reference`, `tags`, `business_criticality`, `environment`, `lifecycle`,
   *   `starting_after`, `ending_before`, `limit`, `expand`
   * @returns A JSON:API collection response containing project resources
   */
  async projects(params?: SnykProjectsParams): Promise<SnykCollectionResponse<SnykProject>> {
    return this.request<SnykCollectionResponse<SnykProject>>(
      `${this.basePath}/projects`,
      params as unknown as QueryParams,
    );
  }

  /**
   * Returns a {@link ProjectResource} for a given project ID.
   *
   * The returned resource can be awaited directly to fetch the project.
   *
   * @param projectId - The project UUID
   * @returns A chainable project resource
   *
   * @example
   * ```typescript
   * const response = await snyk.org('org-id').project('proj-id');
   * console.log(response.data.attributes.name);
   * ```
   */
  project(projectId: string): ProjectResource {
    return new ProjectResource(this.request, this.orgId, projectId);
  }

  // ─── Issues ────────────────────────────────────────────────────────────────

  /**
   * Lists all issues within this organization.
   *
   * `GET /rest/orgs/{org_id}/issues`
   *
   * @param params - Optional filters: `scan_item.id`, `scan_item.type`, `type`,
   *   `status`, `effective_severity_level`, `ignored`, `created_after`, `created_before`,
   *   `updated_after`, `updated_before`, `starting_after`, `ending_before`, `limit`
   * @returns A JSON:API collection response containing issue resources
   */
  async issues(params?: SnykIssuesParams): Promise<SnykCollectionResponse<SnykIssue>> {
    return this.request<SnykCollectionResponse<SnykIssue>>(
      `${this.basePath}/issues`,
      params as unknown as QueryParams,
    );
  }

  /** Fetches one issue in this organization. */
  async issue(issueId: string, params?: SnykIssueParams): Promise<SnykResponse<SnykIssue>> {
    return this.request<SnykResponse<SnykIssue>>(
      `${this.basePath}/issues/${issueId}`,
      params as unknown as QueryParams,
    );
  }

  // ─── Targets ───────────────────────────────────────────────────────────────

  /**
   * Lists all targets within this organization.
   *
   * `GET /rest/orgs/{org_id}/targets`
   *
   * @param params - Optional filters: `display_name`, `url`, `is_private`,
   *   `created_gte`, `created_lte`, `exclude_empty`, `remoteUrl`,
   *   `starting_after`, `ending_before`, `limit`
   * @returns A JSON:API collection response containing target resources
   */
  async targets(params?: SnykTargetsParams): Promise<SnykCollectionResponse<SnykTarget>> {
    return this.request<SnykCollectionResponse<SnykTarget>>(
      `${this.basePath}/targets`,
      params as unknown as QueryParams,
    );
  }

  /**
   * Fetches a single target by ID.
   *
   * `GET /rest/orgs/{org_id}/targets/{target_id}`
   *
   * @param targetId - The target UUID
   * @returns A JSON:API response containing the target resource
   */
  async target(targetId: string): Promise<SnykResponse<SnykTarget>> {
    return this.request<SnykResponse<SnykTarget>>(`${this.basePath}/targets/${targetId}`);
  }

  /** Deletes a target and all projects that belong to it. */
  async deleteTarget(targetId: string): Promise<void> {
    return this.request<void>(`${this.basePath}/targets/${targetId}`, undefined, {
      method: 'DELETE',
      responseType: 'void',
    });
  }

  // ─── Members ───────────────────────────────────────────────────────────────

  /**
   * Lists all members of this organization.
   *
   * `GET /rest/orgs/{org_id}/members`
   *
   * @param params - Optional filters: `role`, `starting_after`, `ending_before`, `limit`
   * @returns A JSON:API collection response containing member resources
   */
  async memberships(
    params?: SnykMembershipsParams,
  ): Promise<SnykCollectionResponse<SnykOrgMembership>> {
    return this.request<SnykCollectionResponse<SnykOrgMembership>>(
      `${this.basePath}/memberships`,
      params as unknown as QueryParams,
    );
  }

  /** @deprecated Use {@link OrgResource.memberships}. */
  async members(
    params?: SnykMembershipsParams,
  ): Promise<SnykCollectionResponse<SnykOrgMembership>> {
    return this.memberships(params);
  }

  // ─── Audit Logs ────────────────────────────────────────────────────────────

  /**
   * Searches audit log entries for this organization.
   *
   * `GET /rest/orgs/{org_id}/audit_logs/search`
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

  /** Gets Snyk Open Source settings for this organization. */
  async openSourceSettings(): Promise<SnykResponse<SnykOpenSourceSettings>> {
    return this.request<SnykResponse<SnykOpenSourceSettings>>(
      `${this.basePath}/settings/opensource`,
    );
  }

  // ─── Packages ──────────────────────────────────────────────────────────────

  /**
   * Returns a {@link PackageResource} for a given package URL (purl).
   *
   * The returned resource can be awaited directly to fetch package info,
   * or chained to access package issues.
   *
   * @param purl - Raw or URL-encoded Package URL (for example `pkg:npm/lodash@4.17.21`)
   * @returns A chainable package resource
   *
   * @example
   * ```typescript
   * const purl = 'pkg:npm/lodash@4.17.21';
   * const issues = await snyk.org('org-id').package(purl).issues({ limit: 100 });
   * ```
   */
  package(purl: string): PackageResource {
    return new PackageResource(this.request, this.orgId, purl);
  }
}
