/**
 * npm run verify  -  quality gate for every scenario in scenarios/.
 *
 * For each scenario:
 *  - meta.json is valid; question.md, answer.md, starter/ and solution/ exist
 *  - the solution has no "TODO"; the starter has at least one (runnable types)
 *  - the solution follows the comment standard (WHAT / WHY / HOW header and STEP comments)
 *  - node / node-ts : solution runs, no error, no timeout, matches expectedOutput; node-ts also passes tsc
 *  - api            : every request in meta.requests is fired at the solution handlers (no crash, no 5xx)
 *  - test           : the solution test files pass in vitest
 *  - react/react-ts : the entry bundles with esbuild AND renders in jsdom without throwing
 *  - static         : html is present, js and css parse
 *  - project        : projects/<dir> has package.json (dev script), README with a 60-minute plan, code parses
 *
 * Flags:  --only a,b    only scenarios whose id contains one of the comma separated texts
 *         --cat <category> [--from NN] [--to NN]   one category, optionally a number range
 *         --missing       list catalogue items that have no folder yet
 *         --no-smoke      skip the jsdom render check for react scenarios (faster)
 *         --starters      treat a starter that crashes as a failure (default: warning)
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { build, transform } from 'esbuild';
import { checkTypes, runScenario } from '../src/lib/runner';
import { readFilesDir } from '../src/lib/scenarios';
import { SCENARIO_TYPES, type FileMap, type ScenarioMeta } from '../src/lib/types';

const ROOT = process.cwd();
const SCENARIOS = path.join(ROOT, 'scenarios');
const PROJECTS = path.join(ROOT, 'projects');
// One folder per process so several verify runs can happen at the same time.
const VERIFY_DIR = path.join(ROOT, '.runs', `verify-${process.pid}`);

interface CatalogueItem { n: string; title: string; type: string }
const CATALOGUE: Record<string, CatalogueItem[]> = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs', 'catalogue.json'), 'utf8'));
/** How many scenarios the catalogue asks for per category. */
const TARGETS: Record<string, number> = Object.fromEntries(Object.entries(CATALOGUE).map(([k, v]) => [k, v.length]));

const args = process.argv.slice(2);
const flag = (name: string) => (args.includes(name) ? args[args.indexOf(name) + 1] : '');
const onlyList = flag('--only').split(',').filter(Boolean); // any id containing one of these texts
const catFilter = flag('--cat'); // exact category
const fromNum = flag('--from'); // folder number range, e.g. --from 02 --to 14
const toNum = flag('--to');
const only = [...onlyList, catFilter, fromNum, toNum].filter(Boolean).join(' '); // non-empty = partial run
const wanted = (category: string, folder: string): boolean => {
  const id = `${category}-${folder}`;
  if (onlyList.length && !onlyList.some((t) => id.includes(t))) return false;
  if (catFilter && category !== catFilter) return false;
  const n = Number(folder.split('-')[0]);
  if (fromNum && n < Number(fromNum)) return false;
  if (toNum && n > Number(toNum)) return false;
  return true;
};
const smokeEnabled = !args.includes('--no-smoke');
const strictStarters = args.includes('--starters');
const showMissing = args.includes('--missing');

interface Outcome { id: string; category: string; failures: string[]; warnings: string[] }
const outcomes: Outcome[] = [];

const CODE_EXT = /\.(m|c)?(j|t)sx?$|\.css$|\.html$/;
const isCode = (f: string) => /\.(m|c)?(j|t)sx?$/.test(f);

function tail(text: string, n = 6): string {
  // Errors read best from the top (the message), not the bottom (the stack).
  return text.trim().split('\n').slice(0, n).join('\n    ');
}

/** The file Sandpack renders: App.js / App.tsx when present, otherwise meta.entry. */
function rootFile(files: FileMap, meta: ScenarioMeta): string {
  return ['App.js', 'App.tsx', 'App.jsx'].find((f) => files[f] !== undefined) ?? (meta.entry as string);
}

function checkMeta(meta: ScenarioMeta, category: string, folder: string, fails: string[]) {
  if (meta.category !== category) fails.push(`meta.category "${meta.category}" must equal the folder "${category}"`);
  if (meta.id !== `${category}-${folder}`) fails.push(`meta.id must be "${category}-${folder}" (got "${meta.id}")`);
  if (!meta.title || typeof meta.title !== 'string') fails.push('meta.title is missing');
  if (!['easy', 'medium', 'hard'].includes(meta.difficulty)) fails.push('meta.difficulty must be easy | medium | hard');
  if (!(typeof meta.timeMinutes === 'number' && meta.timeMinutes > 0)) fails.push('meta.timeMinutes must be a positive number');
  if (!Array.isArray(meta.tags) || meta.tags.length === 0) fails.push('meta.tags must be a non-empty array');
  if (!(SCENARIO_TYPES as readonly string[]).includes(meta.type)) fails.push(`meta.type "${meta.type}" is not valid`);
  if (meta.type !== 'readonly' && meta.type !== 'project' && !meta.entry) fails.push('meta.entry is required for runnable types');
  if (meta.type !== 'readonly' && (!Array.isArray(meta.hints) || meta.hints.length === 0)) fails.push('meta.hints needs at least one hint');
  if (meta.type === 'api' && (!Array.isArray(meta.requests) || meta.requests.length === 0)) fails.push('api scenarios need meta.requests');
  if (meta.followUps !== undefined && !Array.isArray(meta.followUps)) fails.push('meta.followUps must be an array');
  if (meta.type === 'node' && meta.category === 'js-output-questions' && typeof meta.expectedOutput !== 'string') fails.push('js-output-questions need meta.expectedOutput');
}

function checkComments(solution: FileMap, fails: string[], warns: string[]) {
  const codeFiles = Object.entries(solution).filter(([n]) => isCode(n) || n.endsWith('.css') || n.endsWith('.html'));
  const all = codeFiles.map(([, c]) => c).join('\n');
  for (const word of ['WHAT:', 'WHY:', 'HOW:']) if (!all.includes(word)) fails.push(`solution is missing the "${word}" header comment`);
  if (!/STEP 1/.test(all)) fails.push('solution is missing numbered "STEP 1:" comments');
  if (!/INTERVIEW TIP:/.test(all)) warns.push('solution has no "INTERVIEW TIP:" comment');
}

async function bundleCheck(dir: string, entry: string, fails: string[]) {
  try {
    await build({
      absWorkingDir: dir,
      entryPoints: [entry],
      bundle: true,
      write: false,
      outdir: path.join(dir, '__out'), // needed for css imports; nothing is written (write: false)
      packages: 'external', // only our own files and relative imports are checked here
      jsx: 'automatic',
      loader: { '.js': 'jsx', '.svg': 'dataurl', '.png': 'dataurl', '.jpg': 'dataurl' },
      logLevel: 'silent',
      format: 'esm',
    });
  } catch (err) {
    const e = err as { errors?: { text: string; location?: { file: string; line: number } }[]; message: string };
    const first = e.errors?.[0];
    fails.push(`bundle error: ${first ? `${first.text}${first.location ? ` (${first.location.file}:${first.location.line})` : ''}` : e.message}`);
  }
}

async function parseCheck(files: FileMap, label: string, fails: string[]) {
  for (const [name, code] of Object.entries(files)) {
    try {
      if (isCode(name)) await transform(code, { loader: /\.tsx?$/.test(name) ? (name.endsWith('x') ? 'tsx' : 'ts') : 'jsx', logLevel: 'silent' });
      else if (name.endsWith('.css')) await transform(code, { loader: 'css', logLevel: 'silent' });
    } catch (e) {
      fails.push(`${label}: cannot parse ${name}: ${(e as Error).message.split('\n')[0]}`);
    }
  }
}

function writeTree(dir: string, files: FileMap) {
  for (const [rel, content] of Object.entries(files)) {
    const abs = path.join(dir, ...rel.split('/'));
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content, 'utf8');
  }
}

interface SmokeJob { outcome: Outcome; dirName: string }
const smokeJobs: SmokeJob[] = [];

async function verifyScenario(category: string, folder: string): Promise<Outcome> {
  const dir = path.join(SCENARIOS, category, folder);
  const out: Outcome = { id: `${category}-${folder}`, category, failures: [], warnings: [] };
  const fails = out.failures;
  const warns = out.warnings;

  let meta: ScenarioMeta;
  try {
    meta = JSON.parse(fs.readFileSync(path.join(dir, 'meta.json'), 'utf8'));
  } catch (e) {
    fails.push(`meta.json missing or invalid JSON: ${(e as Error).message}`);
    return out;
  }
  checkMeta(meta, category, folder, fails);

  const read = (f: string) => (fs.existsSync(path.join(dir, f)) ? fs.readFileSync(path.join(dir, f), 'utf8') : '');
  if (read('question.md').trim().length < 20) fails.push('question.md is missing or empty');
  const answer = read('answer.md');
  if (answer.trim().length < 150) fails.push('answer.md is missing or too short');
  else if (!/analogy/i.test(answer)) warns.push('answer.md has no "Analogy" section');

  if (meta.type === 'readonly') return out;

  const starter = readFilesDir(path.join(dir, 'starter'));
  const solution = readFilesDir(path.join(dir, 'solution'));
  if (!fs.existsSync(path.join(dir, 'solution'))) fails.push('solution/ folder is missing');
  if (Object.keys(solution).length === 0) fails.push('solution/ is empty');

  if (meta.type === 'project') {
    const pdir = path.join(PROJECTS, meta.projectDir ?? meta.id);
    let pkg: { scripts?: Record<string, string> } = {};
    try {
      pkg = JSON.parse(fs.readFileSync(path.join(pdir, 'package.json'), 'utf8'));
    } catch {
      fails.push(`projects/${meta.projectDir ?? meta.id}/package.json is missing`);
      return out;
    }
    if (!pkg.scripts?.dev) fails.push('project package.json needs a "dev" script');
    const readme = fs.existsSync(path.join(pdir, 'README.md')) ? fs.readFileSync(path.join(pdir, 'README.md'), 'utf8') : '';
    if (!/60[- ]minute/i.test(readme)) fails.push('project README.md needs a "60-minute interview plan"');
    const code: FileMap = {};
    const walk = (d: string, prefix: string) => {
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        if (['node_modules', '.next', 'data'].includes(e.name)) continue;
        if (e.isDirectory()) walk(path.join(d, e.name), `${prefix}${e.name}/`);
        else if (CODE_EXT.test(e.name)) code[`${prefix}${e.name}`] = fs.readFileSync(path.join(d, e.name), 'utf8');
      }
    };
    walk(pdir, '');
    await parseCheck(code, 'project', fails);
    if (Object.values(code).some((c) => c.includes('TODO'))) fails.push('project code contains "TODO"');
    return out;
  }

  // --- starter / solution hygiene (runnable types) ---
  if (Object.keys(starter).length === 0) fails.push('starter/ is missing or empty');
  else if (!Object.values(starter).some((c) => c.includes('TODO'))) fails.push('no starter file contains a "TODO" marker');
  for (const [name, content] of Object.entries(solution)) if (content.includes('TODO')) fails.push(`solution/${name} contains "TODO"`);
  if (meta.entry) {
    if (starter[meta.entry] === undefined && !meta.entry.includes('*')) warns.push(`starter has no "${meta.entry}" file`);
    if (solution[meta.entry] === undefined) fails.push(`solution has no entry file "${meta.entry}"`);
  }
  checkComments(solution, fails, warns);
  if (fails.length) return out;

  // --- per-type execution ---
  switch (meta.type) {
    case 'node':
    case 'node-ts':
    case 'api': {
      const res = await runScenario(meta, solution);
      if (!res.ok) fails.push(`solution failed (exit ${res.exitCode}${res.timedOut ? ', timed out' : ''}):\n    ${tail(res.stderr || res.stdout)}`);
      else if (meta.type === 'api' && /^← 5\d\d/m.test(res.stdout)) fails.push(`an api request returned 5xx:\n    ${tail(res.stdout.split('\n').filter((l) => l.startsWith('←')).join('\n'), 10)}`);
      else if (meta.expectedOutput !== undefined) {
        const a = res.stdout.replace(/\r\n/g, '\n').trim();
        const b = meta.expectedOutput.replace(/\r\n/g, '\n').trim();
        if (a !== b) fails.push(`output does not match expectedOutput.\n    --- actual ---\n    ${a.split('\n').join('\n    ')}\n    --- expected ---\n    ${b.split('\n').join('\n    ')}`);
      }
      if (meta.type !== 'api' && meta.type === 'node-ts' && !fails.length) {
        const t = await checkTypes(solution);
        if (!t.ok) fails.push(`tsc errors:\n    ${tail(t.stdout, 10)}`);
      }
      if (!fails.length) {
        const s = await runScenario(meta, starter);
        if (!s.ok && !(meta.type === 'api')) (strictStarters ? fails : warns).push(`starter crashes:\n    ${tail(s.stderr || s.stdout, 4)}`);
      }
      break;
    }
    case 'test': {
      const res = await runScenario(meta, solution);
      if (!res.ok) {
        const bad = (res.tests ?? []).filter((t) => t.status === 'failed').map((t) => `✗ ${t.name}: ${(t.message ?? '').split('\n')[0]}`);
        fails.push(`tests failed:\n    ${bad.length ? bad.join('\n    ') : tail(res.stderr || res.stdout)}`);
      } else if ((res.tests ?? []).length < 2) warns.push('fewer than 2 tests in the solution');
      if (!fails.length) {
        const s = await runScenario(meta, starter);
        if (!s.ok) (strictStarters ? fails : warns).push(`starter tests fail or crash:\n    ${tail(s.stderr || s.stdout, 4)}`);
      }
      break;
    }
    case 'react':
    case 'react-ts':
    case 'static': {
      const tmp = path.join(VERIFY_DIR, 'build', out.id);
      fs.rmSync(tmp, { recursive: true, force: true });
      writeTree(tmp, solution);
      if (meta.type === 'static') {
        if (!solution['index.html']) fails.push('static scenarios need an index.html in solution/');
        await parseCheck(solution, 'solution', fails);
        await parseCheck(starter, 'starter', warns);
      } else {
        const root = rootFile(solution, meta);
        await bundleCheck(tmp, root, fails);
        if (root !== meta.entry && solution[meta.entry as string] !== undefined) await bundleCheck(tmp, meta.entry as string, fails);
        const startTmp = path.join(VERIFY_DIR, 'build-starter', out.id);
        fs.rmSync(startTmp, { recursive: true, force: true });
        writeTree(startTmp, starter);
        const startFails: string[] = [];
        if (starter[rootFile(starter, meta)]) await bundleCheck(startTmp, rootFile(starter, meta), startFails);
        for (const f of startFails) (strictStarters ? fails : warns).push(`starter: ${f}`);
        if (meta.type === 'react-ts') {
          const t = await checkTypes(solution);
          if (!t.ok) fails.push(`tsc errors:\n    ${tail(t.stdout, 10)}`);
        }
        if (!fails.length && smokeEnabled) smokeJobs.push({ outcome: out, dirName: out.id });
      }
      break;
    }
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// jsdom render smoke test for react scenarios (one vitest process for all of them)
// ---------------------------------------------------------------------------------------------

const SMOKE_CONFIG = `
import { transform } from 'esbuild';
export default {
  plugins: [{
    name: 'js-with-jsx',
    enforce: 'pre',
    async transform(code, id) {
      const file = id.split('?')[0];
      if (!/\\.js$/.test(file) || file.includes('node_modules')) return null;
      const r = await transform(code, { loader: 'jsx', jsx: 'automatic', sourcemap: true, format: 'esm' });
      return { code: r.code, map: r.map };
    },
  }],
  test: { environment: 'jsdom', globals: true, include: ['*/smoke.test.jsx'], setupFiles: ['./setup.js'], testTimeout: 15000, css: false },
};
`;

const SMOKE_SETUP = `
import '@testing-library/jest-dom/vitest';
// Network is never touched: fetch stays pending so components just show their loading state.
globalThis.fetch = () => new Promise(() => {});
class Stub { observe() {} unobserve() {} disconnect() {} takeRecords() { return []; } }
globalThis.IntersectionObserver = globalThis.IntersectionObserver || Stub;
globalThis.ResizeObserver = globalThis.ResizeObserver || Stub;
window.matchMedia = window.matchMedia || ((q) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, onchange: null, dispatchEvent() { return false; } }));
window.scrollTo = () => {};
Element.prototype.scrollIntoView = Element.prototype.scrollIntoView || function () {};
HTMLDialogElement.prototype.showModal = HTMLDialogElement.prototype.showModal || function () { this.open = true; };
HTMLDialogElement.prototype.close = HTMLDialogElement.prototype.close || function () { this.open = false; };
`;

async function runSmoke() {
  if (!smokeJobs.length) return;
  const dir = path.join(VERIFY_DIR, 'smoke');
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'vitest.config.mjs'), SMOKE_CONFIG);
  fs.writeFileSync(path.join(dir, 'setup.js'), SMOKE_SETUP);
  const names = new Map<string, SmokeJob>();
  smokeJobs.forEach((job, i) => {
    const name = `s${String(i).padStart(3, '0')}`;
    names.set(name, job);
    const sol = readFilesDir(path.join(SCENARIOS, job.outcome.category, job.dirName.slice(job.outcome.category.length + 1), 'solution'));
    writeTree(path.join(dir, name), sol);
    const meta = JSON.parse(fs.readFileSync(path.join(SCENARIOS, job.outcome.category, job.dirName.slice(job.outcome.category.length + 1), 'meta.json'), 'utf8')) as ScenarioMeta;
    fs.writeFileSync(
      path.join(dir, name, 'smoke.test.jsx'),
      `import { render, cleanup, act } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import App from './${rootFile(sol, meta).replace(/\.(tsx?|jsx?)$/, '')}';
afterEach(cleanup);
it('renders without crashing', async () => {
  const { container } = render(<App />);
  expect(container).toBeTruthy();
  await act(async () => { await new Promise((r) => setTimeout(r, 60)); });
});
`,
    );
  });
  process.stdout.write(`\nRender check: ${smokeJobs.length} react scenarios in jsdom… `);
  const vitest = path.join(ROOT, 'node_modules', 'vitest', 'vitest.mjs');
  const result = await new Promise<{ code: number | null; out: string }>((resolve) => {
    let out = '';
    const child = spawn(process.execPath, [vitest, 'run', '--config', 'vitest.config.mjs', '--root', '.', '--reporter=json', '--outputFile=result.json'], {
      cwd: dir,
      env: { ...process.env, NO_COLOR: '1' },
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    });
    child.stdout.on('data', (d) => (out += d));
    child.stderr.on('data', (d) => (out += d));
    child.on('close', (code) => resolve({ code, out }));
  });
  try {
    const json = JSON.parse(fs.readFileSync(path.join(dir, 'result.json'), 'utf8')) as {
      testResults: { name: string; message?: string; assertionResults: { status: string; failureMessages?: string[] }[] }[];
    };
    const seen = new Set<string>();
    for (const file of json.testResults) {
      const m = /[\\/](s\d{3})[\\/]smoke\.test\.jsx$/.exec(file.name);
      const job = m && names.get(m[1]);
      if (!job) continue;
      seen.add(m![1]);
      const failed = file.assertionResults.find((a) => a.status === 'failed');
      if (failed || (file.message && !file.assertionResults.length)) {
        const msg = (failed?.failureMessages?.[0] ?? file.message ?? 'unknown error').replace(/\u001b\[[0-9;]*m/g, '').split('\n').slice(0, 4).join('\n    ');
        job.outcome.failures.push(`does not render in jsdom:\n    ${msg}\n    (if a package is missing, add it to the project's package.json)`);
      }
    }
    for (const [n, job] of names) if (!seen.has(n)) job.outcome.failures.push('render check did not run (vitest crashed)');
    console.log('done');
  } catch {
    console.log('failed to run');
    for (const job of smokeJobs) job.outcome.failures.push(`render check could not run:\n    ${tail(result.out, 8)}`);
  }
}

// ---------------------------------------------------------------------------------------------
// main
// ---------------------------------------------------------------------------------------------

async function pool<T>(items: T[], size: number, fn: (item: T) => Promise<void>) {
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (i < items.length) await fn(items[i++]);
    }),
  );
}

async function main() {
  const started = Date.now();
  process.env.FPD_NODE_TIMEOUT_MS = process.env.FPD_NODE_TIMEOUT_MS ?? '15000'; // tolerate a busy machine
  const jobs: { category: string; folder: string }[] = [];
  const categories: string[] = [];
  if (fs.existsSync(SCENARIOS)) {
    for (const c of fs.readdirSync(SCENARIOS, { withFileTypes: true })) {
      if (!c.isDirectory() || c.name.startsWith('_') || c.name.startsWith('.')) continue;
      categories.push(c.name);
      for (const s of fs.readdirSync(path.join(SCENARIOS, c.name), { withFileTypes: true })) {
        if (s.isDirectory() && wanted(c.name, s.name)) jobs.push({ category: c.name, folder: s.name });
      }
    }
  }
  fs.rmSync(VERIFY_DIR, { recursive: true, force: true });
  fs.mkdirSync(VERIFY_DIR, { recursive: true });

  console.log(`Verifying ${jobs.length} scenarios…`);
  const done: Outcome[] = [];
  await pool(jobs, 4, async (job) => {
    let o: Outcome;
    try {
      o = await verifyScenario(job.category, job.folder);
    } catch (e) {
      o = { id: `${job.category}-${job.folder}`, category: job.category, failures: [`verify crashed: ${(e as Error).stack}`], warnings: [] };
    }
    done.push(o);
    process.stdout.write(o.failures.length ? 'F' : '.');
  });
  console.log('');
  await runSmoke();
  outcomes.push(...done);

  // ---- report ----
  const failed = outcomes.filter((o) => o.failures.length);
  for (const o of failed.sort((a, b) => a.id.localeCompare(b.id))) {
    console.log(`\n✗ ${o.id}`);
    for (const f of o.failures) console.log(`  - ${f}`);
  }
  const warned = outcomes.filter((o) => o.warnings.length && !o.failures.length);
  if (warned.length) {
    console.log(`\nWarnings (${warned.length} scenarios):`);
    for (const o of warned.sort((a, b) => a.id.localeCompare(b.id)).slice(0, 40)) console.log(`  ! ${o.id}: ${o.warnings.map((w) => w.split('\n')[0]).join(' | ')}`);
  }

  const rows = [...new Set([...Object.keys(TARGETS), ...categories])].map((c) => {
    const list = outcomes.filter((o) => o.category === c);
    const bad = list.filter((o) => o.failures.length).length;
    return { category: c, target: TARGETS[c] ?? '-', scenarios: list.length, passed: list.length - bad, failed: bad };
  });
  console.log('');
  console.table(rows);
  const total = outcomes.length;
  const bad = failed.length;
  const target = Object.values(TARGETS).reduce((a, b) => a + b, 0);
  console.log(`Total: ${total} scenarios (catalogue target ${target}), ${total - bad} passed, ${bad} failed, ${Date.now() - started > 1000 ? Math.round((Date.now() - started) / 1000) + 's' : ''}`);
  // ---- catalogue coverage: which numbered items have no folder yet? ----
  if (!only) {
    const missing: string[] = [];
    for (const [c, items] of Object.entries(CATALOGUE)) {
      const folders = fs.existsSync(path.join(SCENARIOS, c)) ? fs.readdirSync(path.join(SCENARIOS, c)) : [];
      for (const item of items) if (!folders.some((f) => f.startsWith(item.n + '-'))) missing.push(`${c}/${item.n} ${item.title}`);
      for (const f of folders) {
        const n = f.split('-')[0];
        if (!items.some((i) => i.n === n)) console.log(`  ! ${c}/${f}: number ${n} is not in docs/catalogue.json`);
      }
    }
    console.log(`Catalogue coverage: ${target - missing.length} of ${target} items have a folder, ${missing.length} missing.`);
    if (showMissing) for (const m of missing) console.log('  missing:', m);
  }
  fs.rmSync(VERIFY_DIR, { recursive: true, force: true });
  process.exit(bad ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
