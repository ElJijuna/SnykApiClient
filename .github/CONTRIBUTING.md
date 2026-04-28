# Contributing

Thank you for considering a contribution to **snyk-rest-api-client**!

## Development setup

```bash
git clone https://github.com/ElJijuna/SnykApiClient.git
cd SnykApiClient
npm install
```

## Running tests

```bash
npm test              # run tests once
npm run test:coverage # run with coverage report
```

All new code must be covered by tests. Tests live in `tests/` and follow the same file structure as `src/`.

## Building

```bash
npm run build   # compiles CJS + ESM to dist/
npm run docs    # generates TypeDoc documentation to docs/
```

## Adding a new endpoint

1. **Add a domain type** in `src/domain/` — one interface per file (e.g. `SnykFooAttributes.ts`, `SnykFoo.ts`, `SnykFoosParams.ts`).
2. **Add the method** to the appropriate resource class in `src/resources/`, or directly to `SnykClient.ts`.
3. **Export any new types** from `src/index.ts`.
4. **Write tests** in `tests/SnykClient.test.ts` — mock `fetch` and assert the correct URL (including `version` param) is called.
5. **Update the README** `API Reference` section.

## Commit conventions

This project follows [Conventional Commits](https://www.conventionalcommits.org/):

| Prefix | Version bump |
|--------|-------------|
| `feat:` | minor |
| `fix:` | patch |
| `feat!:` / `BREAKING CHANGE:` | major |
| `docs:`, `chore:`, `refactor:`, `test:` | no release |

Examples:
```
feat: add org members endpoint
fix: encode purl in package resource path
docs: add pagination example to README
```

## Code style

- TypeScript strict mode — no `any`, prefer `unknown`
- No runtime dependencies
- All public API surface must have JSDoc comments
- One interface/type per file in `src/domain/`
- Resource methods follow the pattern: `GET /rest/...` documented in the JSDoc
- Every request automatically receives the `version` query param — do not pass it manually
