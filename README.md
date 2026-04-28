# Snyk REST API Client

A zero-dependency TypeScript client for the **Snyk REST API** (JSON:API).

[![CI](https://github.com/ElJijuna/SnykApiClient/actions/workflows/ci.yml/badge.svg)](https://github.com/ElJijuna/SnykApiClient/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/snyk-rest-api-client)](https://www.npmjs.com/package/snyk-rest-api-client)
[![license](https://img.shields.io/npm/l/snyk-rest-api-client)](./LICENSE)

## Features

- **Full TypeScript** — every request and response is fully typed (JSON:API envelopes included)
- **Read-only** — covers all major GET endpoints for orgs, groups, projects, issues, targets, members, audit logs, and packages
- **Chainable resources** — `snyk.org('id').issues({ severity: 'critical' })` pattern
- **Dual package** — ships CJS + ESM, works in Node.js and browsers
- **Zero runtime dependencies** — uses native `fetch` and `URLSearchParams`
- **Auto-versioned** — the `version` query param is appended automatically to every request
- **Request events** — hook into every HTTP request for logging and monitoring
- **Semantic versioning** — automated releases via Conventional Commits

## Installation

```bash
npm install snyk-rest-api-client
```

## Quick Start

```typescript
import { SnykClient } from 'snyk-rest-api-client';

const snyk = new SnykClient({ token: 'my-snyk-api-token' });

// List organizations
const { data: orgs } = await snyk.orgs();
console.log(orgs[0].attributes.name);

// Get a single org
const { data: org } = await snyk.org('org-id');

// List active projects in an org
const { data: projects } = await snyk.org('org-id').projects({ status: 'active' });

// List critical open issues
const { data: issues } = await snyk.org('org-id').issues({
  severity: 'critical',
  status: 'open',
});

// Get package vulnerabilities by purl
const purl = encodeURIComponent('pkg:npm/lodash@4.17.21');
const { data: pkgIssues } = await snyk.org('org-id').package(purl).issues();

// Get group orgs
const { data: groupOrgs } = await snyk.group('group-id').orgs();

// Get audit logs
const { data: logs } = await snyk.group('group-id').auditLogs({ event: 'org.user.add' });
```

## Authentication

The client uses the Snyk API token passed via the `Authorization: token <api_token>` header:

```typescript
const snyk = new SnykClient({
  token: 'my-snyk-api-token',
  // Optional — defaults shown:
  apiUrl: 'https://api.snyk.io',
  apiPath: 'rest',
  version: '2024-10-15',
});
```

To generate a Snyk API token, go to **Snyk → Account Settings → Auth Token**.

## API Reference

### `SnykClient`

The main client. All methods return Promises resolving to JSON:API envelopes.

#### Organizations

```typescript
// List all orgs (with optional filters)
await snyk.orgs({ slug: 'my-org', limit: 25 });

// Get a single org (await directly or call .get())
const { data: org } = await snyk.org('org-id');
const { data: org } = await snyk.org('org-id').get();
```

#### Projects

```typescript
// List projects in an org
await snyk.org('org-id').projects({ status: 'active', type: 'npm' });
await snyk.org('org-id').projects({ target_id: 'target-id' });
await snyk.org('org-id').projects({ business_criticality: 'high', lifecycle: 'production' });

// Get a single project
const { data: project } = await snyk.org('org-id').project('proj-id');
```

#### Issues

```typescript
// List issues in an org
await snyk.org('org-id').issues({ severity: 'critical', status: 'open' });
await snyk.org('org-id').issues({ scan_item_id: 'proj-id', ignored: false });
await snyk.org('org-id').issues({ updated_after: '2024-01-01T00:00:00.000Z' });
```

#### Targets

```typescript
// List targets in an org
await snyk.org('org-id').targets({ is_private: false, exclude_empty: true });

// Get a single target
const { data: target } = await snyk.org('org-id').target('target-id');
```

#### Members

```typescript
// List members of an org
await snyk.org('org-id').members({ role: 'admin' });
```

#### Packages

```typescript
// Get package info by purl
const purl = encodeURIComponent('pkg:npm/lodash@4.17.21');
const { data: pkg } = await snyk.org('org-id').package(purl);

// Get issues affecting a package
await snyk.org('org-id').package(purl).issues({ severity: 'high' });
```

#### Audit Logs

```typescript
// Org-level audit logs
await snyk.org('org-id').auditLogs({ event: 'project.delete' });
await snyk.org('org-id').auditLogs({ from: '2024-01-01', to: '2024-12-31' });

// Group-level audit logs
await snyk.group('group-id').auditLogs({ user_id: 'user-id' });
```

#### Groups

```typescript
// List all groups
await snyk.groups({ limit: 10 });

// Get a single group (await directly or call .get())
const { data: group } = await snyk.group('group-id');

// List orgs within a group
await snyk.group('group-id').orgs({ slug: 'my-org' });
```

## Pagination

All list endpoints use **cursor-based pagination** (JSON:API `links`). Use `links.next` to iterate:

```typescript
let cursor: string | undefined;
const allProjects = [];

do {
  const response = await snyk.org('org-id').projects({
    limit: 100,
    ...(cursor ? { starting_after: cursor } : {}),
  });
  allProjects.push(...response.data);
  // Extract cursor from next link (e.g. "?starting_after=xyz&...")
  const nextUrl = response.links?.next;
  const match = nextUrl?.match(/starting_after=([^&]+)/);
  cursor = match?.[1];
} while (cursor);
```

## Request Events

Subscribe to every HTTP request for logging, metrics, or debugging:

```typescript
snyk.on('request', (event) => {
  console.log(`[${event.method}] ${event.url} — ${event.durationMs}ms (${event.statusCode})`);
  if (event.error) {
    console.error('Request failed:', event.error.message);
  }
});
```

**Event payload:**

| Field | Type | Description |
|-------|------|-------------|
| `url` | `string` | Full URL requested |
| `method` | `'GET'` | HTTP method |
| `startedAt` | `Date` | Request start timestamp |
| `finishedAt` | `Date` | Request end timestamp |
| `durationMs` | `number` | Duration in milliseconds |
| `statusCode` | `number?` | HTTP status code |
| `error` | `Error?` | Error object if the request failed |

## Error Handling

```typescript
import { SnykApiError } from 'snyk-rest-api-client';

try {
  await snyk.org('nonexistent-id');
} catch (err) {
  if (err instanceof SnykApiError) {
    console.log(err.status);     // 404
    console.log(err.statusText); // 'Not Found'
    console.log(err.message);    // 'Snyk API error: 404 Not Found'
  }
}
```

## TypeScript Types

All domain types are exported:

```typescript
import type {
  // Client
  SnykClientOptions,
  RequestEvent,
  // Envelopes
  SnykResponse,
  SnykCollectionResponse,
  SnykLinks,
  SnykPaginationParams,
  // Organizations
  SnykOrg,
  SnykOrgAttributes,
  SnykOrgsParams,
  // Groups
  SnykGroup,
  SnykGroupsParams,
  // Projects
  SnykProject,
  SnykProjectAttributes,
  SnykProjectsParams,
  SnykProjectStatus,
  SnykProjectBusinessCriticality,
  SnykProjectLifecycle,
  SnykProjectEnvironment,
  // Issues
  SnykIssue,
  SnykIssueAttributes,
  SnykIssuesParams,
  SnykIssueSeverity,
  SnykIssueStatus,
  // Targets
  SnykTarget,
  SnykTargetsParams,
  // Members
  SnykMember,
  SnykMembersParams,
  SnykMemberRole,
  // Packages
  SnykPackage,
  SnykPackageIssuesParams,
  // Audit Logs
  SnykAuditLog,
  SnykAuditLogsParams,
} from 'snyk-rest-api-client';
```

## Contributing

See [CONTRIBUTING.md](./.github/CONTRIBUTING.md) for development guidelines.

## License

[MIT](./LICENSE)
