# Micro-frontends

**Micro-frontends split a large web app into independently built and deployed pieces that are composed into one product at build time, on the server or in the browser at runtime.** They solve an organisational scaling problem (many teams, one release train), and they cost complexity, so adopt them only when that problem is real.

## Analogy
A **shopping mall**. Each shop (team) fits out and restocks on its own schedule, but the mall (shell) provides the building, signage, entrances and security (navigation, auth, design tokens). If one shop closes for repairs, the mall stays open. The price is that every shop needs some rules (consistent look, shared fire exits) and a bit of wasted floor space.

## When to use, and when not

| Use when | Avoid when |
|---|---|
| Many teams (roughly 5 or more) blocking each other | One or two teams |
| Different release cadences or tech stacks (legacy to modern migration) | A small app where a monolith builds in a minute |
| Clear business domains with few interactions | Highly interconnected UI, shared state everywhere |
| You have platform engineers to own the shell and tooling | No platform capacity: the overhead will eat the gains |

**Say it out loud**: micro-frontends are a *people* solution. A **modular monolith** (one repository and deployment, strict module boundaries, lint rules, ownership with CODEOWNERS, Nx or Turborepo caching) often gives 80 percent of the benefit with 20 percent of the cost, and should be the default comparison.

## Integration options

| Approach | How | Pros | Cons |
|---|---|---|---|
| Build-time packages | Each team publishes an npm package; shell installs them | Simple, one bundle, type safe | Coupled releases: shell must rebuild and redeploy to get a new version. Not independent deployment |
| Server side composition | Edge or server stitches HTML fragments (SSI, ESI, Podium, Next.js zones/rewrites) | Good SEO and first paint, no client framework coupling | Server infrastructure, cross-fragment interactivity harder |
| Iframes | Each app in an iframe | Perfect isolation, any stack | Poor UX (scroll, focus, responsive, deep links), accessibility and performance overhead; fine for third party or legacy embeds |
| Runtime composition (JS) | Shell loads remote bundles in the browser: **Webpack/Rspack Module Federation**, import maps, single-spa, native federation | Truly independent deploys, share dependencies | Version skew, runtime failures, more moving parts |
| Web Components | Each MFE exposes custom elements | Framework agnostic contract | Shadow DOM and SSR awkwardness, styling and a11y details |

**Choice for the bank**: runtime composition with **Module Federation** (the stack is all React, the app is behind login so SEO is irrelevant, and independent deploys are the key requirement), with route-level splitting, and Next.js zones or server composition for the public onboarding pages where SEO matters.

## Architecture

```mermaid
flowchart TD
  B[Browser] --> SH[Shell host app]
  SH --> NAV[Navigation and routing]
  SH --> AUTH[Auth and session]
  SH --> REG[Remote registry manifest]
  REG -->|URL of latest version| CDN[CDN]
  SH -->|loads at runtime| A[Accounts remote]
  SH -->|loads at runtime| C[Cards remote]
  SH -->|loads at runtime| P[Payments remote]
  A -.->|widget| P
  SH --> DS[Shared design system and React singletons]
  A --> DS
  C --> DS
  P --> DS
  A --> EB[Event bus and shared contracts]
  C --> EB
  P --> EB
```

- **Shell (host)**: owns the document, global layout, top-level routing, authentication and session, error boundaries, feature flags, telemetry. It is intentionally thin and rarely changes.
- **Remotes**: one per business domain, each in its own repository or folder, with its own CI/CD, owning its routes (`/cards/*`), data fetching and tests.
- **Registry**: a JSON manifest (`remotes.json`, served with a short cache) maps remote names to their current URL, for example `cards -> https://cdn.example.com/cards/1.14.2/remoteEntry.js`. Deploying a remote means uploading immutable files and updating the manifest entry; **rollback is a manifest change**, not a rebuild.

```js
// webpack / rspack Module Federation, remote (cards)
new ModuleFederationPlugin({
  name: "cards",
  filename: "remoteEntry.js",
  exposes: { "./CardsApp": "./src/CardsApp" },
  shared: {
    react: { singleton: true, requiredVersion: "^18.0.0" },
    "react-dom": { singleton: true, requiredVersion: "^18.0.0" },
    "@bank/design-system": { singleton: true },
  },
});

// shell: load a remote by name at runtime, with isolation
const CardsApp = React.lazy(() => loadRemote("cards/CardsApp"));
<ErrorBoundary fallback={<Unavailable name="Cards" />}>
  <Suspense fallback={<PageSkeleton />}>
    <CardsApp />
  </Suspense>
</ErrorBoundary>
```

## Routing and navigation

- The shell owns the top-level router (`/accounts/*`, `/cards/*`); each remote owns the routes beneath its prefix, using relative routes and the shell's history object (or a memory router with sync).
- Cross-app navigation by URL (links), not by importing the other team's code. Deep links must work after a reload, so the shell can lazy-load the right remote from the URL alone.
- Shared navigation items come from a manifest (each remote declares its menu entries), so adding a page does not need a shell release.

## Shared dependencies and design system

- Make **React, ReactDOM, the router and the design system singletons**; otherwise you ship N copies and hooks break (two copies of React means "invalid hook call"). Use semver ranges with a clear policy (one supported major at a time, upgraded in a coordinated window).
- A **design system** package with tokens and components, versioned and consumed by everyone. Use CSS variables for tokens so theming works across independently built bundles; namespace or scope CSS (CSS Modules, CSS-in-JS with unique prefixes, or Shadow DOM) to avoid global style clashes.
- Keep other shared libraries to a minimum; let each remote bundle its own utilities. Duplication of a small library costs less than coordination.
- Accessibility and quality: shared lint rules, shared test utilities, an axe check in each pipeline.

## Communication and state

- **Do not share a global store.** Shared mutable state recreates the monolith, with runtime errors instead of compile errors.
- Prefer, in this order: **URL** (route and query parameters), **props** passed by the host to embedded widgets, a **small typed contract** from the shell (`useSession()` returns a read-only user object), and **custom events or an event bus** (`window.dispatchEvent(new CustomEvent("payment:created", { detail }))`) for loose notifications.
- Contracts are versioned and documented (a shared types package, or JSON schema). Contract tests in CI catch breaking changes before deployment.
- Data: each remote talks to its own backend (BFF per domain) with the shared session token; shared entities (the user, the account list) come from an API, not from another remote's memory.

## Deployment, versioning, testing, observability

- **Independent pipelines** per remote: lint, unit, build, deploy immutable assets to the CDN with content hashed names, run smoke tests against the integrated shell in a staging environment, then flip the manifest. Canary by serving the new manifest entry to a percentage of users.
- **Contract and integration tests**: because remotes are composed at runtime, run a small end-to-end suite (Playwright) against the composed app, and consumer-driven contract tests between remotes.
- **Version skew**: a user with an old shell tab open loads a newer remote. Keep remotes backward compatible with the shell contract for at least N releases; the shell can detect a version mismatch and prompt a reload.
- **Observability**: tag every log, error and performance metric with the remote name and version (`remote=cards@1.14.2`), so an error spike maps to one team and release. Shared tracing ids across the browser and BFFs.
- **Feature flags** in the shell for gradual rollouts.

## Performance

- Loading remotes at runtime adds a network step. Mitigate: load the manifest early (in the HTML head), **preload** the remote entry for the current route, use route-level code splitting, preconnect to the CDN, and prefetch other remotes on idle or on hover of their nav link.
- Shared singletons stop duplicate framework code; watch the total JS per route with a performance budget in CI (bundle analyser per remote).
- Avoid waterfalls: remote entry -> chunks -> data. Fetch data in parallel with the code (start the data request from the route, not from inside the remote's render).
- SSR across remotes is hard; if SEO or first paint matter, use server composition for those pages.

## Failure isolation and security

- **Error boundaries** around each remote, plus a timeout and retry for the remote load; the shell shows a fallback and logs the failure with the remote name. A failing remote never blanks the page.
- Single sign-on: the shell holds the session (HttpOnly cookie), remotes never store tokens in `localStorage`. Remotes run in the same origin and JS context, so they are **trusted code**: a compromised remote can read everything. Mitigate with CSP and script integrity, a restricted list of allowed remote origins in the registry, code review and ownership. If you need real isolation (third party code), use iframes with `sandbox` and `postMessage`.
- Content Security Policy must allow only the CDN origins from the registry.

## Trade-offs

| Benefit | Cost |
|---|---|
| Independent deploys and ownership | Platform complexity, a shell team is required |
| Smaller builds and faster CI per team | Possible duplication and larger total payload |
| Incremental migration (strangler pattern for legacy apps) | Inconsistent UX if the design system is weak |
| Failure isolation | Runtime integration failures replace compile-time ones |
| Teams can choose technology | Skills fragmentation, higher onboarding cost; usually restrict to one framework |
| Rollback by manifest | Version skew and contract discipline |

## Key points
- It is an organisational pattern; justify it with team count and release friction.
- Compare against a modular monolith first.
- Shell owns routing, auth, layout; remotes own domains and routes under a prefix.
- Module Federation for runtime composition, with singleton React and a shared design system.
- Communicate via URL, props, a typed shell contract and events; avoid global shared state.
- Independent CI/CD, manifest-based rollout and rollback, telemetry tagged by remote and version.
- Error boundaries for isolation; same-origin remotes are trusted code.

## What to say in the interview
"I would first ask whether the pain is organisational; with eight teams blocking each other on one release train it is. I would also mention a modular monolith as the cheaper alternative. For this bank I would choose runtime composition with Module Federation: a thin shell owns routing, authentication, layout and error boundaries, and each domain team ships a remote behind a route prefix, deployed as immutable assets and activated through a manifest, so rollback is just pointing at the previous version. React and the design system are singletons, communication is through URLs, props, a small typed session contract and events, never a shared store. Each remote is wrapped in an error boundary, and all telemetry is tagged with the remote name and version. The trade-off is added platform complexity and version skew, which I manage with contract tests and a compatibility policy."

## Common mistakes
- Adopting micro-frontends for a small team or a small app.
- Sharing a global Redux store between remotes (a distributed monolith).
- Letting each team bring its own framework and design system: the user sees a patchwork and downloads three frameworks.
- Duplicate copies of React, which breaks hooks and bloats the bundle.
- No contract tests, so one release breaks another team at runtime.
- No error boundary: one failing remote blanks the whole page.
- Mutable remote URLs with long cache (users get half old, half new code).

## Common follow-up questions
- How do you migrate gradually from the monolith (strangler pattern)?
- How would you handle authentication, authorisation and token refresh across remotes?
- How do you keep the design system and accessibility consistent without a central bottleneck?
- How would you server-side render a micro-frontend app?
- How do you test and monitor a system where the parts are only combined at runtime?
