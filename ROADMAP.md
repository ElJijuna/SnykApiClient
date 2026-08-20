# SnykApiClient — compatibility roadmap

Audit date: 2026-08-20

The compatibility baseline is the official Snyk REST OpenAPI contract. The
client defaults to API version `2024-10-15`, which Snyk recommends as the stable
baseline, while allowing callers to select another dated version.

## Implemented

### Transport

- Token authentication and regional/custom API base URLs.
- Required REST `version` parameter on every request.
- JSON:API request and response handling.
- `GET`, `PATCH`, and `DELETE`, including JSON bodies and `204 No Content`.
- JSON and text response modes for SBOM documents.
- OpenAPI array query serialization using repeated keys.
- Parsed API error bodies on `SnykApiError.body`.
- Request events for every supported HTTP method.

### Snyk Open Source and adjacent REST resources

- Organizations: list and get.
- Groups: list and get; list organizations.
- Projects: list, get, update, and delete.
- Project SBOM export: CycloneDX 1.4/1.5/1.6 JSON or XML and SPDX 2.3 JSON.
- Issues: list and get at organization and group scope.
- Package URL issue lookup with safe PURL encoding and offset pagination.
- Organization Open Source reachability settings (Early Access, read).
- Targets: list, get, and delete.
- Organization and group memberships (read).
- Organization and group audit-log search using the current parameter names.

## Planned REST work

These are valid current REST endpoints but are not yet part of the public
client API:

1. Batch Package URL issue lookup. This endpoint is restricted and is not
   available to all Snyk customers.
2. SBOM test jobs: create a test, poll status, and fetch results (Early Access).
3. Ecosystem package and package-version lookup (Early Access).
4. Open Source Broker and private-registry settings for .NET and Go.
5. Project collection management and project collection membership.
6. Write operations for organization and group memberships.
7. A reusable async paginator for cursor, audit-log, and offset pagination.
8. Optional retry/backoff for `429` and transient `5xx` responses.

## V1-only Snyk Open Source gaps

Some important Snyk Open Source workflows still exist only in the legacy V1
API and require a separate transport because they use different paths,
versioning, bodies, and response shapes:

- Import targets and poll import jobs.
- Project dependency graphs.
- Aggregated project issues and issue paths.
- Dependencies and licenses reports.
- Project activation/deactivation and project settings not exposed by REST.
- Ignore and webhook management.

The recommended next milestone is a deliberate `snyk.v1` namespace so these
models cannot be confused with REST JSON:API resources.

## Verification still needed

- Credentialed smoke tests against at least one real Snyk organization.
- Contract fixtures generated from pinned OpenAPI versions.
- Regional smoke tests for US-02, EU-01, and AU-01 base URLs.
- A published-package check for both ESM and CommonJS consumers.

## References

- REST API reference: https://docs.snyk.io/snyk-api/reference
- REST API behavior and regions: https://docs.snyk.io/snyk-api/rest-api/about-the-rest-api
- Snyk Open Source settings: https://docs.snyk.io/snyk-api/reference/opensourcesettings
- Projects: https://docs.snyk.io/snyk-api/reference/projects
- Issues: https://docs.snyk.io/snyk-api/reference/issues
- SBOM: https://docs.snyk.io/snyk-api/reference/sbom
