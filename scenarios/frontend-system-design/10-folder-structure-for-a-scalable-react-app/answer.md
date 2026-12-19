# Folder structure for a scalable React app

**Organise by feature (business domain) with a small shared layer underneath, and enforce a one-way dependency rule.** A good structure makes the common change local: adding "scheduled transfers" touches one feature folder, not ten type folders.

## Analogy
A **hospital**. You do not group staff by job title in one building ("all nurses here, all forms there"). You have departments (cardiology, radiology) that each hold their own people, equipment and paperwork, plus shared services (pharmacy, security) that every department uses. Departments call shared services, and talk to each other only through reception.

## Top-level layout

```
src/
  app/                  # app shell: providers, router, global styles, entry
    providers/          # QueryClientProvider, ThemeProvider, AuthProvider
    router.tsx          # route table, lazy loaded route components
    App.tsx
  features/             # business domains, each one self contained
    auth/
    accounts/
    transfers/
    cards/
    statements/
    settings/
  shared/               # no business knowledge, reusable anywhere
    ui/                 # Button, Modal, Table, FormField (design system layer)
    hooks/              # useDebounce, useMediaQuery, useLocalStorage
    lib/                # apiClient, formatCurrency, date helpers, logger
    config/             # env.ts (validated env vars), constants
    types/              # truly global types (Money, ApiError)
    styles/             # tokens, reset, themes
  test/                 # test setup, render helpers, msw handlers, fixtures
```

## One expanded feature

```
features/transfers/
  api/
    transfersApi.ts         # fetch functions (createTransfer, getTransfers)
    transfers.queries.ts    # React Query hooks and query keys
  components/
    TransferForm/
      TransferForm.tsx
      TransferForm.test.tsx
      TransferForm.module.css
      useTransferForm.ts    # form logic kept out of JSX
    TransferList.tsx
  hooks/
    useScheduledTransfers.ts
  schemas/
    transfer.schema.ts      # Zod schema, also the source of the TS type
  routes/
    TransfersPage.tsx       # route level component, composes the above
    TransferDetailPage.tsx
  types.ts
  index.ts                  # PUBLIC API: only what other features may use
```

Colocate by default: test, styles and the hook sit next to the component. Move code up one level only when a second consumer appears.

## Where things live

| Thing | Location | Why |
|---|---|---|
| Reusable `Button` | `shared/ui/Button` | No domain knowledge, used everywhere |
| Transfer form | `features/transfers/components/TransferForm` | Domain specific |
| API client (fetch wrapper, auth header, error mapping) | `shared/lib/apiClient.ts` | One place for interceptors and retries |
| Endpoint functions | `features/<x>/api/` | Owned by the feature that uses them |
| `useAccounts` hook | `features/accounts/hooks` or `api/`, exported via `index.ts` | Other features (transfers) import it through the public API |
| Shared types | `shared/types` for generic ones, `features/<x>/types.ts` for domain ones | Avoids a global `types.ts` dumping ground |
| Route definitions | `app/router.tsx` referencing feature route components | One map of the whole app, lazy loaded per feature |
| Providers | `app/providers` | Composition root |
| Test utilities | `src/test` | `renderWithProviders`, MSW handlers, factories |
| Design tokens | `shared/styles/tokens.css` or a theme file | Single source of colours, spacing, type |
| Constants and env | `shared/config` | `env.ts` validates `import.meta.env` or `process.env` once with Zod and exports a typed object |

## Dependency rules

```mermaid
flowchart TD
  app["app (shell, router, providers)"] --> features
  features["features (auth, accounts, transfers, ...)"] --> shared
  app --> shared
  shared["shared (ui, hooks, lib, config)"]
  features -. "public API only (index.ts)" .-> features
```

1. `shared` imports nothing from `features` or `app`.
2. A feature imports from `shared` and, when needed, from **another feature's `index.ts` only**, never its internals (`features/accounts/components/...` is off limits).
3. Features do not import from `app`.
4. Avoid cycles between features. If two features need each other, extract the common part down into `shared` or into a third feature, or communicate through the router or events.
5. Route components (pages) are the only place that composes several features.

**Enforcement:** an ESLint rule (`eslint-plugin-boundaries`, `import/no-restricted-paths`, or `no-restricted-imports` patterns) or `dependency-cruiser` run in CI, plus TypeScript path aliases (`@/features/...`, `@/shared/...`) so deep relative paths (`../../../`) are visible in review. Add a CODEOWNERS entry per feature so ownership is clear.

## Group by type vs group by feature

| | Group by type (`components/`, `hooks/`, `services/`) | Group by feature |
|---|---|---|
| Small app (under about 15 screens) | Simple, fine | A bit of ceremony |
| Large app, many people | Everything for one change is spread across folders, merge conflicts in shared folders | A change is local, ownership is clear |
| Deleting a feature | Hunt through every folder | Delete one folder |
| Reuse discoverability | Easy to see all components | Need a `shared/ui` convention and a design system doc |
| Risk | `components/` becomes a 300 file dump | Duplicated helpers across features if nobody extracts shared code |
| Onboarding | Easy at first | Easy once the rule is explained |

A reasonable hybrid for small apps is to start with type folders inside `src/`, and switch to features when `components/` passes about 30 to 40 files.

## Evolution

- **Rule of three.** Duplicate once, extract to `shared` the third time. Premature abstraction costs more than a copy.
- **Large components.** Split by responsibility: container (data) and presentational parts, move logic into a hook, move constants and schemas out. A 1,500 line file is a symptom of missing feature boundaries.
- **Monorepo.** Move to workspaces (pnpm, Nx or Turborepo) when you have several apps sharing a design system, when teams need independent versioning, or when build times demand caching per package. Typical packages: `ui`, `config` (eslint, tsconfig), `api-client`, and the apps. Do not start there.
- **Next.js App Router.** `app/` holds routes only (thin `page.tsx` files that import from `features/`). Keep features in `src/features`, and use private folders (`_components`) for route-only code.
- **Barrel files.** Use one `index.ts` per feature as its public API. Avoid barrels inside a feature and in `shared/ui` if they hurt tree shaking or slow down the dev server and tests; import directly from the file there.
- **Naming.** `PascalCase.tsx` for components, `camelCase.ts` for modules, `useThing.ts` for hooks, `thing.test.tsx` next to the code, one component per file, folder name equals main export.

## Key points
- Feature folders make change local and ownership clear.
- The dependency direction (app, then features, then shared) is the real architecture. The folder names are just where it lives.
- Public APIs (`index.ts`) let you refactor a feature internally without breaking others.
- Automate the rules. Conventions that need memory fail under deadline pressure.
- Types and schemas colocated with the feature they describe, generated from the API contract where possible (OpenAPI codegen into `shared/api` or per feature).
- Structure is cheap to change early and costly late: revisit it every quarter.

## What to say in the interview
"I group by feature with a thin shared layer: `app` for the shell, `features` for domains like transfers and cards, and `shared` for the design system, hooks and the API client. Each feature owns its components, API calls, schemas and tests, and exposes a small `index.ts`. The dependency rule is one-way: app to features to shared, and features only touch each other through public exports. I enforce that in CI with ESLint boundaries or dependency-cruiser, because a rule that is not automated is not a rule. I extract shared code on the third use, and I would move to a monorepo only when several apps or teams need independent packages."

## Common mistakes
- A `utils/` or `helpers/` folder that becomes a dumping ground with no owner.
- Deep imports into another feature's internals, which creates hidden coupling and cycles.
- Over-abstracting too early: a `shared` layer full of components used exactly once.
- Barrel files everywhere, causing circular imports and hurting tree shaking.
- A single global `types.ts` or `constants.ts`.
- Folder structure copied from a blog post with no rules, so it decays in months.
- Putting business logic in components instead of hooks or plain functions, which makes testing hard.

## Common follow-up questions
- How do you enforce the import rules so the structure does not rot? (lint boundaries, dependency-cruiser in CI, CODEOWNERS)
- When would you split this into a monorepo with packages? (multiple apps, shared design system, independent releases, cached builds)
- Where do API calls, types and tests live? (feature `api/`, `types.ts` or schemas, colocated tests with a shared `test/` utility folder)
- How does this change with the Next.js App Router? (routes in `app/`, features outside, thin pages, server and client component split inside features)
