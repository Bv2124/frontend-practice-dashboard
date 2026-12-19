# DECISIONS

The brief said "do not ask questions, pick a sensible default and write it down". Here are the choices.

## Where and with what
- **Location**: `C:\Users\Lenovo\frontend-practice-dashboard` (the session started in the home folder, which is not a git repository). Nothing was committed, pushed or initialised in git.
- **Versions** (latest stable when built): Next.js 16.5 (App Router, Turbopack), React 19, Tailwind CSS 4, TypeScript 7, Vitest 5, `@codesandbox/sandpack-react` 2.20, Mermaid for diagrams.
- **No ESLint / Prettier** in the dashboard itself (keeps installs light). `npm run typecheck` covers the app code.
- Sandpack's bundler is fetched from the CodeSandbox CDN at runtime (the brief mandates Sandpack). It stores nothing about you. Everything else is offline.
- Next.js generates an `AGENTS.md` on first `npm run dev`; it is harmless and left alone.

## Scenario format (additions to the schema in the brief)
- `hints` (array) in `meta.json` feeds the Hints tab. The brief asked for a Hints tab but the schema had no field for it. Runnable types need at least one hint (checked by verify).
- `star: true` shows the STAR notepad on a `readonly` scenario (default on for the behavioural category).
- `projectDir` names the folder under `projects/` for a `project` scenario (default: the scenario id).
- `requests[]` gained optional `file`, `params`, `headers`, `label` so one `api` scenario can call several route files and dynamic segments.
- `scenarios/_categories.json` holds category titles, descriptions and order (new categories work without it, titles are derived from the folder name).
- Folder numbers `NN` come from `docs/catalogue.json`. The brief's list has 374 items (its category counts add up to 371): the list wins. "var in a loop" and "let in a loop" are separate scenarios.
- `project` scenarios: `starter/README.md` is the brief and `solution/NOTES.md` is a walkthrough that points to `projects/<id>/`, the real reference solution. `verify` checks the project (package.json with a dev script, a "60-minute plan" README, code parses, no TODO) but does not run `npm install`.
- For the `react` / `react-ts` types the root component must be `App.js` / `App.tsx` (Sandpack's template imports it). `entry` is only the file that opens first, so a hook scenario can open on `useToggle.js`.

## Runner
- Code runs in `.runs/<id>/` inside the project (git-ignored, deleted afterwards) so imports like `react` resolve from the project's `node_modules`.
- TypeScript runs with `node --import tsx` (one process, easy to kill). Plain JS runs with plain `node` and its automatic ESM/CommonJS detection.
- Limits: 5 s for `node`, `node-ts` and `api`; 40 s for `test` (Vitest needs a few seconds to start); 60 s for the type check; 100,000 characters of output.
- Only a small allow-list of environment variables is passed to the child process (no tokens or secrets).
- `/api/run` takes a scenario **id** and the files. The type and requests come from `meta.json` on disk, never from the browser. Requests are refused unless `Host` and any `Origin` are localhost.
- `api` handlers are called directly (no HTTP server) with a `NextRequest`, all requests of one scenario in one process so in-memory data survives between them. `next/headers` (`cookies()`) is not available there; use `req.cookies`.
- The type check uses strict mode with `types: ["node"]`.
- Vitest config enables jsdom, globals and jest-dom, and a small plugin lets Sandpack style `.js` files that contain JSX work in tests too.

## Dashboard behaviour
- **Practice mode** (default on, top bar switch): the Answer tab sits behind a Reveal button with a "Have you tried it first?" confirmation. Switching it off shows it directly. Revealed state is per visit, not saved.
- **Where the correct code lives**: only in the Answer tab (the correct code first, then the explanation). There is no separate Solution tab and no way to load the solution into the editor, so the Try it tab can never contain the answer.
- **Try it opens blank for build-from-scratch questions**: in react-machine-coding, custom-hooks, js-implementations and dsa-for-frontend the Try it tab opens as a blank playground (basic setup only, nothing of the answer). A **Guided starter** button loads the authored starter (provided styles, data, fake API, TODO hints). Everything else opens on the authored starter, because the exercise hands you something to work on (code whose output to predict, slow code to optimise, HTML to style, code under test, route handlers); those still have a **Blank playground** button for react, node and static. The list is `BLANK_CATEGORIES` in `src/lib/playground.ts`.
- Answers and solutions are fetched from the server only after you reveal them, so they are not in the page until you ask (also true in mock interviews, where those tabs do not exist).
- For output questions the expected output appears only **after** the first Run, so you can predict first.
- Your editor changes are saved per scenario in `localStorage` (and restored on return); Reset returns to the starter.
- Timer counts while the tab is visible; the suggested time comes from `timeMinutes`. Time is added to a per-scenario total every 15 seconds and when you leave.
- Streak = consecutive days with any activity (marking a status or 15+ seconds on a scenario), counted until today or yesterday.
- Weak areas = categories and tags weighted by Struggled (2), Revise later (1), rated "hard for me" (1).
- **Mock interview**: `project` scenarios are excluded (they need a full install). Each question counts down from its `timeMinutes`; running over does not end it, the time is shown in red and recorded. History keeps the last 50 interviews. Answers and solutions are hidden until you open the scenario from the summary.
- Export writes everything (status, ratings, notes, STAR answers, time, code, mock history). Import merges: imported values overwrite matching keys, nothing else is deleted.

## Quality gate (`npm run verify`)
Everything in the brief, plus: `expectedOutput` must equal the solution's real output; TypeScript solutions must pass `tsc --noEmit`; React solutions must **render in jsdom** (not just bundle); solutions must contain WHAT / WHY / HOW and `STEP 1` comments; crashing starters are warnings (`--starters` makes them failures); and the run lists catalogue items that have no folder.
Libraries used by `state-management` scenarios (Redux Toolkit, Zustand, TanStack Query, React Hook Form, zod, React Router 6, axios, react-error-boundary) are installed in the dashboard so `verify` can render them. Sandpack installs its own copies from npm in the browser.

## How the content was produced
Phase 1 (tooling, one example of every type, verify, docs) was built and tested by hand, including a real browser run of every type (Sandpack previews, Node, TS, API, Vitest, project install/run/stop). The scenario catalogue was then written in batches by parallel authoring agents working from `docs/AUTHORING.md`, each batch gated by `npm run verify`.

- **React StrictMode is off** (`reactStrictMode: false` in `next.config.mjs`): in `next dev`, StrictMode runs every effect twice, which leaves Sandpack's preview client stuck at "initializing". The first preview still renders, but it then ignores edits (no live update as you type, and Run re-shows the old code). Turning it off fixes live preview. The cost is losing StrictMode's dev-only double-render warnings for this app's own components.
- **Sandpack `files` must be a stable reference**: the scenario page re-renders every second (timer), and Sandpack resets the editor whenever its `files` / `customSetup` props change by reference. `SandpackRunner` and `NodeRunner` memoize them; without that, typed edits were wiped after about a second.

- **Vercel deployment is read-only.** Serverless cannot spawn Node or keep a dev server, so on Vercel (`VERCEL=1`) `isLocalRequest` is always false: `/api/run` and `/api/project` return 403 regardless of the `Host` header. `/api/scenario/*` is allowed there because it only serves repo content. In the browser, `LocalOnly` replaces the Node / API / test / project runners with "run it locally" instructions on any host that is not localhost. React and static scenarios still run (Sandpack). `outputFileTracingIncludes` forces `scenarios/` into the function trace because the app reads it with computed paths.
