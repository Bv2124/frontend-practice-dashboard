# Why did you choose this tech stack

**Explain the constraints, list the options, state the criteria, then justify the choice and its trade-offs.** "It is popular" is never an answer; "it fit these constraints and cost us this" is.

## Analogy
It is like **choosing a vehicle for a job**. A pickup truck, a bicycle and a lorry are all fine, but only one fits "carry two people and a fridge across town on a budget". You justify it by the job, the road and the driver's licence, not by what looks nice.

## Key points
- **Constraints first**: deadline, team size and skills, product type, expected users, SEO needs, budget, compliance.
- **Show alternatives**: at least two, with the main reason each lost.
- **Use explicit criteria**, ideally weighted by what mattered for this product.
- **Prove, do not assert**: a spike, a benchmark, a prototype, a review of the docs or a proof of concept for the riskiest part.
- **Name the trade-offs**: bundle size, learning curve, vendor lock-in, less flexible conventions, more server cost.
- **Boring is a feature.** Mature, well-known tools reduce hiring and maintenance risk.
- **Keep decisions reversible**: clear module boundaries, standard formats, small interfaces.
- **If you inherited it**, say how you assessed it and what you would keep, change or migrate gradually.
- **Reflect**: say how the choice has aged.

## Model structure
1. Context and constraints.
2. Options considered (2 to 3).
3. Criteria and evidence.
4. Decision and why.
5. Trade-offs accepted.
6. How it worked out and what I would revisit.

## Worked example (generic)
**Situation.** "We were building a customer-facing marketing and account portal for a small subscription business. The team was three developers, all comfortable with React, one comfortable with Node. We needed good search engine visibility for marketing pages, fast iteration, and an authenticated area with forms and tables. The first release was due in about ten weeks."

**Task.** "I proposed the stack and led the decision."

**Action.** "I listed the needs: server-rendered public pages for SEO and speed, client interactivity in the account area, and a simple API without running many services. I compared three options. A pure single page React app with a separate API was familiar but needed extra work for SEO and social previews. A server-rendered framework with templating on the back end would have been simple but the team would have written much of the interactive UI in a second style. A React meta framework with server rendering and route handlers fit all of it in one codebase and one language. I validated the riskiest bits with a two day spike: one server-rendered page with data fetching, one authenticated form, deployed to a preview environment. I chose Next.js with TypeScript, a managed Postgres database, and a data-fetching cache library for client state. I accepted trade-offs: a framework with its own conventions and a faster upgrade cadence, and more care around what runs on the server versus the client."

**Result.** "We shipped in nine weeks, and public pages scored well on core web vitals out of the box. The downsides were real: a framework upgrade took half a sprint, and we had a few mistakes with server and client boundaries early on, which we addressed with a short team guide. If the product grew to many teams, I would revisit splitting the API into its own service, but with three developers one codebase was the right call."

## When would you choose differently?
| Situation | Better fit |
|---|---|
| Highly interactive tool behind a login, no SEO | Plain single page app with a separate API |
| Content-heavy site, few interactions | Static site generation |
| Team of Python experts, simple pages | Server-side templates in their language |
| Real-time collaboration at large scale | Dedicated real-time service plus a thin front end |

## What interviewers look for
| Signal | Strong sign |
|---|---|
| Reasoning | Constraints and criteria drive the choice |
| Breadth | You know alternatives and their costs |
| Evidence | Spike or benchmark, not opinion |
| Honesty | Trade-offs and regrets stated |
| Pragmatism | Team and timeline weighed |

## What to say in the interview
"We needed good SEO, fast iteration and a small team, so I compared a pure single page app, server templates and a React meta framework. A two day spike on the riskiest pages showed the meta framework gave us SEO and one language across the stack. The cost was a framework with strong conventions and upgrades to keep up with. For three developers it was the right choice, and I would revisit it only if the product grew into multiple teams."

## Common mistakes
- **"It is the industry standard"** or "everyone uses it".
- **Resume-driven choice**: new tech for learning, not for the product.
- **No alternatives**, so it sounds like you never decided.
- **Hiding downsides.**
- **Bashing the alternatives** instead of showing fit.
- **Ignoring team skills** and hiring.
- **Defending an inherited stack as perfect** or criticising it with no plan.

## Common follow-up questions
- What alternatives did you consider and why did you reject them?
- What is the biggest weakness of this stack?
- When would you choose a different approach?
- How would this change at ten times the scale?
- How easy would it be to migrate away?
- How did you get the team to agree?
