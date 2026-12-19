# Authoring guide: how to write a scenario

Read this fully before writing a scenario. `npm run verify` enforces most of it.

A scenario is a folder. The dashboard reads it from disk, so a new folder shows up with **no code changes**.

```
scenarios/<category-slug>/<NN-scenario-slug>/
  meta.json     metadata (schema below)
  question.md   what is asked, requirements, expected behaviour or output
  answer.md     explanation, analogy, interview talking points, mistakes, follow-ups
  starter/      files the learner starts with (has TODO comments, runs without crashing)
  solution/     complete, working, heavily commented files (NO "TODO" text anywhere)
```

* Folder name = `NN-slug`. `NN` is the two digit number from `docs/catalogue.json` (e.g. `07-client-side-pagination`). `slug` is kebab-case, lowercase, from the title.
* `meta.id` MUST equal `<category>-<folder name>` (e.g. `react-machine-coding-07-client-side-pagination`).
* `meta.category` MUST equal the parent folder name.
* The nine finished examples are your templates. Open the one for your type first:

| type | example to copy |
|---|---|
| react | `scenarios/react-machine-coding/01-counter-with-step-and-reset` |
| react-ts | `scenarios/typescript/01-typing-props` |
| static | `scenarios/css-html/01-center-a-div-5-ways` |
| node | `scenarios/js-output-questions/01-var-in-loop-with-settimeout` |
| node-ts | `scenarios/typescript/02-generic-function` |
| api | `scenarios/nextjs/01-route-handler-crud` |
| test | `scenarios/testing/01-test-a-counter-with-rtl` |
| project | `scenarios/projects-end-to-end/01-fullstack-todo` + `projects/01-fullstack-todo` |
| readonly | `scenarios/behavioural-and-projects/01-tell-me-about-yourself` |

## meta.json

```json
{
  "id": "react-machine-coding-03-todo-app-with-api",
  "category": "react-machine-coding",
  "title": "Todo app with API (loading, error, empty states)",
  "difficulty": "easy | medium | hard",
  "timeMinutes": 30,
  "tags": ["useEffect", "fetch", "state"],
  "type": "react | react-ts | static | node | node-ts | api | test | project | readonly",
  "entry": "App.js",
  "expectedOutput": "only for type node: exact stdout of the solution",
  "requests": [{ "method": "POST", "path": "/api/todos", "body": { "title": "Learn" }, "file": "todos/route.ts", "params": {}, "headers": {}, "label": "create" }],
  "dependencies": { "zustand": "^5.0.0" },
  "hints": ["first nudge", "stronger nudge", "almost the answer"],
  "followUps": ["How would you add pagination?", "How would you test this?"],
  "star": true,
  "projectDir": "02-product-catalogue"
}
```

Rules:
* Required for every type: `id, category, title, difficulty, timeMinutes, tags (1 to 6), type, followUps (2 to 4 interview style questions)`.
* Required for every type except `readonly`: `entry` (a file that exists in both `starter/` and `solution/`, except `project`) and `hints` (2 to 4, ordered from gentle to strong; markdown allowed).
* `readonly`: `hints` are optional. Add `"star": true` for behavioural questions (shows the STAR notepad).
* `expectedOutput` (type `node` only): required for the `js-output-questions` category. It must equal the solution's stdout exactly (after trimming). Never put anything non-deterministic in it.
* `requests` (type `api` only): required. Fired in order at the handlers inside ONE process, so in-memory data survives between requests. `file` picks the handler file (defaults to `entry`); `params` fills dynamic segments such as `[id]`.
* `dependencies` (react types): npm packages Sandpack should install. Use ranges. React 19 works in Sandpack: add `"react": "^19.0.0", "react-dom": "^19.0.0"` only for React 19 only features (`use`, `useActionState`, `useOptimistic`, ref as a prop, ...). The default template is React 18.
* `difficulty`: easy, medium, hard. `timeMinutes`: a realistic interview time (5 for an output question, 15 to 30 for most coding, 45 to 60 for big builds).
* Tags are short and reusable (`useEffect`, `closures`, `promises`, `flexbox`...). Reuse existing tags before inventing new ones.

## Per type rules

### react / react-ts / static (run in the browser with Sandpack)
* `react`: files like `App.js`, `styles.css`. The template's `index.js` renders `<StrictMode><App /></StrictMode>`, so **`App.js` (or `App.tsx`) must exist and `export default` the root component**. `entry` is the file the editor opens first: usually `App.js`, but for a hook or helper scenario it can be the file the learner edits (e.g. `useToggle.js`), as long as `App.js` exists too. StrictMode means effects run twice in development: mention this in the answer when it matters.
* `react-ts`: `App.tsx` (template is `react-ts`). Sandpack does not type-check, but verify does (`tsc --noEmit`, strict), so the solution must type check.
* If `App.js` imports `./styles.css`, put a `styles.css` in BOTH `starter/` and `solution/`. Extra files are fine (`useToggle.js`, `components/Card.js`, `data.js`...) and appear as editor tabs. `entry` is the file that opens first in the editor.
* JSX in `.js` files is fine.
* `static`: files `index.html` (link `/styles.css` with `<link rel="stylesheet" href="/styles.css" />`), `styles.css`, optional `index.js` (`<script src="/index.js"></script>`). Set `entry` to the file the learner mainly edits (usually `styles.css`).
* Keep it self contained and deterministic. Prefer a small local fake API (a `fakeApi.js` with `setTimeout` and a switch to force an error) over a real network call. Use a real public API only where the catalogue title says so (e.g. REST Countries). Never use API keys.
* Use `console.log("1. ...")` style labelled logs in demos so the Sandpack console panel is readable.
* Render counters / logs for concept scenarios: use `useRef` counters or `console.log` inside components. Remember StrictMode doubles renders and effects in dev. If it would confuse the demo, override `index.js` in `starter/` and `solution/` with a version that does not use `StrictMode` (copy from Sandpack's default: `createRoot(document.getElementById("root")).render(<App />)`).
* **verify renders your solution in jsdom** (`render(<App />)` and waits 60 ms), so it must mount without throwing. In that check `fetch` never resolves, `IntersectionObserver`, `ResizeObserver` and `matchMedia` are stubbed, `localStorage` exists. Packages must be resolvable from the root `node_modules`. Already installed: react, react-dom, react-router-dom (v6), @reduxjs/toolkit, react-redux, zustand, @tanstack/react-query, react-hook-form, zod, @hookform/resolvers, axios, react-error-boundary. Do NOT run `npm install` or edit `package.json`. If you need another package, avoid it.

### node / node-ts
* `entry` is run with `node entry` (or `node --import tsx entry` for node-ts) with a **5 second timeout**, no stdin, no network. Plain `import` and `require` both work; top level `await` works.
* Output must be deterministic. Label every log: `console.log("1. sync")`.
* The solution must exit with code 0, so catch errors you want to demonstrate (`try/catch`, `.catch`). Unhandled rejections or throws fail verify.
* `node-ts`: the solution also has to pass `tsc --noEmit` (strict). The learner can press "Check types". Use strict friendly code.
* Starters must run without crashing (functions may return `undefined`; demos print what they print).
* Output questions (`js-output-questions`): `starter/` = the same code with `// TODO: write your prediction first` comments; `solution/` = same code, heavily commented explaining the order; `expectedOutput` = exact stdout.
* Implementation questions (`js-implementations`, `dsa-for-frontend`): starter has the function stub(s) and a demo/test block that prints labelled results; solution has the working function plus the same demo block with `console.assert`-style or printed checks. Print "PASS"/"FAIL" style lines such as `console.log("1. two sum:", twoSum([2,7,11,15], 9))` and make the solution throw (via `assert` from `node:assert`) if a check is wrong, so verify catches wrong code. Put edge cases in the demo.

### api (Next.js Route Handler style)
* Files like `todos/route.ts`, `todos/[id]/route.ts`, shared `db.ts`. Export `GET`, `POST`, `PUT`, `PATCH`, `DELETE` as `async function (req: Request, ctx)`. `params` is a Promise: `const { id } = await params`.
* The harness calls handlers directly with a `NextRequest` (so `req.nextUrl`, `req.cookies`, `req.headers` work) and `new Response`/`Response.json`/`NextResponse.json` all work. **Do not** use `cookies()` or `headers()` from `next/headers` (no request scope in the harness). Read cookies with `req.cookies.get(...)`, set them with a `Set-Cookie` header or `NextResponse`.
* In-memory data only. Every `meta.requests` item must be answered; a thrown error or a 5xx in the solution fails verify.
* Starter handlers return `501 Not implemented` with `// TODO` hints.

### test (vitest + jsdom + Testing Library)
* Files: the component or function plus `*.test.jsx|js|ts|tsx`. `entry` is the test file. Vitest globals are on; `@testing-library/jest-dom` matchers (`toBeInTheDocument`...) are loaded; `userEvent`, `vi.useFakeTimers()`, `vi.mock()`, `vi.fn()` all work. JSX in `.js` is OK too.
* The learner's task is to write the tests (or fix them). Solution: at least 3 tests, all passing. Starter: at least one passing test and the rest as `it.todo(...)` plus `// TODO:` comments (todo tests do not fail the run).
* Test runs have a 40 second limit. Keep tests fast and deterministic.

### project (mini full-stack project)
* Real project in `projects/<NN-slug>/` with its own `package.json`. It must have `"scripts": { "dev": ... }`. The dashboard sets `PORT` and runs `npm install` then `npm run dev`, so use **`next dev`** (Next reads `PORT`) or a Node server that reads `process.env.PORT`. Pin dependencies the same way as `projects/01-fullstack-todo`.
* Copy `next.config.mjs` from `projects/01-fullstack-todo` (it sets `turbopack.root` so Next stays inside the folder).
* Data lives in a local JSON file under the project's `data/` folder (git-ignored). No database, no remote service, no API keys. Cross platform: use `node:path` and `process.cwd()`.
* `README.md` in the project must contain a **"60-minute interview plan"** table (minute ranges, what to build, what to say) plus a files list.
* The project code follows the commenting standard (WHAT/WHY/HOW headers, STEP comments) and contains no `TODO`.
* Scenario folder: `meta.json` (`"type":"project"`, `"projectDir":"<NN-slug>"`), `question.md`, `answer.md`, `starter/README.md` (the brief), `solution/NOTES.md` (walkthrough that points at the project folder).
* **You must really test it once**: `npm install`, `npm run dev` with `PORT=4300` (or any free port), fetch the page and the API with `curl`, then **stop the process by its PID** and delete `node_modules`, `.next`, `data/*.json` and `package-lock.json` from the project folder afterwards. Do not leave anything running.

### readonly (concept, design, behavioural)
* No `starter/` or `solution/`. `question.md` and `answer.md` carry everything. Use tables for comparisons, ASCII or ` ```mermaid ` diagrams where a picture helps (`flowchart`, `sequenceDiagram`; keep them simple and valid), and short illustrative code snippets inside `answer.md`.
* System design answers: requirements, API / data model, component tree, state, performance, accessibility, trade offs, what to say.
* Behavioural answers: set `"star": true`. `answer.md` has a model answer structure with a worked generic example, what interviewers look for, red flags. Write in first person, neutral, no real company names. Salary: generic guidance only.

## answer.md format (all types)

Concise and formatted, in this order:
1. `# Title`
2. A **2 line definition** (bold first sentence).
3. `## Analogy` one real life analogy.
4. `## Key points` bullets.
5. `## What to say in the interview` a short quotable paragraph.
6. `## Common mistakes` bullets (optional but recommended).
7. `## Common follow-up questions` bullets.

For output questions also include the exact `## Output` block and why.

## Commenting standard for ALL code (solutions especially)

1. Header comment block in the entry file: `WHAT`, `WHY` (why interviewers ask it), `HOW` (3 to 5 lines), `EDGE CASES`, and `COMPLEXITY` for algorithms. (verify requires `WHAT:`, `WHY:`, `HOW:`.)
2. Numbered step comments: `// STEP 1: ...`, `// STEP 2: ...` (verify requires `STEP 1`).
3. `// INTERVIEW TIP:` where something is worth saying out loud.
4. `// COMMON MISTAKE:` where people usually slip (stale closure, missing cleanup, index as key, mutating state...).
5. Plain English, short lines. A one line real life analogy for any hard idea ("closure = a backpack the function carries around").
6. Starter files: structure is ready, the missing parts are marked `// TODO:` with a hint comment (at least one `TODO`). They run without crashing.
7. Solution files must not contain the text `TODO` anywhere (not even in a comment or string).
8. Labelled console logs: `console.log("1. sync")`.
9. CSS and HTML solutions use the same comment style (`/* ... */`, `<!-- ... -->`).

## Quality bar
* No placeholder content. Every scenario is complete: question, answer, starter, solution, hints, follow ups.
* The solution must really work and be idiomatic for current React (hooks, function components, keys, cleanup, no mutation) and modern JS.
* Questions are self contained: a learner who has never seen the repo can do them. State requirements and expected behaviour precisely (a small table of input to output helps).
* Calibrate difficulty honestly. Interview style, not trivia.
* Keep one scenario small enough to finish in `timeMinutes`.
* Never touch anything outside your assigned folders. No git commands. No servers on port 3000. Do not edit `src/`, `scripts/`, `package.json`, `docs/` or other authors' folders.

## Checking your work

```bash
npm run verify -- --cat js-output-questions --from 02 --to 23   # your number range only
npm run verify -- --only react-machine-coding-07                # by id text (comma separated list allowed)
npm run verify -- --missing                                     # catalogue items that have no folder yet (full run)
```

Add `--no-smoke` for a faster run without the jsdom render check, `--starters` to make crashing starters fail.
Fix every failure, then re-run until it prints `0 failed`. Warnings (missing "Analogy", "INTERVIEW TIP") should be fixed too.

## React Native / Expo scenarios (`react-native-expo`)

There is no phone or emulator. RN scenarios are type `test` (or `readonly` for concepts that need a device) and run in vitest + jsdom:

* `import ... from "react-native"` resolves to **react-native-web**, so `View`, `Text`, `Pressable`, `TextInput`, `FlatList`, `SectionList`, `ScrollView`, `Image`, `Switch`, `ActivityIndicator`, `StyleSheet`, `Platform`, `Animated`, `useWindowDimensions`, `useColorScheme`, `Keyboard`, `Alert` (web stub) are real and rendered to DOM. Learners write normal RN code.
* `@react-native-async-storage/async-storage` (in-memory, async) and `expo-status-bar` (renders nothing) exist as stand-ins. **No other Expo or RN package is installed**: do not import `expo-router`, `@react-navigation/*`, `expo-camera`, `expo-location`, etc. Instead inject the thing as a prop or a small local module (e.g. `permissions.js`) that the test passes or mocks, and explain the real package in `answer.md`.
* Testing Library queries work: RN `testID` becomes `data-testid`; `accessibilityRole="button"` becomes `role=button` (a `Pressable` with `accessibilityRole="button"` and a text child is found by `getByRole("button", { name })`); `accessibilityLabel` becomes `aria-label`; `Switch` has role `switch`; `TextInput` is an `<input>` (`getByPlaceholderText`, `user.type`); `onPress` fires on `user.click`; `onChangeText` fires on typing.
* Styles can be asserted: `expect(el).toHaveStyle("background-color: rgb(255, 0, 0); flex-direction: row")`. **Use `rgb(...)` for colours and kebab-case CSS names in a string** (`toHaveStyle({ backgroundColor: "red" })` does not work). RN defaults such as `flexDirection: "column"` are applied.
* `Animated` works (use `useNativeDriver: false`); a finished `Animated.timing` leaves an inline `opacity` / `transform`, assert with `waitFor`.
* `Platform.OS` is `"web"`; a test can set `Platform.OS = "ios"` (restore it afterwards), but react-native-web's `Platform.select` only knows `web` and `default`, so replace `select` too (see scenario 10). `useWindowDimensions()` returns width 0 in jsdom: mock with `vi.mock("react-native", async (orig) => ({ ...(await orig()), useWindowDimensions: () => ({ width: 320, height: 640 }) }))`.
* `FlatList` renders only the first ~10 items in jsdom (`initialNumToRender`); keep test lists short or set `initialNumToRender` yourself. Scroll events (`onEndReached`) cannot be simulated; use buttons ("Load more") or test the logic separately.
* Components are `.jsx` (entry is the component file, e.g. `Profile.jsx`, tests `Profile.test.jsx`). Do not use `.tsx`. Do not add other file types.
* Keep to React 19 / hooks. Use `StyleSheet.create` in solutions.
