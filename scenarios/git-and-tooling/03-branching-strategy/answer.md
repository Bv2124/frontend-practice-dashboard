# Branching strategy

**A branching strategy is the team's agreement on which branches exist, how code flows between them, and how it reaches production.** The right choice follows from how you release: continuous deployment favours short lived branches, versioned releases favour release branches.

## Analogy
Think of a motorway system. **Git Flow** is a network of motorways, slip roads and a dedicated lane for each release: very controlled but a lot to manage. **GitHub Flow** is one main road with short side streets that merge back quickly. **Trunk based** is a single road where everyone drives in the same lane and hazards are handled with traffic lights (feature flags), not by building another road.

## The three models

### Git Flow
Long lived `main` (production) and `develop` (integration), plus `feature/*`, `release/*` and `hotfix/*` branches.

```mermaid
gitGraph
  commit id: "v1.0"
  branch develop
  checkout develop
  commit id: "dev work"
  branch feature-login
  checkout feature-login
  commit id: "login"
  checkout develop
  merge feature-login
  branch release-1-1
  checkout release-1-1
  commit id: "bugfix"
  checkout main
  merge release-1-1 tag: "v1.1"
  checkout develop
  merge release-1-1
```

### GitHub Flow
One long lived branch, `main`, which is always deployable. Every change is a short branch, a pull request, review, CI, merge, deploy.

```mermaid
flowchart LR
  A[main] --> B[feature branch]
  B --> C[Pull request + CI + review]
  C --> D[Merge to main]
  D --> E[Deploy]
```

### Trunk based development
Everyone commits to `main` (the trunk) at least daily, either directly or through branches that live a few hours. Unfinished work ships behind **feature flags**. Releases are cut from the trunk, sometimes via a short lived `release/*` branch.

## Comparison
| | Git Flow | GitHub Flow | Trunk based |
|---|---|---|---|
| Long lived branches | `main`, `develop` (+ release/hotfix) | `main` | `main` |
| Branch lifetime for features | days to weeks | hours to days | hours (under about 2 days) |
| Release cadence | scheduled releases | on every merge | continuous |
| Hotfix | `hotfix/*` from main, merged back to both | normal PR to main | normal small PR, flag off or revert |
| Merge pain | high (big, late merges) | low | lowest |
| Needs strong CI and tests | helpful | required | essential |
| Needs feature flags | rarely | sometimes | yes |
| Best for | versioned products, several supported versions, mobile, desktop | web apps, SaaS | high performing teams doing CD |

## Recommendation for this team
**GitHub Flow with trunk based habits.** The product is a web app deployed several times a week, so there is no need to maintain `develop` or support old versions. Concretely:

- `main` is protected and always deployable.
- Branches are short lived, named `feat/search-bar`, `fix/cart-total`, `chore/bump-vite`.
- Every change goes through a pull request with at least one review and passing CI (lint, type check, tests, build).
- Keep PRs small (a few hundred lines at most). Large features are split and hidden behind a feature flag.
- Squash merge to keep `main` readable (or rebase then merge, see the merge vs rebase scenario).
- Deploy `main` automatically to staging, and promote to production on a button or on tag.
- Hotfix: branch from `main`, PR with fast track review, deploy. Roll back by reverting the merge commit.

```bash
git switch main && git pull
git switch -c fix/cart-total
# ...commit...
git push -u origin fix/cart-total
# open PR, CI runs, review, squash merge, auto deploy
```

## Supporting practices
- **Branch protection:** no direct pushes to `main`, require PR, required status checks, required reviews, linear history if desired, and block force pushes.
- **Feature flags:** merge incomplete work safely and enable per user, per percentage or per environment. Clean up old flags.
- **Conventional commits** (`feat:`, `fix:`) make changelogs and automated versioning easy.
- **CODEOWNERS** to request reviews from the right people.
- **Preview deployments** per pull request for design and QA review.

## When to choose something else
- Mobile apps, desktop software, libraries and on premise products ship versions that live for months. Use release branches (`release/2.3`) and backport fixes, which is Git Flow like.
- Teams without good automated tests may find trunk based risky. Improve tests first.

## What to say in the interview
"I would pick based on the release model. For a web product that deploys often I prefer GitHub Flow leaning towards trunk based: one protected `main`, short lived branches, small reviewed pull requests, CI as a gate, feature flags for unfinished work, and rollback by reverting. Git Flow makes sense when we must support several released versions, like a mobile app or a library, but it adds long lived branches and painful merges, which I avoid for continuous delivery."

## Common mistakes
- Letting feature branches live for weeks, then facing a huge merge.
- Choosing Git Flow because it is famous, when nobody supports more than one version.
- Trunk based development without tests or flags, so `main` breaks in production.
- No branch protection, so someone force pushes to `main`.
- Giant pull requests that nobody can review properly.
- Leaving feature flags in the code forever.

## Common follow-up questions
- How do feature flags enable trunk based development?
- How would you handle a production hotfix?
- Which model for a mobile app with App Store versions?
- Squash merge, merge commit or rebase: which do you use and why?
- What would you protect on `main`?
