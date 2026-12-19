# CI/CD and how to minimise pipeline failures

Your team of ten ships a React/Next.js web app several times a week. The pipeline is slow (25 minutes) and fails about one run in four, and many of those failures are not real bugs: flaky tests, a dependency that changed overnight, "works on my machine" environment differences. Developers have started re-running pipelines until they go green, and last month a bad release reached production.

## Task
Design the CI/CD pipeline and the practices that make it fast and trustworthy.

1. Draw the **pipeline stages** from commit to production and say what each stage checks and how long it should take.
2. Explain **how to minimise failures**: both the causes you can prevent before pushing, and the sources of false failures in the pipeline itself.
3. Describe the **deployment strategy** for the frontend (artifact, environments, preview deployments, feature flags, canary or blue/green, rollback).
4. Say how you would **speed up** the pipeline (caching, parallelism, affected-only builds).
5. Explain **branch protection and review rules**, and how you handle flaky tests.
6. State what you would **monitor after release** and when you would roll back automatically.

## What a strong answer covers
- Fail fast ordering and the test pyramid.
- Reproducibility: lockfiles, pinned Node version, build once and promote the same artifact.
- Quality gates versus noise: a red build must mean something.
- Safe release mechanics: previews, flags, gradual rollout, quick rollback.
