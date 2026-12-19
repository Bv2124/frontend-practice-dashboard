# CI/CD and how to minimise pipeline failures

**CI runs automated checks on every change so broken code never reaches the main branch, and CD turns every green main build into a release you can ship (or ships) with one safe, reversible step.** A good pipeline is fast, deterministic, and fails only when the code is genuinely wrong.

## Analogy
An **airport security and boarding process**. Cheap checks come first (ticket scan, then bag scan), the slow ones (gate boarding) come last, everyone goes through the same lanes so results are predictable, and if something is wrong you pull the passenger before the plane leaves rather than after it has taken off.

## Pipeline stages

```mermaid
flowchart LR
  A["Commit or PR"] --> B["Install and cache"]
  B --> C["Static checks: lint, types, format"]
  C --> D["Unit and component tests"]
  D --> E["Build once"]
  E --> F["Preview deploy plus e2e smoke and a11y"]
  F --> G["Merge to main"]
  G --> H["Deploy to staging"]
  H --> I["Smoke tests and approval"]
  I --> J["Production: canary then full"]
  J --> K["Monitor, auto rollback"]
```

| Stage | What it does | Target time |
|---|---|---|
| Install | `npm ci` (lockfile exact), restore dependency cache | under 1 min |
| Static checks | ESLint, `tsc --noEmit`, Prettier check, optionally `npm audit` and secret scanning (parallel jobs) | 1 to 2 min |
| Unit and component tests | Vitest or Jest with Testing Library, coverage threshold on changed code | 2 to 4 min |
| Build | Production build, bundle size budget check, source maps produced | 2 to 4 min |
| Preview deploy | Per-PR URL (unique environment) | 1 to 2 min |
| E2E smoke | Playwright against the preview: login, core journey, a11y scan (axe), maybe Lighthouse budgets | 3 to 6 min, sharded |
| Staging deploy | The **same artifact** as the build stage, with staging config injected at deploy or runtime | 2 min |
| Post-deploy smoke | A few synthetic checks against staging | 1 to 2 min |
| Production | Manual approval (or automatic for continuous deployment), canary 5 to 10 percent, then 100 percent | 5 to 15 min with watching |

Total CI feedback on a PR should be under 10 minutes. Anything slower and developers batch work and skip it.

## How to minimise failures

**Prevent failures before CI (shift left)**
- Pre-commit hooks (husky + lint-staged) run lint and format on staged files only; `pre-push` can run type check.
- Same Node and package manager version everywhere: `.nvmrc` or `engines`, `packageManager` field with Corepack.
- Editor and ESLint config committed to the repo, so local equals CI.
- A fast local command identical to CI (`npm run verify` runs lint, types, tests).

**Remove false failures (pipeline hygiene)**
- Commit the lockfile and use `npm ci`, never `npm install`. Pin versions or use Renovate/Dependabot with grouped, tested updates instead of surprise upgrades.
- Pin CI images and action versions (by tag or SHA), not `latest`.
- **Flaky tests:** no real timers or network in unit tests (fake timers, MSW), no shared state between tests, no arbitrary `sleep`, wait for conditions (`findBy*`, Playwright auto-waiting). Track flaky tests, quarantine them in a non-blocking job with an owner and deadline, and fix or delete. Automatic retries are acceptable for e2e (max 1 or 2) but must **report** a retry as a warning so flakiness stays visible.
- Deterministic builds: no network calls at build time to flaky third parties, mock or snapshot external data, avoid dates and random values in snapshots.
- Environment parity: Docker image or devcontainer for CI, environment variables validated at build (Zod schema) so a missing variable fails immediately with a clear message, not at runtime.
- Isolation: unique test data per run, run e2e against an isolated preview with a seeded mock or sandbox backend.
- Contract tests (OpenAPI schema or Pact) so a backend change fails the backend pipeline, not the frontend's.

**Catch real bugs earlier**
- Test pyramid: many unit tests, a medium number of component tests, a thin layer of e2e for critical journeys.
- Type-safe API clients generated from the contract.
- Visual regression on key components, bundle size budgets, and Lighthouse or Core Web Vitals budgets as gates that fail with an actionable message.

## Speed
- Cache `node_modules`/package store and build caches (`.next/cache`, Turborepo remote cache) keyed on the lockfile hash.
- Run independent jobs in parallel (lint, types, unit tests), and shard e2e tests across workers.
- In a monorepo, run only **affected** projects (`nx affected`, `turbo --filter=...[origin/main]`).
- Cancel superseded runs on the same branch (`concurrency` group), fail fast across the job matrix.
- Keep the slow tests on a nightly schedule, not on every push, only if the critical path is covered at PR time.

## Deployment strategy
- **Build once, promote the artifact.** Do not rebuild per environment. Configuration (API base URL, feature flags) is injected at deploy time or fetched at runtime, so what you tested is exactly what ships.
- **Static frontend** goes to object storage plus CDN with content-hashed filenames (`app.3f9a1c.js`) and long cache lifetimes. `index.html` is short-lived or `no-cache`, so a release flips atomically by switching which HTML points at which assets. Keep old assets for a few releases so users with an open tab do not get 404s on lazy chunks.
- **Preview deployments** per PR for designers and QA.
- **Feature flags** decouple deploy from release: merge dark, turn on for 5 percent, then everyone. Flags are also the fastest rollback.
- **Canary or blue/green** for SSR apps: send a slice of traffic to the new version and compare error rate and latency.
- **Rollback:** one command or button that re-points to the previous artifact (target under 5 minutes). Practise it. Database or API changes must be backward compatible (expand, then contract) so rolling the frontend back is always safe.
- **Branching:** trunk-based development with short-lived branches and small PRs beats long-lived release branches for frontends.

## Quality gates and rules
- Branch protection: required status checks, at least one review, up to date with main, no direct pushes, CODEOWNERS for sensitive areas.
- Merge queue or "require branches to be up to date" so two green PRs cannot combine into a red main.
- Secrets in the CI secret store, scoped per environment, never echoed, never in the repo. Use OIDC federation to the cloud provider instead of long-lived keys, and least-privilege deploy roles.
- Required checks stay small and trustworthy. Non-blocking noise is worse than no check.

## After release
- Error tracking (Sentry) with release tagging and source maps uploaded, and an alert on new error groups per release.
- Real user monitoring: Core Web Vitals (LCP, INP, CLS), JS error rate, API failure rate by version.
- Synthetic checks on the login and checkout paths.
- **Automatic rollback or flag kill** when error rate or a key business metric crosses a threshold during canary.
- Blameless post-incident review and a test added for every escaped bug.

## Key points
- Order stages cheapest first and fail fast. Parallelise what is independent.
- Reproducibility (lockfile, pinned versions, same artifact) removes most "mystery" failures.
- A red pipeline must mean "the code is wrong". Treat flakiness as a bug with an owner.
- Separate deploy from release with flags, and keep rollback boring and fast.
- Measure the pipeline itself: duration, failure rate, flaky rate, and time to recovery.
- Continuous **delivery** means every green build is releasable with a button. Continuous **deployment** releases automatically with no button.

## What to say in the interview
"I order the pipeline by cost: lint, types and unit tests in parallel in the first few minutes, then one production build, then a preview deploy with a small Playwright smoke and accessibility scan, then staging and a canary in production. I build once and promote the same artifact, with config injected per environment. To reduce failures I commit the lockfile and use `npm ci`, pin the Node version and action versions, mock the network in tests, and treat flaky tests as bugs: quarantine, assign an owner, fix. I speed it up with dependency and build caching, sharded e2e and affected-only builds. For release safety I use feature flags, a canary with automatic rollback on error rate, and a one-click rollback to the previous artifact, and I keep API changes backward compatible so rollback is always possible."

## Common mistakes
- Using `npm install` in CI, so a transitive update breaks the build overnight.
- Rebuilding for each environment, so production runs code nobody tested.
- Retrying everything until it passes and never looking at why it failed.
- Giant e2e suites on every PR that take 30 minutes and flake.
- Putting secrets in the repository or in client-side environment variables.
- No rollback plan, or a rollback that needs a rebuild.
- Deleting old hashed assets immediately, so open tabs break on the next lazy import.
- No monitoring after the deploy, so the first alert is an angry customer.

## Common follow-up questions
- How do you deal with a flaky end-to-end test that blocks everyone? (quarantine to a non-blocking job, assign an owner, find the root cause such as a race or shared data, fix or delete)
- How would you roll back a bad frontend release in under five minutes? (immutable artifacts, re-point the CDN or alias to the previous build, or turn off the flag)
- How do you speed up a 25 minute pipeline? (parallelise, cache, shard, affected-only, drop redundant jobs, move slow checks off the critical path)
- What is the difference between continuous delivery and continuous deployment? (manual approval before production versus fully automatic)
