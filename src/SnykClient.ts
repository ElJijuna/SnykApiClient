import type { SnykCollectionResponse } from './domain/SnykCollectionResponse';
import type { SnykGroup } from './domain/SnykGroup';
import type { SnykGroupsParams } from './domain/SnykGroupsParams';
import type { SnykOrg } from './domain/SnykOrg';
import type { SnykOrgsParams } from './domain/SnykOrgsParams';
import { SnykApiError } from './errors/SnykApiError';
import { GroupResource } from './resources/GroupResource';
import { OrgResource } from './resources/OrgResource';
import type { RequestFn } from './resources/RequestFn';
import type {
  QueryParams,
  QueryValue,
  RequestOptions,
  SnykHttpMethod,
} from './resources/RequestOptions';
import { Security } from './security/Security';

/**
 * Payload emitted on every HTTP request made by {@link SnykClient}.
 */
export interface RequestEvent {
  /** Full URL that was requested */
  url: string;
  /** HTTP method used */
  method: SnykHttpMethod;
  /** Timestamp when the request started */
  startedAt: Date;
  /** Timestamp when the request finished (success or error) */
  finishedAt: Date;
  /** Total duration in milliseconds */
  durationMs: number;
  /** HTTP status code returned by the server, if a response was received */
  statusCode?: number;
  /** Error thrown, if the request failed */
  error?: Error;
}

/** Map of supported client events to their callback signatures */
export interface SnykClientEvents {
  request: (event: RequestEvent) => void;
}

/**
 * Constructor options for {@link SnykClient}.
 */
export interface SnykClientOptions {
  /** The Snyk API token */
  token: string;
  /**
   * The Snyk API base URL.
   * @default `'https://api.snyk.io'`
   */
  apiUrl?: string;
  /**
   * The REST API path prefix.
   * @default `'rest'`
   */
  apiPath?: string;
  /**
   * The Snyk REST API version to use on every request.
   * @default `'2024-10-15'`
   */
  version?: string;
}

/**
 * Main entry point for the Snyk REST API client.
 *
 * @example
 * ```typescript
 * const snyk = new SnykClient({ token: 'my-snyk-token' });
 *
 * // List organizations
 * const orgs = await snyk.orgs();
 *
 * // Get a single org
 * const org = await snyk.org('org-id');
 *
 * // List projects in an org
 * const projects = await snyk.org('org-id').projects({ types: ['npm'] });
 *
 * // Get a project
 * const project = await snyk.org('org-id').project('proj-id');
 *
 * // List critical issues in an org
 * const issues = await snyk.org('org-id').issues({ effective_severity_level: ['critical'] });
 *
 * // List targets
 * const targets = await snyk.org('org-id').targets();
 *
 * // List memberships
 * const memberships = await snyk.org('org-id').memberships({ role_name: 'org.admin' });
 *
 * // Get package issues
 * const purl = 'pkg:npm/lodash@4.17.21';
 * const pkgIssues = await snyk.org('org-id').package(purl).issues();
 *
 * // Get group orgs
 * const groupOrgs = await snyk.group('group-id').orgs();
 *
 * // Get group audit logs
 * const logs = await snyk.group('group-id').auditLogs({ events: ['org.user.add'] });
 * ```
 */
export class SnykClient {
  private readonly security: Security;
  private readonly apiPath: string;
  private readonly version: string;
  private readonly listeners: Map<
    keyof SnykClientEvents,
    SnykClientEvents[keyof SnykClientEvents][]
  > = new Map();

  /**
   * @param options - Connection and authentication options
   * @throws {TypeError} If `apiUrl` is not a valid URL
   */
  constructor({
    token,
    apiUrl = 'https://api.snyk.io',
    apiPath = 'rest',
    version = '2024-10-15',
  }: SnykClientOptions) {
    this.security = new Security(apiUrl, token);
    this.apiPath = apiPath.replace(/^\/|\/$/g, '');
    this.version = version;
  }

  /**
   * Subscribes to a client event.
   *
   * @example
   * ```typescript
   * snyk.on('request', (event) => {
   *   console.log(`${event.method} ${event.url} — ${event.durationMs}ms (${event.statusCode})`);
   *   if (event.error) console.error('Request failed:', event.error);
   * });
   * ```
   */
  on<K extends keyof SnykClientEvents>(event: K, callback: SnykClientEvents[K]): this {
    const callbacks = this.listeners.get(event) ?? [];

    callbacks.push(callback);
    this.listeners.set(event, callbacks);

    return this;
  }

  private emit<K extends keyof SnykClientEvents>(
    event: K,
    payload: Parameters<SnykClientEvents[K]>[0],
  ): void {
    const callbacks = this.listeners.get(event) ?? [];

    for (const cb of callbacks) {
      (cb as (p: typeof payload) => void)(payload);
    }
  }

  /**
   * Performs an authenticated GET request to the Snyk REST API.
   * The `version` query parameter is automatically appended to every request.
   * @internal
   */
  private async request<T>(
    path: string,
    params?: QueryParams,
    options: RequestOptions = {},
  ): Promise<T> {
    const base = `${this.security.getApiUrl()}/${this.apiPath}${path}`;
    const allParams = { version: this.version, ...params };
    const url = buildUrl(base, allParams);
    const method = options.method ?? 'GET';
    const startedAt = new Date();

    let statusCode: number | undefined;

    try {
      const response = await fetch(url, {
        method,
        headers: this.security.getHeaders(options.accept),
        body: options.body === undefined ? undefined : JSON.stringify(options.body),
      });

      statusCode = response.status;

      if (!response.ok) {
        throw new SnykApiError(response.status, response.statusText, await readErrorBody(response));
      }

      const data = await readResponse<T>(response, options.responseType);

      this.emit('request', {
        url,
        method,
        startedAt,
        finishedAt: new Date(),
        durationMs: Date.now() - startedAt.getTime(),
        statusCode,
      });

      return data;
    } catch (err) {
      const finishedAt = new Date();

      this.emit('request', {
        url,
        method,
        startedAt,
        finishedAt,
        durationMs: finishedAt.getTime() - startedAt.getTime(),
        statusCode,
        error: err instanceof Error ? err : new Error(String(err)),
      });

      throw err;
    }
  }

  // ─── Organizations ────────────────────────────────────────────────────────

  /**
   * Lists all organizations accessible to the authenticated user.
   *
   * `GET /rest/orgs`
   *
   * @param params - Optional: `slug`, `name`, `group_id`, `starting_after`, `ending_before`, `limit`
   * @returns A JSON:API collection response containing organization resources
   *
   * @example
   * ```typescript
   * const response = await snyk.orgs({ limit: 10 });
   * const orgs = response.data;
   * ```
   */
  async orgs(params?: SnykOrgsParams): Promise<SnykCollectionResponse<SnykOrg>> {
    return this.request<SnykCollectionResponse<SnykOrg>>('/orgs', params as unknown as QueryParams);
  }

  /**
   * Returns an {@link OrgResource} for a given organization ID.
   *
   * The returned resource can be awaited directly to fetch the organization,
   * or chained to access nested resources.
   *
   * @param orgId - The organization UUID
   * @returns A chainable organization resource
   *
   * @example
   * ```typescript
   * const response  = await snyk.org('org-id');
   * const projects  = await snyk.org('org-id').projects({ types: ['npm'] });
   * const issues    = await snyk.org('org-id').issues({ effective_severity_level: ['high'] });
   * ```
   */
  org(orgId: string): OrgResource {
    const requestFn: RequestFn = <T>(
      path: string,
      params?: QueryParams,
      options?: RequestOptions,
    ) => this.request<T>(path, params, options);

    return new OrgResource(requestFn, orgId);
  }

  // ─── Groups ───────────────────────────────────────────────────────────────

  /**
   * Lists all groups accessible to the authenticated user.
   *
   * `GET /rest/groups`
   *
   * @param params - Optional: `name`, `starting_after`, `ending_before`, `limit`
   * @returns A JSON:API collection response containing group resources
   *
   * @example
   * ```typescript
   * const response = await snyk.groups();
   * const groups = response.data;
   * ```
   */
  async groups(params?: SnykGroupsParams): Promise<SnykCollectionResponse<SnykGroup>> {
    return this.request<SnykCollectionResponse<SnykGroup>>(
      '/groups',
      params as unknown as QueryParams,
    );
  }

  /**
   * Returns a {@link GroupResource} for a given group ID.
   *
   * The returned resource can be awaited directly to fetch the group,
   * or chained to access nested resources.
   *
   * @param groupId - The group UUID
   * @returns A chainable group resource
   *
   * @example
   * ```typescript
   * const response = await snyk.group('group-id');
   * const orgs     = await snyk.group('group-id').orgs();
   * const logs     = await snyk.group('group-id').auditLogs({ events: ['org.user.add'] });
   * ```
   */
  group(groupId: string): GroupResource {
    const requestFn: RequestFn = <T>(
      path: string,
      params?: QueryParams,
      options?: RequestOptions,
    ) => this.request<T>(path, params, options);

    return new GroupResource(requestFn, groupId);
  }
}

/**
 * Appends query parameters to a URL string, skipping `undefined` values.
 * @internal
 */
function buildUrl(base: string, params?: QueryParams): string {
  if (!params) {
    return base;
  }

  const search = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    appendQueryValue(search, key, value);
  }

  const query = search.toString();

  if (!query) {
    return base;
  }

  return `${base}?${query}`;
}

function appendQueryValue(search: URLSearchParams, key: string, value: QueryValue): void {
  if (value === undefined) {
    return;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      search.append(key, String(item));
    }

    return;
  }

  search.append(key, String(value));
}

async function readResponse<T>(
  response: Response,
  responseType: RequestOptions['responseType'] = 'json',
): Promise<T> {
  if (responseType === 'void' || response.status === 204) {
    return undefined as T;
  }

  if (responseType === 'text') {
    return (await response.text()) as T;
  }

  return (await response.json()) as T;
}

async function readErrorBody(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    try {
      return await response.text();
    } catch {
      return undefined;
    }
  }
}
