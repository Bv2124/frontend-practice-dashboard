# Frontend Interview Practice Dashboard

A local web app with **hundreds of runnable interview scenarios** for frontend and full-stack roles
(React, Next.js, JavaScript, TypeScript, Node). Read a question, try it in an editable editor, press **Run**,
and only then reveal the answer, explanation and a fully commented solution.

Everything is local: files and `localStorage` only. No database, no accounts.
(Outside calls: the in-browser React / CSS editor, Sandpack, downloads its bundler from the CodeSandbox CDN and its packages from jsDelivr, and its bundler page also sends usage beacons (CodeSandbox, Cloudflare). Be online for the first React scenario. The scenario files and your progress stay on this machine; this app itself makes no other outside calls.)

## Start

```bash
npm install
npm run dev
```

Open **http://localhost:3000**. Works the same on Windows, macOS and Linux (Node 20.11 or newer).

## What you can do

| Feature | Where |
|---|---|
| Browse by category, search, filter by difficulty / type / tag / status | left sidebar |
| Read the question, **Try it** in the editor, **Run**, see preview / console / output | scenario tabs |
| Hints (one at a time), Answer and Solution (hidden behind a confirmed **Reveal**) | scenario tabs |
| Mark Done / Revise later / Struggled, rate Easy / Medium / Hard for you, write notes, see a timer | scenario header and tabs |
| Reset, Blank playground / Guided starter, Copy code, Next / Previous / Random | scenario toolbar |
| STAR notepad for behavioural questions (your own answer is saved) | "Your answer" tab |
| Totals per category, streak, revise-later list, weak areas, export / import progress | **Progress** page |
| Random timed questions with answers hidden until the end | **Mock interview** page |
| Light and dark mode, practice mode on / off | top bar |

**Keyboard:** `Ctrl+Enter` (or `Cmd+Enter`) = Run, `[` = previous scenario, `]` = next scenario.

## How "Run" works

| type | what happens |
|---|---|
| `react`, `react-ts`, `static` | Sandpack in the browser: editable files, live preview, console, reset |
| `node`, `node-ts` | `POST /api/run` runs your code with Node (or `tsx`), 5 second limit, shows stdout / stderr. `node-ts` also has **Check types** (`tsc --noEmit`) |
| `api` | your Next.js style route handlers are called with the requests from `meta.json`; you see status, headers and body |
| `test` | Vitest + jsdom + Testing Library, pass / fail per test |
| `project` | **Install & Run** starts `projects/<id>` (`npm install`, then `npm run dev` on a free port from 4100), live log, **Open**, **Stop**. Everything is stopped when the dashboard exits |
| `readonly` | question, answer, diagrams. No Run button |

The runner only answers requests from localhost, kills code after 5 seconds, limits output size and deletes its temp folders (`.runs/`).

## Add a scenario (no code changes)

Create a folder `scenarios/<category>/<NN-slug>/` with `meta.json`, `question.md`, `answer.md`, `starter/` and `solution/`.
It appears in the sidebar after a refresh. The full rules (schema, per type requirements, commenting standard) are in
**[docs/AUTHORING.md](docs/AUTHORING.md)**. Copy one of the example scenarios listed there.

New category? Add a folder, and optionally an entry in `scenarios/_categories.json` for its title and order.

## Safety of the runner

`Run` executes your code as a normal Node process **with your user rights, without a sandbox** (5 second limit, output cap, at most 6 runs at once, minimal environment variables). That is why `npm run dev` / `npm start` listen on **127.0.0.1 only** and the API also refuses foreign `Host` / `Origin` headers. Do not expose the port (tunnel, `-H 0.0.0.0`, shared machine) without putting authentication in front of it.

## Deploy to Vercel (read-only copy)

Vercel runs the app as serverless functions, which cannot spawn Node, run `npm install` or keep a dev server alive.
So a Vercel deployment is a **read-only study site**; the code runner stays a local feature.

| works on Vercel | local only (a notice tells the visitor how to run it) |
|---|---|
| Browsing, search, filters, hints, Answer / solutions, mock interview | `node`, `node-ts`, `api`, `test` scenarios (Run, Check types) |
| `react`, `react-ts`, `static` scenarios (Sandpack runs in the browser, needs internet) | `project` scenarios (Install & Run) |
| Progress, notes, export / import (stored in each visitor's browser) | |

**Steps**

1. Push the repo to GitHub / GitLab / Bitbucket.
2. In Vercel choose **Add New → Project**, import the repo. Framework preset **Next.js** is detected; leave the build command (`next build`), output and install command at their defaults. No environment variables are needed.
3. Deploy. Every push to the production branch redeploys.

CLI alternative: `npx vercel` (preview) and `npx vercel --prod`.

**Why it is safe to make public**

* On Vercel (`VERCEL=1`) `/api/run` and `/api/project` always answer `403`, whatever `Host` header is sent (`src/lib/guard.ts`). No visitor can run code on the deployment.
* `/api/scenario/*` is open there: it only returns scenario text and code that is already in the repo. Anyone can read the answers directly, so "practice mode" is a nudge, not a lock.
* `next.config.mjs` forces `scenarios/` into the serverless trace (`outputFileTracingIncludes`); the app reads it with computed paths at request time, which the tracer cannot see on its own.
* Never run `npm run dev` / `npm start` with `-H 0.0.0.0` on a normal server: outside Vercel the runner is protected only by the `Host` check and the bind address.

**Check a deployment**: open `/`, open a `react` scenario (preview renders), open its Answer tab (solution loads), open a `node` scenario's Try it tab (you should see the "runs on your own machine" notice), and `POST /api/run` should return `403`.

**Build locally first**: `npm run build` (this is what Vercel runs). Node 20.11 or newer, see `engines` in `package.json`.

## End-to-end tests

```bash
npm run test:e2e                 # Playwright; starts `npm run dev` or reuses the one on :3000
E2E_BASE_URL=http://localhost:3100 npm run test:e2e   # against a server you started yourself
E2E_PROJECT=1 npm run test:e2e   # also does the real npm install + dev server of a mini project (slow)
npx playwright install chromium  # once, to download the browser
```

## Quality gate

```bash
npm run verify                                        # every scenario
npm run verify -- --cat react-concepts --from 01 --to 08
npm run verify -- --only debounce,throttle
npm run verify -- --missing                           # catalogue items without a folder
npm run progress                                      # refresh PROGRESS.md
```

`verify` checks that `meta.json` is valid, runs every `node` / `node-ts` solution, fires the `api` requests, runs the `test` solutions in Vitest,
type-checks TypeScript, bundles **and renders** every React solution in jsdom, rejects `TODO` in solutions and requires it in starters,
and checks the comment standard. It prints a summary table and exits non-zero on any failure.

## Project layout

```
scenarios/<category>/<NN-slug>/   the content (meta.json, question.md, answer.md, starter/, solution/)
projects/<NN-slug>/               mini full-stack projects for the `project` type
docs/AUTHORING.md                 how to write scenarios      docs/catalogue.json  the full list
src/app, src/components, src/lib  the dashboard             scripts/verify.ts    the quality gate
DECISIONS.md                      choices made where the brief was open     PROGRESS.md   what is done / left
```

## Troubleshooting

* **React preview stays empty**: you are offline or a firewall blocks `sandpack-bundler.codesandbox.io`. Node, API and test scenarios still work offline.
* **Port 3000 is busy**: `npm run dev -- -p 3001`.
* **Project will not start**: read the log panel. The first `npm install` can take a minute or two. Ports 4100 and up are used for projects.
* **Reset everything**: clear the site data for localhost:3000 in your browser (progress lives in `localStorage`, key `fpd:v1`). Export first on the Progress page.
