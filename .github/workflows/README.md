# GitHub Actions Workflows

## Active Workflows

### `quality.yml`
Runs lint, TypeScript checks, commit message validation, and the production
build on pull requests targeting `main`.

### `coverage.yml`
Runs Vitest with an 80% minimum line coverage gate and comments coverage for
changed files directly on the pull request.

### `reviewdog.yml`
Posts ESLint findings as review comments on changed lines in pull requests.

### `codeql.yml`
Runs GitHub CodeQL security analysis on pull requests and weekly on Mondays.

### `integration.yml`
Runs the database-backed tests against a throwaway PostgreSQL container on pull
requests. It is a signal, not a merge gate, until the suite is proven stable.

### `dependency-review.yml`
Checks dependency changes in pull requests for known vulnerabilities and
unsupported licenses.

### `cla.yml`
Asks first-time contributors to sign the [CLA](../../CLA.md) by commenting on
their pull request. Signatures are stored in `signatures/version1/cla.json` on
the `cla-signatures` branch, which must stay unprotected. Pull requests from
`hadianr` and any `[bot]` account pass without signing.

### Dependabot
`.github/dependabot.yml` opens weekly update pull requests for npm packages and
GitHub Actions.

### `finalize-release.yml`
Tags the release and dispatches `release.yml` after a release PR merges into
`main`.

### `release.yml`
Publishes a GitHub Release when a version tag is pushed, or when
`finalize-release.yml` dispatches it after a release PR merges. The dispatched
run checks out the existing tag so the package version and changelog match.

Release PRs (`release/vX.Y.Z`) keep the existing `Quality Gate` check but run
only a lightweight metadata and lockfile validation. The normal build, coverage,
reviewdog, dependency, and CodeQL PR jobs are skipped for release-only changes.
CodeQL still runs after the merge on pushes to `main`.

To block production merges/deployments until quality passes, configure the
GitHub `main` branch protection rule with the required check:
`Quality Gate / Lint, typecheck, and build`. Also require
`Coverage / Report Vitest coverage`, `PR Code Review / ESLint review comments`,
and `CodeQL / Analyze JavaScript and TypeScript`.

---

**Last Updated**: 2026-11-23
