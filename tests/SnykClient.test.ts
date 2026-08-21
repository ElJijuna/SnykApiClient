import type { SnykAuditLog } from '../src/domain/SnykAuditLog';
import type { SnykAuditLogAttributes } from '../src/domain/SnykAuditLogAttributes';
import type { SnykCollectionResponse } from '../src/domain/SnykCollectionResponse';
import type { SnykGroup } from '../src/domain/SnykGroup';
import type { SnykGroupAttributes } from '../src/domain/SnykGroupAttributes';
import type { SnykIssue } from '../src/domain/SnykIssue';
import type { SnykIssueAttributes } from '../src/domain/SnykIssueAttributes';
import type { SnykGroupMembership, SnykOrgMembership } from '../src/domain/SnykMembership';
import type { SnykOrg } from '../src/domain/SnykOrg';
import type { SnykOrgAttributes } from '../src/domain/SnykOrgAttributes';
import type { SnykProject } from '../src/domain/SnykProject';
import type { SnykProjectAttributes } from '../src/domain/SnykProjectAttributes';
import type { SnykResponse } from '../src/domain/SnykResponse';
import type { SnykTarget } from '../src/domain/SnykTarget';
import type { SnykTargetAttributes } from '../src/domain/SnykTargetAttributes';
import { SnykApiError } from '../src/errors/SnykApiError';
import { SnykClient } from '../src/SnykClient';

const API_URL = 'https://api.snyk.io';
const BASE = `${API_URL}/rest`;
const TOKEN = 'my-snyk-token';
const VERSION = '2024-10-15';
const ORG_ID = 'org-uuid-123';
const GROUP_ID = 'group-uuid-456';
// ─── Mock fixtures ────────────────────────────────────────────────────────────
const mockOrgAttributes: SnykOrgAttributes = {
  name: 'My Org',
  slug: 'my-org',
  is_personal: false,
  created_at: '2023-01-01T00:00:00.000Z',
};
const mockOrg: SnykOrg = {
  type: 'org',
  id: ORG_ID,
  attributes: mockOrgAttributes,
};
const mockGroupAttributes: SnykGroupAttributes = {
  name: 'My Group',
  created_at: '2023-01-01T00:00:00.000Z',
  updated_at: '2023-01-01T00:00:00.000Z',
};
const mockGroup: SnykGroup = {
  type: 'group',
  id: GROUP_ID,
  attributes: mockGroupAttributes,
};
const mockProjectAttributes: SnykProjectAttributes = {
  name: 'my-project',
  type: 'npm',
  status: 'active',
  business_criticality: ['high'],
  lifecycle: ['production'],
  environment: ['backend'],
  origin: 'github',
  created: '2023-06-01T00:00:00.000Z',
  read_only: false,
};
const mockProject: SnykProject = {
  type: 'project',
  id: 'proj-uuid-789',
  attributes: mockProjectAttributes,
};
const mockTargetAttributes: SnykTargetAttributes = {
  display_name: 'my-org/my-repo',
  url: 'https://github.com/my-org/my-repo',
  created_at: '2023-06-01T00:00:00.000Z',
  is_private: false,
};
const mockTarget: SnykTarget = {
  type: 'target',
  id: 'target-uuid-001',
  attributes: mockTargetAttributes,
};
const mockIssueAttributes: SnykIssueAttributes = {
  title: 'Prototype Pollution',
  status: 'open',
  severity: 'high',
  effective_severity_level: 'high',
  ignored: false,
  created_at: '2023-06-15T00:00:00.000Z',
  updated_at: '2023-06-15T00:00:00.000Z',
  problems: [{ type: 'vulnerability', id: 'SNYK-JS-LODASH-567746', source: 'snyk' }],
};
const mockIssue: SnykIssue = {
  type: 'issue',
  id: 'issue-uuid-aaa',
  attributes: mockIssueAttributes,
};
const mockOrgMembership: SnykOrgMembership = {
  type: 'org_memberships',
  id: 'membership-uuid-bbb',
  attributes: { created_at: '2023-03-01T00:00:00.000Z' },
  relationships: {
    org: { data: { type: 'org', id: ORG_ID } },
    role: { data: { type: 'role', id: 'org.admin' } },
    user: { data: { type: 'user', id: 'user-uuid' } },
  },
};
const mockGroupMembership: SnykGroupMembership = {
  type: 'group_membership',
  id: 'group-membership-uuid',
  attributes: { created_at: '2023-03-01T00:00:00.000Z' },
  relationships: {
    group: { data: { type: 'group', id: GROUP_ID } },
    role: { data: { type: 'role', id: 'group.admin' } },
    user: { data: { type: 'user', id: 'user-uuid' } },
  },
};
const mockAuditLogAttributes: SnykAuditLogAttributes = {
  created: '2023-06-20T10:00:00.000Z',
  event: 'org.user.add',
  content: { userId: 'user-uuid-ccc' },
};
const mockAuditLog: SnykAuditLog = {
  ...mockAuditLogAttributes,
};

function singleOf<T>(data: T): SnykResponse<T> {
  return { data, jsonapi: { version: '1.0' } };
}

function collectionOf<T>(...items: T[]): SnykCollectionResponse<T> {
  return { data: items, meta: { count: items.length }, jsonapi: { version: '1.0' } };
}

// ─── Test helpers ─────────────────────────────────────────────────────────────

describe('SnykClient', () => {
  let client: SnykClient;
  let fetchMock: jest.MockedFunction<typeof fetch>;

  beforeEach(() => {
    client = new SnykClient({ token: TOKEN });
    fetchMock = jest.fn();
    global.fetch = fetchMock;
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  function mockOk(data: unknown): void {
    fetchMock.mockResolvedValueOnce({
      ok: true,
      status: 200,
      statusText: 'OK',
      json: () => Promise.resolve(data),
    } as Response);
  }

  function mockNoContent(): void {
    fetchMock.mockResolvedValueOnce({
      ok: true,
      status: 204,
      statusText: 'No Content',
    } as Response);
  }

  function mockText(data: string): void {
    fetchMock.mockResolvedValueOnce({
      ok: true,
      status: 200,
      statusText: 'OK',
      text: () => Promise.resolve(data),
    } as Response);
  }

  function mockError(status: number, statusText: string): void {
    fetchMock.mockResolvedValueOnce({
      ok: false,
      status,
      statusText,
      json: () => Promise.resolve({ errors: [{ detail: statusText }] }),
    } as Response);
  }

  function calledUrl(): string {
    return fetchMock.mock.calls[0][0] as string;
  }

  function calledInit(): RequestInit {
    return fetchMock.mock.calls[0][1] ?? {};
  }

  // ─── Constructor ───────────────────────────────────────────────────────────

  describe('constructor', () => {
    it('throws TypeError for an invalid apiUrl', () => {
      expect(() => new SnykClient({ token: TOKEN, apiUrl: 'not-a-url' })).toThrow(TypeError);
    });

    it('uses default apiUrl of https://api.snyk.io', async () => {
      mockOk(collectionOf(mockOrg));
      await client.orgs();
      expect(calledUrl()).toContain('https://api.snyk.io/rest/orgs');
    });

    it('appends the default version param to every request', async () => {
      mockOk(collectionOf(mockOrg));
      await client.orgs();
      expect(calledUrl()).toContain(`version=${VERSION}`);
    });

    it('accepts a custom version', async () => {
      const customClient = new SnykClient({ token: TOKEN, version: '2025-01-01' });

      mockOk(collectionOf(mockOrg));
      await customClient.orgs();
      expect(calledUrl()).toContain('version=2025-01-01');
    });

    it('accepts a custom apiPath', async () => {
      const customClient = new SnykClient({ token: TOKEN, apiPath: 'v1' });

      mockOk(collectionOf(mockOrg));
      await customClient.orgs();
      expect(calledUrl()).toContain('https://api.snyk.io/v1/orgs');
    });

    it('sends Authorization header with token prefix', async () => {
      mockOk(collectionOf(mockOrg));
      await client.orgs();
      const headers = fetchMock.mock.calls[0][1]?.headers as Record<string, string>;

      expect(headers.Authorization).toBe(`token ${TOKEN}`);
    });

    it('sends JSON:API Accept header', async () => {
      mockOk(collectionOf(mockOrg));
      await client.orgs();
      const headers = fetchMock.mock.calls[0][1]?.headers as Record<string, string>;

      expect(headers.Accept).toBe('application/vnd.api+json');
    });
  });

  // ─── Event system ──────────────────────────────────────────────────────────

  describe('on("request")', () => {
    it('emits a request event on success', async () => {
      mockOk(collectionOf(mockOrg));
      const events: unknown[] = [];

      client.on('request', (e) => events.push(e));
      await client.orgs();
      expect(events).toHaveLength(1);
      expect((events[0] as { statusCode: number }).statusCode).toBe(200);
    });

    it('emits a request event with error on failure', async () => {
      mockError(401, 'Unauthorized');
      const events: unknown[] = [];

      client.on('request', (e) => events.push(e));
      await expect(client.orgs()).rejects.toThrow(SnykApiError);
      expect((events[0] as { error: Error }).error).toBeInstanceOf(SnykApiError);
    });

    it('returns this for chaining', () => {
      const result = client.on('request', () => undefined);

      expect(result).toBe(client);
    });
  });

  // ─── Error handling ────────────────────────────────────────────────────────

  describe('error handling', () => {
    it('throws SnykApiError for a 404 response', async () => {
      mockError(404, 'Not Found');
      await expect(client.org('nonexistent').get()).rejects.toThrow(SnykApiError);
    });

    it('throws SnykApiError with correct status and statusText', async () => {
      mockError(403, 'Forbidden');

      try {
        await client.org(ORG_ID).get();
      } catch (err) {
        expect(err).toBeInstanceOf(SnykApiError);
        expect((err as SnykApiError).status).toBe(403);
        expect((err as SnykApiError).statusText).toBe('Forbidden');
        expect((err as SnykApiError).message).toBe('Snyk API error: 403 Forbidden');
        expect((err as SnykApiError).body).toEqual({ errors: [{ detail: 'Forbidden' }] });
      }
    });
  });

  // ─── orgs() ────────────────────────────────────────────────────────────────

  describe('orgs()', () => {
    it('calls GET /rest/orgs with version param', async () => {
      mockOk(collectionOf(mockOrg));
      const result = await client.orgs();

      expect(calledUrl()).toContain(`${BASE}/orgs`);
      expect(calledUrl()).toContain(`version=${VERSION}`);
      expect(result.data).toHaveLength(1);
    });

    it('appends slug and limit params', async () => {
      mockOk(collectionOf(mockOrg));
      await client.orgs({ slug: 'my-org', limit: 5 });
      const url = calledUrl();

      expect(url).toContain('slug=my-org');
      expect(url).toContain('limit=5');
    });
  });

  // ─── org() resource ────────────────────────────────────────────────────────

  describe('org()', () => {
    it('awaits directly to get the org', async () => {
      mockOk(singleOf(mockOrg));
      const response = await client.org(ORG_ID);

      expect(calledUrl()).toContain(`${BASE}/orgs/${ORG_ID}`);
      expect(response.data.id).toBe(ORG_ID);
    });

    it('calls get() explicitly', async () => {
      mockOk(singleOf(mockOrg));
      const response = await client.org(ORG_ID).get();

      expect(response.data.attributes.name).toBe('My Org');
    });

    describe('projects()', () => {
      it('calls GET /rest/orgs/{id}/projects', async () => {
        mockOk(collectionOf(mockProject));
        const result = await client.org(ORG_ID).projects();

        expect(calledUrl()).toContain(`/orgs/${ORG_ID}/projects`);
        expect(result.data).toHaveLength(1);
      });

      it('serializes array filters as repeated query keys', async () => {
        mockOk(collectionOf(mockProject));
        await client.org(ORG_ID).projects({ types: ['npm', 'maven'] });
        const url = new URL(calledUrl());

        expect(url.searchParams.getAll('types')).toEqual(['npm', 'maven']);
      });
    });

    describe('project(id)', () => {
      it('awaits directly to get a project', async () => {
        mockOk(singleOf(mockProject));
        const response = await client.org(ORG_ID).project('proj-uuid-789');

        expect(calledUrl()).toContain(`/orgs/${ORG_ID}/projects/proj-uuid-789`);
        expect(response.data.id).toBe('proj-uuid-789');
      });

      it('passes project metadata query params', async () => {
        mockOk(singleOf(mockProject));
        await client.org(ORG_ID).project('proj-uuid-789').get({
          'meta.latest_issue_counts': true,
        });
        expect(calledUrl()).toContain('meta.latest_issue_counts=true');
      });

      it('updates a project with a JSON:API PATCH body', async () => {
        mockOk(singleOf(mockProject));
        await client
          .org(ORG_ID)
          .project('proj-uuid-789')
          .update({
            attributes: { test_frequency: 'weekly', tags: [{ key: 'team', value: 'platform' }] },
            ownerId: 'user-uuid',
          });

        expect(calledInit().method).toBe('PATCH');
        expect(JSON.parse(calledInit().body as string)).toEqual({
          data: {
            type: 'project',
            id: 'proj-uuid-789',
            attributes: {
              test_frequency: 'weekly',
              tags: [{ key: 'team', value: 'platform' }],
            },
            relationships: { owner: { data: { type: 'user', id: 'user-uuid' } } },
          },
        });
      });

      it('deletes a project and handles a 204 response', async () => {
        mockNoContent();
        await expect(client.org(ORG_ID).project('proj-uuid-789').delete()).resolves.toBeUndefined();
        expect(calledInit().method).toBe('DELETE');
      });

      it('returns JSON SBOM documents', async () => {
        mockOk({ bomFormat: 'CycloneDX' });
        const sbom = await client
          .org(ORG_ID)
          .project('proj-uuid-789')
          .sbom({
            format: 'cyclonedx1.6+json',
            exclude: ['licenses'],
          });

        expect(sbom.bomFormat).toBe('CycloneDX');
        expect(new URL(calledUrl()).searchParams.getAll('exclude')).toEqual(['licenses']);
      });

      it('returns XML SBOM documents as text', async () => {
        mockText('<bom />');
        const sbom = await client.org(ORG_ID).project('proj-uuid-789').sbom({
          format: 'cyclonedx1.6+xml',
        });

        expect(sbom).toBe('<bom />');
        expect((calledInit().headers as Record<string, string>).Accept).toBe(
          'application/vnd.cyclonedx+xml',
        );
      });
    });

    describe('issues()', () => {
      it('calls GET /rest/orgs/{id}/issues', async () => {
        mockOk(collectionOf(mockIssue));
        const result = await client.org(ORG_ID).issues();

        expect(calledUrl()).toContain(`/orgs/${ORG_ID}/issues`);
        expect(result.data).toHaveLength(1);
      });

      it('appends current effective severity and status filters', async () => {
        mockOk(collectionOf(mockIssue));
        await client.org(ORG_ID).issues({
          effective_severity_level: ['critical', 'high'],
          status: ['open'],
        });
        const url = new URL(calledUrl());

        expect(url.searchParams.getAll('effective_severity_level')).toEqual(['critical', 'high']);
        expect(url.searchParams.getAll('status')).toEqual(['open']);
      });

      it('gets an individual issue', async () => {
        mockOk(singleOf(mockIssue));
        const result = await client.org(ORG_ID).issue('issue-uuid-aaa', {
          include_code_flows: true,
        });

        expect(calledUrl()).toContain(`/orgs/${ORG_ID}/issues/issue-uuid-aaa`);
        expect(calledUrl()).toContain('include_code_flows=true');
        expect(result.data.id).toBe('issue-uuid-aaa');
      });
    });

    describe('targets()', () => {
      it('calls GET /rest/orgs/{id}/targets', async () => {
        mockOk(collectionOf(mockTarget));
        const result = await client.org(ORG_ID).targets();

        expect(calledUrl()).toContain(`/orgs/${ORG_ID}/targets`);
        expect(result.data).toHaveLength(1);
      });

      it('appends is_private and exclude_empty params', async () => {
        mockOk(collectionOf(mockTarget));
        await client.org(ORG_ID).targets({ is_private: true, exclude_empty: true });
        const url = calledUrl();

        expect(url).toContain('is_private=true');
        expect(url).toContain('exclude_empty=true');
      });
    });

    describe('target(id)', () => {
      it('calls GET /rest/orgs/{id}/targets/{target_id}', async () => {
        mockOk(singleOf(mockTarget));
        const response = await client.org(ORG_ID).target('target-uuid-001');

        expect(calledUrl()).toContain(`/orgs/${ORG_ID}/targets/target-uuid-001`);
        expect(response.data.id).toBe('target-uuid-001');
      });

      it('deletes a target', async () => {
        mockNoContent();
        await client.org(ORG_ID).deleteTarget('target-uuid-001');
        expect(calledInit().method).toBe('DELETE');
      });
    });

    describe('memberships()', () => {
      it('calls GET /rest/orgs/{id}/memberships', async () => {
        mockOk(collectionOf(mockOrgMembership));
        const result = await client.org(ORG_ID).memberships();

        expect(calledUrl()).toContain(`/orgs/${ORG_ID}/memberships`);
        expect(result.data).toHaveLength(1);
      });

      it('appends role_name param', async () => {
        mockOk(collectionOf(mockOrgMembership));
        await client.org(ORG_ID).memberships({ role_name: 'org.admin' });
        expect(calledUrl()).toContain('role_name=org.admin');
      });
    });

    describe('auditLogs()', () => {
      it('calls GET /rest/orgs/{id}/audit_logs/search', async () => {
        mockOk(singleOf({ items: [mockAuditLog] }));
        const result = await client.org(ORG_ID).auditLogs();

        expect(calledUrl()).toContain(`/orgs/${ORG_ID}/audit_logs/search`);
        expect(result.data.items).toHaveLength(1);
      });

      it('appends repeated events and user_id params', async () => {
        mockOk(singleOf({ items: [mockAuditLog] }));
        await client.org(ORG_ID).auditLogs({
          events: ['org.user.add', 'org.user.remove'],
          user_id: 'user-uuid',
        });
        const url = new URL(calledUrl());

        expect(url.searchParams.getAll('events')).toEqual(['org.user.add', 'org.user.remove']);
        expect(url.searchParams.get('user_id')).toBe('user-uuid');
      });
    });

    describe('openSourceSettings()', () => {
      it('gets Open Source settings for the organization', async () => {
        mockOk(
          singleOf({
            type: 'opensource_settings',
            id: ORG_ID,
            attributes: { reachability: { enabled: true } },
          }),
        );
        const response = await client.org(ORG_ID).openSourceSettings();

        expect(calledUrl()).toContain(`/orgs/${ORG_ID}/settings/opensource`);
        expect(response.data.attributes.reachability?.enabled).toBe(true);
      });
    });

    describe('package(purl)', () => {
      const RAW_PURL = 'pkg:npm/lodash@4.17.21';
      const PURL = encodeURIComponent(RAW_PURL);

      it('calls issues() on the package', async () => {
        mockOk(collectionOf(mockIssue));
        const result = await client.org(ORG_ID).package(RAW_PURL).issues({ offset: 20, limit: 10 });

        expect(calledUrl()).toContain(`/orgs/${ORG_ID}/packages/${PURL}/issues`);
        expect(calledUrl()).toContain('offset=20');
        expect(result.data).toHaveLength(1);
      });

      it('does not double-encode an encoded purl', async () => {
        mockOk(collectionOf(mockIssue));
        await client.org(ORG_ID).package(PURL).issues();
        expect(calledUrl()).toContain(`/packages/${PURL}/issues`);
      });
    });
  });

  // ─── groups() ──────────────────────────────────────────────────────────────

  describe('groups()', () => {
    it('calls GET /rest/groups with version param', async () => {
      mockOk(collectionOf(mockGroup));
      const result = await client.groups();

      expect(calledUrl()).toContain(`${BASE}/groups`);
      expect(calledUrl()).toContain(`version=${VERSION}`);
      expect(result.data).toHaveLength(1);
    });

    it('appends pagination params', async () => {
      mockOk(collectionOf(mockGroup));
      await client.groups({ limit: 10 });
      const url = calledUrl();

      expect(url).toContain('limit=10');
    });
  });

  // ─── group() resource ──────────────────────────────────────────────────────

  describe('group()', () => {
    it('awaits directly to get the group', async () => {
      mockOk(singleOf(mockGroup));
      const response = await client.group(GROUP_ID);

      expect(calledUrl()).toContain(`${BASE}/groups/${GROUP_ID}`);
      expect(response.data.id).toBe(GROUP_ID);
    });

    describe('orgs()', () => {
      it('calls GET /rest/groups/{id}/orgs', async () => {
        mockOk(collectionOf(mockOrg));
        const result = await client.group(GROUP_ID).orgs();

        expect(calledUrl()).toContain(`/groups/${GROUP_ID}/orgs`);
        expect(result.data).toHaveLength(1);
      });

      it('appends slug param', async () => {
        mockOk(collectionOf(mockOrg));
        await client.group(GROUP_ID).orgs({ slug: 'my-org' });
        expect(calledUrl()).toContain('slug=my-org');
      });
    });

    describe('issues()', () => {
      it('lists and gets group issues', async () => {
        mockOk(collectionOf(mockIssue));
        const list = await client.group(GROUP_ID).issues({ status: ['open'] });

        expect(calledUrl()).toContain(`/groups/${GROUP_ID}/issues`);
        expect(list.data).toHaveLength(1);

        fetchMock.mockClear();
        mockOk(singleOf(mockIssue));
        const issue = await client.group(GROUP_ID).issue('issue-uuid-aaa');

        expect(calledUrl()).toContain(`/groups/${GROUP_ID}/issues/issue-uuid-aaa`);
        expect(issue.data.id).toBe('issue-uuid-aaa');
      });
    });

    describe('memberships()', () => {
      it('lists group memberships', async () => {
        mockOk(collectionOf(mockGroupMembership));
        const result = await client.group(GROUP_ID).memberships({
          include_group_membership_count: true,
        });

        expect(calledUrl()).toContain(`/groups/${GROUP_ID}/memberships`);
        expect(calledUrl()).toContain('include_group_membership_count=true');
        expect(result.data).toHaveLength(1);
      });
    });

    describe('auditLogs()', () => {
      it('calls GET /rest/groups/{id}/audit_logs/search', async () => {
        mockOk(singleOf({ items: [mockAuditLog] }));
        const result = await client.group(GROUP_ID).auditLogs();

        expect(calledUrl()).toContain(`/groups/${GROUP_ID}/audit_logs/search`);
        expect(result.data.items).toHaveLength(1);
      });

      it('appends from and to date params', async () => {
        mockOk(singleOf({ items: [mockAuditLog] }));
        await client.group(GROUP_ID).auditLogs({
          from: '2023-01-01T00:00:00.000Z',
          to: '2023-12-31T23:59:59.000Z',
        });
        const url = calledUrl();

        expect(url).toContain('from=');
        expect(url).toContain('to=');
      });
    });
  });

  // ─── Pagination params ─────────────────────────────────────────────────────

  describe('cursor-based pagination', () => {
    it('appends starting_after cursor to orgs()', async () => {
      mockOk(collectionOf(mockOrg));
      await client.orgs({ starting_after: 'cursor-abc' });
      expect(calledUrl()).toContain('starting_after=cursor-abc');
    });

    it('appends ending_before cursor to groups()', async () => {
      mockOk(collectionOf(mockGroup));
      await client.groups({ ending_before: 'cursor-xyz' });
      expect(calledUrl()).toContain('ending_before=cursor-xyz');
    });
  });
});
