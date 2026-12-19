# Environments (Dev, SIT, UAT, Prod) and what each is for

**Each environment answers a different question: Dev asks "does it work?", SIT asks "does it work with the other systems?", UAT asks "is it what the business wanted?", and Prod is the real thing.** Moving right, the environments get more stable, more production-like, and more restricted.

## Analogy
Building a **restaurant dish**. Dev is the chef experimenting in their own kitchen. SIT is the whole kitchen team cooking it together to check the stations coordinate. UAT is a tasting night with the owner and regular customers who approve the menu. Prod is opening night with paying guests.

## The four environments

| | Dev | SIT | UAT | Prod |
|---|---|---|---|---|
| Question answered | Does my change work? | Do all components and services work together? | Does it meet business needs and acceptance criteria? | Is it serving real users well? |
| Users | Developers | QA and test engineers, developers | Product owners, business users, sometimes selected customers | Real customers |
| Data | Mock, seeded, throwaway | Synthetic test data, stable and known | Anonymised copy of production-like data, realistic volumes | Real data |
| Backend / integrations | Local, mocked or shared dev services | Real integrations in test mode (payment sandbox, test identity provider) | Production-like services and sandboxes, same versions as Prod | Live services |
| Release cadence | Continuous, every merge | Each merge to main or daily, after Dev passes | Per release candidate, scheduled | Scheduled, controlled, with approval |
| Stability | Broken often, that is fine | Should be mostly stable | Frozen during the test cycle | Highest, monitored 24/7 |
| Access | Open to the team | Team and QA | Restricted, sign-in required | Tightly restricted, audited |
| Config | Debug on, verbose logs, mock flags | Test endpoints, logs on | As Prod, with test credentials | Optimised, real keys, minimal logging |
| Tests | Unit, component, local e2e | Integration, API contract, full e2e regression, cross-system flows | Acceptance, exploratory, business scenarios, usually with performance and security checks | Smoke checks, monitoring, canary analysis |
| Sign-off | Code review | QA lead | Product owner or business sponsor | Release manager, go/no-go |

Names vary: SIT may be called QA, Test or Staging, and UAT may be Pre-prod. What matters is the purpose.

## The flow of a change

```mermaid
flowchart LR
  L["Local machine"] --> D["Dev"]
  D -->|"automated tests pass"| S["SIT"]
  S -->|"QA regression passes"| U["UAT"]
  U -->|"business sign off"| P["Prod"]
  P --> M["Monitoring and rollback"]
```

- **One build, many environments.** CI builds a single immutable artifact tagged with the commit SHA. The same artifact is promoted from Dev to Prod. Only configuration changes. If you rebuild per environment, the thing you tested is not the thing you shipped.
- Promotion is gated: automatic after green tests for Dev and SIT, manual approval for UAT and Prod.
- Hotfixes follow the same path, possibly with a shortened UAT, never a direct edit on Prod.

## Frontend configuration per environment

| What differs | How to handle it |
|---|---|
| API base URL | Inject at deploy time: a generated `config.json` or `env.js` served next to `index.html` and loaded before the app starts, or server-side environment variables for SSR. Build-time variables (`VITE_*`, `NEXT_PUBLIC_*`) are baked into the bundle, so avoid them for values that differ per environment if you want build-once |
| Feature flags | Flag service (LaunchDarkly, Unleash, a simple JSON endpoint) with per-environment values |
| Analytics and monitoring keys | Separate projects per environment so test traffic never pollutes production data |
| OAuth client IDs and redirect URLs | Per environment registration at the identity provider |
| Debug tools, mock data, verbose logging | Enabled by config in Dev and SIT only, never by a code branch on `NODE_ENV` alone |
| Banner showing "UAT" and the build SHA | Helps testers report the right version |

```ts
// config.ts - validated once at startup, one typed object for the whole app
import { z } from "zod";

const Config = z.object({
  env: z.enum(["dev", "sit", "uat", "prod"]),
  apiBaseUrl: z.string().url(),
  analyticsKey: z.string().optional(),
  enableDebugPanel: z.boolean().default(false),
});

export async function loadConfig() {
  const res = await fetch("/config.json", { cache: "no-store" });
  return Config.parse(await res.json()); // fail fast with a clear error
}
```

**What must never differ:** the code, the dependency versions, the build tooling, the security headers and the browser support targets. What may differ is **values**, not **behaviour paths**. A `if (env === "uat")` branch that changes logic means UAT no longer proves anything about Prod.

## Data and security
- **Never copy raw production data downward.** Anonymise or mask personal data (names, emails, card numbers) before it enters UAT or lower, and comply with GDPR or similar rules.
- Use **sandbox** accounts for payments, email, SMS and identity providers outside Prod, with test cards and test mailboxes.
- **Secrets differ per environment**, are stored in a secret manager or the CI secret store, and are rotated. A leaked Dev key must not grant Prod access.
- Access control tightens to the right: open to developers in Dev, SSO and role-based access in UAT, audited and break-glass in Prod. Lower environments should still not be publicly indexable (basic auth or IP allow list, `noindex`).
- Do not put real customer data or secrets in bug reports, screenshots or logs from any environment.

## Where each kind of bug is found
- Logic and UI bugs: Dev (unit tests, component tests, Storybook).
- Contract mismatches, wrong field names, CORS, auth redirects, timeouts between systems: **SIT**.
- Wrong business rules, confusing flows, missing edge cases: **UAT**.
- Scale, CDN behaviour, real traffic patterns, real third-party behaviour: **Prod** (hence canaries, feature flags, monitoring, quick rollback).
- Production-sized data problems: a UAT with an anonymised subset at realistic volume, or a dedicated performance environment.

## Modern variations
- **Preview (ephemeral) environments** per pull request: spin up a full stack or a frontend against a shared backend, share the URL with the designer and QA, destroy on merge. They reduce contention on a single shared SIT.
- **Feature flags** let you test in Prod safely (dark launch, internal users first).
- Some teams collapse SIT and UAT, or add a **Staging** or **Pre-prod** that mirrors Prod exactly, plus a **Performance** environment.
- Infrastructure as code (Terraform) keeps environments consistent and recreatable.

## Key points
- Each environment has a distinct purpose, audience, and level of stability.
- Build once, promote the same artifact, change only configuration.
- Parity with Prod increases to the right. UAT should mirror Prod in versions, topology and config shape.
- Separate data, secrets, analytics keys and accounts per environment.
- A shared SIT is a bottleneck: control who deploys, publish what version is there, and use previews to reduce contention.
- Prod is not a test environment. Use flags, canaries and monitoring to limit blast radius.

## What to say in the interview
"Dev is for developers to integrate and break things, and runs on mocks or shared dev services. SIT is where QA verifies that the frontend, APIs and third-party systems work together, with stable synthetic data. UAT is a production-like environment where the business accepts the release against agreed criteria, using anonymised realistic data. Prod is the live system. We build one artifact in CI, tag it with the commit SHA and promote it through the environments, and inject only configuration like the API URL, flags and analytics keys at deploy time, so the code that passed UAT is the code in Prod. Secrets and data are separate in each environment, and I would add preview environments per PR to reduce contention on SIT."

## Common mistakes
- Rebuilding for each environment, or branching code by environment name.
- UAT that drifts from Prod (different versions, missing services, different config), so it gives false confidence.
- Copying production data to lower environments without anonymisation.
- Sharing one analytics project, API key or OAuth client across environments.
- Treating SIT as a free-for-all where anyone overwrites the build during a test cycle.
- Testing only on Dev and discovering CORS, auth redirect or CDN problems in Prod.
- Public, indexable test environments that leak features or data.

## Common follow-up questions
- How does the frontend know which API URL to call in each environment? (runtime `config.json` or server env vars, validated at startup, not baked into the bundle)
- Why must UAT be as close to production as possible? (otherwise a pass proves nothing about Prod)
- Where do you test a bug that only happens with production-sized data? (UAT or a performance environment with anonymised, realistic volume, and Prod monitoring)
- How do preview deployments fit into this model? (ephemeral per-PR environments before Dev or in place of a shared Dev, destroyed after merge)
