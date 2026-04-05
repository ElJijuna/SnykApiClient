# SnykApiClient — Roadmap

> TypeScript REST API client for Snyk, modeled after JiraDataCenterApiClient.

---

## Reference

- **Base pattern:** `/Users/pilmee/Documents/GitHub/JiraDataCenterApiClient`
- **Snyk REST API docs:** https://apidocs.snyk.io/
- **Auth:** `Authorization: token <api_token>` (Bearer-like, not Basic)
- **Base URL:** `https://api.snyk.io`
- **API path:** `rest`
- **API version:** required query param on every request, e.g. `?version=2024-10-15`
- **Response format:** JSON:API (`data`, `links`, `meta`, `jsonapi`)

---

## Phase 1 — Project Config

Files to create:

| File | Notes |
|------|-------|
| `package.json` | name: `snyk-rest-api-client`, same devDeps as Jira client (tsup, jest, typedoc, semantic-release) |
| `tsconfig.json` | Copy from Jira — target ES2020, bundler moduleResolution |
| `jest.config.ts` | Same as Jira — `ts-jest`, `testMatch: ['**/tests/**/*.test.ts']` |
| `.gitignore` | `node_modules/`, `dist/`, `docs/`, `coverage/`, `.env` |
| `.releaserc.json` | Same as Jira — branches: `["main"]`, semantic-release plugins |
| `typedoc.json` | Entry: `src/index.ts`, out: `docs`, excludeInternal/Private/Protected |

---

## Phase 2 — Domain Types (`src/domain/`)

All responses follow JSON:API. Base generics live in `Pagination.ts`.

### `Pagination.ts`
```typescript
SnykLinks { self?, first?, last?, prev?, next?, related? }
SnykMeta  { count? }
SnykResponse<T>           { data: T; links?: SnykLinks; jsonapi?: { version: string } }
SnykCollectionResponse<T> { data: T[]; links?: SnykLinks; meta?: SnykMeta; jsonapi?: ... }
SnykResourceRef           { type: string; id: string }
```

### `Organization.ts`
```typescript
SnykOrgAttributes { name, slug, is_personal, created }
SnykOrg           = resource<'org', SnykOrgAttributes>
SnykOrgResponse   = SnykResponse<SnykOrg>
SnykOrgsResponse  = SnykCollectionResponse<SnykOrg>
OrgsParams        { starting_after?, ending_before?, limit?, slug?, name? }
```

### `Group.ts`
```typescript
SnykGroupAttributes { name, created }
SnykGroup           = resource<'group', SnykGroupAttributes>
SnykGroupResponse   = SnykResponse<SnykGroup>
SnykGroupsResponse  = SnykCollectionResponse<SnykGroup>
GroupsParams        { starting_after?, ending_before?, limit?, name? }
```

### `Target.ts`
```typescript
SnykTargetAttributes { display_name, url, created, is_private }
SnykTarget           = resource<'target', SnykTargetAttributes>
SnykTargetResponse   = SnykResponse<SnykTarget>
SnykTargetsResponse  = SnykCollectionResponse<SnykTarget>
TargetsParams        { starting_after?, ending_before?, limit?, display_name?, url?,
                       is_private?, created_gte?, created_lte?, exclude_empty?, remoteUrl? }
```

### `Project.ts`
```typescript
SnykProjectStatus              = 'active' | 'inactive'
SnykProjectBusinessCriticality = 'critical' | 'high' | 'medium' | 'low'
SnykProjectLifecycle           = 'production' | 'development' | 'sandbox'
SnykProjectEnvironment         = 'frontend' | 'backend' | 'internal' | 'external' |
                                  'mobile' | 'saas' | 'onprem' | 'hosted' | 'distributed'
SnykProjectTag                 { key, value }
SnykProjectAttributes          { name, type, status, business_criticality[], lifecycle[],
                                  environment[], origin, created, read_only,
                                  target_reference, target_file, tags? }
SnykProjectRelationships       { target: { data: ref }, org: { data: ref } }
SnykProject                    = resource<'project', attrs, rels>
SnykProjectResponse            = SnykResponse<SnykProject>
SnykProjectsResponse           = SnykCollectionResponse<SnykProject>
ProjectsParams                 { starting_after?, ending_before?, limit?, slug?, status?,
                                  names_start_with?, target_id?, target_file?,
                                  target_reference?, 'tags.key'?, 'tags.value'?, type?,
                                  expand?: 'target', business_criticality?, environment?,
                                  lifecycle? }
```

### `Issue.ts`
```typescript
SnykIssueSeverity    = 'critical' | 'high' | 'medium' | 'low' | 'info'
SnykIssueStatus      = 'open' | 'resolved'
SnykIssueProblem     { type, id, source, url?, disclosed_at?, discovered_at?, updated_at? }
SnykIssueRemedy      { type, description, details? }
SnykIssueCoordinate  { remedies?, representations? }
SnykIssueAttributes  { title, status, severity, ignored, created_at, updated_at,
                       description?, coordinates?, problems[], key?, classes?,
                       effective_severity_level? }
SnykIssueRelationships { organization?, scan_item? }
SnykIssue             = resource<'issue', attrs, rels>
SnykIssueResponse     = SnykResponse<SnykIssue>
SnykIssuesResponse    = SnykCollectionResponse<SnykIssue>
IssuesParams          { starting_after?, ending_before?, limit?, scan_item_id?,
                        scan_item_type?, type?, status?, severity?, ignored?,
                        created_after?, created_before?, updated_after?, updated_before? }
```

### `User.ts`
```typescript
SnykMemberRole       = 'admin' | 'collaborator' | 'viewer' |
                       'restricted_collaborator' | 'org_admin' | 'org_collaborator' | 'org_viewer'
SnykMemberAttributes { email, name, username, role, created }
SnykMember           = resource<'member', SnykMemberAttributes>
SnykMembersResponse  = SnykCollectionResponse<SnykMember>
MembersParams        { starting_after?, ending_before?, limit?, role? }
```

### `AuditLog.ts`
```typescript
SnykAuditLogAttributes     { created, event, content: Record<string, unknown> }
SnykAuditLogRelationships  { user?: { data: ref } }
SnykAuditLog               = resource<'audit_log_search_result', attrs, rels>
SnykAuditLogsResponse      = SnykCollectionResponse<SnykAuditLog>
AuditLogsParams            { starting_after?, ending_before?, limit?, event?,
                             exclude_event?, from?, to?, user_id?, project_id? }
```

### `Package.ts`
```typescript
SnykPackageAttributes  { name, purl, version? }
SnykPackage            = resource<'package', SnykPackageAttributes>
SnykPackageResponse    = SnykResponse<SnykPackage>
PackageIssuesParams    { starting_after?, ending_before?, limit?, severity? }
```

---

## Phase 3 — Security & Error (`src/security/`, `src/errors/`)

### `Security.ts`
- Same structure as Jira's Security, but auth is `token <api_token>` (not Basic)
- Accept header: `application/vnd.api+json`
- Content-Type: `application/vnd.api+json`
- Validates URL on construction (throws `TypeError` if invalid)

### `SnykApiError.ts`
- Same as `JiraApiError` — wraps non-2xx HTTP responses
- Fields: `status: number`, `statusText: string`
- Message: `Snyk API error: ${status} ${statusText}`

---

## Phase 4 — Resource Classes (`src/resources/`)

### `OrgResource.ts`
Implements `PromiseLike<SnykOrg>` — awaitable directly.

Methods:
```typescript
get()                        → SnykOrg
projects(params?)            → SnykProjectsResponse
project(projectId)           → ProjectResource   (PromiseLike<SnykProject>)
issues(params?)              → SnykIssuesResponse
targets(params?)             → SnykTargetsResponse
target(targetId)             → SnykTargetResponse
members(params?)             → SnykMembersResponse
auditLogs(params?)           → SnykAuditLogsResponse
package(purl)                → PackageResource   (PromiseLike<SnykPackage>)
```

### `ProjectResource.ts` (nested under Org)
Implements `PromiseLike<SnykProject>`.

Methods:
```typescript
get()   → SnykProject
```

### `GroupResource.ts`
Implements `PromiseLike<SnykGroup>` — awaitable directly.

Methods:
```typescript
get()              → SnykGroup
orgs(params?)      → SnykOrgsResponse
auditLogs(params?) → SnykAuditLogsResponse
```

### `PackageResource.ts` (nested under Org)
Implements `PromiseLike<SnykPackage>`.

Methods:
```typescript
get()            → SnykPackage
issues(params?)  → SnykIssuesResponse
```

---

## Phase 5 — Main Client (`src/SnykClient.ts`, `src/index.ts`)

### `SnykClient` constructor options
```typescript
interface SnykClientOptions {
  token: string;
  apiUrl?:   string;  // default: 'https://api.snyk.io'
  apiPath?:  string;  // default: 'rest'
  version?:  string;  // default: '2024-10-15'
}
```

### Internal request method
- Appends `?version=<version>` to every request (merged with other params)
- Uses `fetch` natively (zero deps)
- Emits `request` events (same pattern as Jira)

### Public API
```typescript
// Organizations
snyk.orgs(params?)         → SnykOrgsResponse
snyk.org(orgId)            → OrgResource           // awaitable + chainable

// Groups
snyk.groups(params?)       → SnykGroupsResponse
snyk.group(groupId)        → GroupResource         // awaitable + chainable

// Example usage:
const org     = await snyk.org('org-id');
const issues  = await snyk.org('org-id').issues({ severity: 'critical' });
const project = await snyk.org('org-id').project('proj-id');
const pkg     = await snyk.org('org-id').package('pkg:npm/lodash@4.17.21').issues();
const grpOrgs = await snyk.group('grp-id').orgs();
const logs    = await snyk.group('grp-id').auditLogs({ event: 'org.user.add' });
```

### Events
Same `on('request', callback)` pattern as `JiraClient`:
```typescript
snyk.on('request', ({ url, method, durationMs, statusCode, error }) => { ... });
```

### `src/index.ts`
Export everything: `SnykClient`, `SnykApiError`, `Security`, all resource classes, all domain types.

---

## Phase 6 — Tests (`tests/SnykClient.test.ts`)

Pattern identical to `JiraClient.test.ts`:
- Mock `global.fetch` with `jest.fn()`
- `mockOk(data)` / `mockError(status, text)` helpers
- One `describe` block per method group
- Assert correct URL (including `version` param), method, and response shape

Coverage targets:
- `constructor` — invalid URL throws, default version applied
- `on('request')` — emits on success and error
- `error handling` — `SnykApiError` thrown for non-2xx
- `orgs()` / `org()` — list + await resource + chain methods
- `groups()` / `group()` — list + await resource + chain methods
- `org().projects()` / `org().project()` / `org().issues()` / `org().targets()` / `org().target()` / `org().members()` / `org().auditLogs()`
- `org().package().get()` / `org().package().issues()`
- `group().orgs()` / `group().auditLogs()`

---

## Phase 7 — GitHub Actions (`.github/workflows/`)

### `ci.yml`
- Trigger: push to non-main branches + PRs to main
- Steps: checkout → Node 20 → `npm ci` → `npm test`

### `release.yml`
- Trigger: push to `main`
- Steps: checkout (full history) → Node 20 → `npm ci` → test → build → semantic-release → create changelog PR → typedoc → upload pages artifact → deploy to GitHub Pages

---

## Phase 8 — Documentation

### `README.md`
Sections:
1. Badges (CI, npm, license)
2. Features
3. Installation
4. Quick Start (full working example)
5. Authentication
6. API Reference (grouped: Orgs, Groups, Projects, Issues, Targets, Members, Packages, Audit Logs)
7. Pagination (JSON:API cursor-based, `links.next`)
8. Request Events
9. Error Handling
10. TypeScript Types
11. Contributing / License

### `.github/CONTRIBUTING.md`
- Dev setup, test/build commands
- "Adding a new endpoint" guide
- Conventional Commits table

### `.github/pull_request_template.md`
- What does this PR do?
- Related issue
- Checklist (tests pass, types exported, README updated, commits follow convention)

---

## File Tree Summary

```
SnykApiClient/
├── .github/
│   ├── CONTRIBUTING.md
│   ├── pull_request_template.md
│   └── workflows/
│       ├── ci.yml
│       └── release.yml
├── src/
│   ├── domain/
│   │   ├── AuditLog.ts
│   │   ├── Group.ts
│   │   ├── Issue.ts
│   │   ├── Organization.ts
│   │   ├── Package.ts
│   │   ├── Pagination.ts
│   │   ├── Project.ts
│   │   ├── Target.ts
│   │   └── User.ts
│   ├── errors/
│   │   └── SnykApiError.ts
│   ├── resources/
│   │   ├── GroupResource.ts
│   │   ├── OrgResource.ts
│   │   ├── PackageResource.ts
│   │   └── ProjectResource.ts
│   ├── security/
│   │   └── Security.ts
│   ├── index.ts
│   └── SnykClient.ts
├── tests/
│   └── SnykClient.test.ts
├── .gitignore
├── .releaserc.json
├── jest.config.ts
├── package.json
├── README.md
├── tsconfig.json
└── typedoc.json
```
