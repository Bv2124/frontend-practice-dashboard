/**
 * Local code runner used by POST /api/run and by `npm run verify`.
 *
 *  - node / node-ts : run the entry file as a child process (5 second timeout)
 *  - api            : fire meta.requests at Next.js style route handlers through a small harness
 *  - test           : run vitest (jsdom + Testing Library)
 *  - "types"        : tsc --noEmit
 *
 * Every run happens in a fresh folder under <project>/.runs/ (so `import "react"` etc. resolve through the
 * project's node_modules) and that folder is deleted afterwards. Output size is capped.
 */
import { spawn, spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { FileMap, RunResult, ScenarioMeta, TestCaseResult } from './types';

type Env = Record<string, string | undefined>;
// native realpath: a shell that starts in "d:\..." (lower-case drive) makes Vite load the same module under two ids, and jest-dom then extends a different `expect`
const ROOT = fs.realpathSync.native(process.cwd());
const RUNS_DIR = path.join(ROOT, '.runs');
// The brief asks for 5 seconds. `npm run verify` raises it through this variable because it runs many things at once.
const nodeTimeout = () => Number(process.env.FPD_NODE_TIMEOUT_MS) || 5_000;
const TEST_TIMEOUT_MS = 40_000;
const TYPES_TIMEOUT_MS = 60_000;
const MAX_OUTPUT_CHARS = 100_000;
const MAX_FILES = 60;
const MAX_FILE_CHARS = 300_000;

// ---------------------------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------------------------

/** Only pass a few harmless variables to the child. No tokens, no secrets. */
function safeEnv(extra: Record<string, string> = {}): Env {
  const keep = ['PATH', 'Path', 'PATHEXT', 'SystemRoot', 'windir', 'TEMP', 'TMP', 'TMPDIR', 'HOME', 'USERPROFILE', 'LANG', 'COMSPEC'];
  const env: Env = {};
  for (const k of keep) if (process.env[k] !== undefined) env[k] = process.env[k];
  return { ...env, NODE_ENV: 'development', FORCE_COLOR: '0', NO_COLOR: '1', ...extra };
}

export function killTree(pid: number | undefined): void {
  if (!pid) return;
  try {
    if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(pid), '/T', '/F'], { windowsHide: true });
    else process.kill(-pid, 'SIGKILL');
  } catch {
    /* already gone */
  }
}

/** Validates user supplied file names and returns a clean { relative/path: content } map. */
export function sanitizeFiles(files: FileMap): FileMap {
  const entries = Object.entries(files ?? {});
  if (entries.length === 0) throw new Error('No files were sent.');
  if (entries.length > MAX_FILES) throw new Error(`Too many files (max ${MAX_FILES}).`);
  const clean: FileMap = {};
  for (const [name, content] of entries) {
    if (typeof content !== 'string') throw new Error(`File ${name} is not text.`);
    if (content.length > MAX_FILE_CHARS) throw new Error(`File ${name} is too large.`);
    const rel = name.replace(/\\/g, '/').replace(/^\/+/, '');
    const parts = rel.split('/');
    if (!rel || rel.includes('\0') || /^[a-zA-Z]:/.test(rel) || parts.some((p) => p === '..' || p === '' || p === '.')) {
      throw new Error(`Illegal file name: ${name}`);
    }
    clean[rel] = content;
  }
  return clean;
}

function makeRunDir(files: FileMap): string {
  fs.mkdirSync(RUNS_DIR, { recursive: true });
  const dir = path.join(RUNS_DIR, `${Date.now().toString(36)}-${crypto.randomBytes(4).toString('hex')}`);
  fs.mkdirSync(dir, { recursive: true });
  for (const [rel, content] of Object.entries(files)) {
    const abs = path.join(dir, ...rel.split('/'));
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content, 'utf8');
  }
  return dir;
}

function removeDir(dir: string): void {
  try {
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 150 });
  } catch {
    /* best effort: .runs is git-ignored and cleaned on the next run */
  }
}

interface Captured {
  stdout: string;
  stderr: string;
  exitCode: number | null;
  timedOut: boolean;
  truncated: boolean;
  durationMs: number;
}

function capture(args: string[], cwd: string, timeoutMs: number, env: Env): Promise<Captured> {
  return new Promise((resolve) => {
    const started = Date.now();
    let stdout = '';
    let stderr = '';
    let truncated = false;
    let timedOut = false;
    const child = spawn(process.execPath, args, {
      cwd,
      env: env as NodeJS.ProcessEnv,
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
      detached: process.platform !== 'win32', // own process group so we can kill the whole tree
    });
    const add = (which: 'out' | 'err') => (chunk: Buffer) => {
      const text = chunk.toString('utf8');
      if (stdout.length + stderr.length >= MAX_OUTPUT_CHARS) {
        truncated = true;
        return;
      }
      if (which === 'out') stdout += text;
      else stderr += text;
    };
    child.stdout.on('data', add('out'));
    child.stderr.on('data', add('err'));
    const timer = setTimeout(() => {
      timedOut = true;
      killTree(child.pid);
    }, timeoutMs);
    const finish = (exitCode: number | null) => {
      clearTimeout(timer);
      if (truncated) stdout += '\n…output truncated…';
      resolve({ stdout, stderr, exitCode, timedOut, truncated, durationMs: Date.now() - started });
    };
    child.on('error', (err) => {
      stderr += `\nFailed to start: ${err.message}`;
      finish(null);
    });
    child.on('close', (code) => finish(code));
  });
}

function toResult(c: Captured, extra: Partial<RunResult> = {}): RunResult {
  const stderr = c.timedOut ? `${c.stderr}\n⏱ Stopped: the code ran longer than the time limit.`.trim() : c.stderr;
  return {
    ok: c.exitCode === 0 && !c.timedOut,
    stdout: c.stdout,
    stderr,
    exitCode: c.exitCode,
    timedOut: c.timedOut,
    truncated: c.truncated,
    durationMs: c.durationMs,
    ...extra,
  };
}

// Files that use `import` run as ES modules through Node's automatic detection; hide the harmless "add type: module" hint.
const NOWARN = '--disable-warning=MODULE_TYPELESS_PACKAGE_JSON';

/** node_modules/<name> from the project folder upwards, so hoisted / monorepo installs work too. */
function findPkg(name: string): string {
  for (let dir = ROOT; ; dir = path.dirname(dir)) {
    const p = path.join(dir, 'node_modules', name);
    if (fs.existsSync(p)) return p;
    if (path.dirname(dir) === dir) return path.join(ROOT, 'node_modules', name);
  }
}

const TOOLS = {
  tsx: 'tsx',
  tsc: path.join(findPkg('typescript'), 'bin', 'tsc'),
  vitest: path.join(findPkg('vitest'), 'vitest.mjs'),
};

function pickEntry(meta: ScenarioMeta, files: FileMap): string {
  if (meta.entry && files[meta.entry] !== undefined) return meta.entry;
  const guess = Object.keys(files).find((f) => /^(index|main|app|route|solution)\.(m|c)?(j|t)sx?$/.test(f));
  const first = guess ?? Object.keys(files).find((f) => /\.(m|c)?(j|t)sx?$/.test(f));
  if (!first) throw new Error('No JavaScript or TypeScript entry file found.');
  return first;
}

// ---------------------------------------------------------------------------------------------
// node / node-ts
// ---------------------------------------------------------------------------------------------

async function runNode(meta: ScenarioMeta, files: FileMap): Promise<RunResult> {
  const entry = pickEntry(meta, files);
  const dir = makeRunDir(files);
  try {
    const args = meta.type === 'node-ts' || /\.(m|c)?tsx?$/.test(entry) ? [NOWARN, '--import', TOOLS.tsx, entry] : [NOWARN, entry];
    return toResult(await capture(args, dir, nodeTimeout(), safeEnv()));
  } finally {
    removeDir(dir);
  }
}

// ---------------------------------------------------------------------------------------------
// api: a tiny harness that calls Route Handlers directly (no HTTP server needed)
// ---------------------------------------------------------------------------------------------

const HARNESS = String.raw`
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const spec = JSON.parse(fs.readFileSync('__spec.json', 'utf8'));
let RequestClass = Request;
try {
  const mod = await import('next/server');
  RequestClass = mod.NextRequest;
} catch {
  // plain Request is fine for most handlers
}

const STATUS_TEXT = { 200: 'OK', 201: 'Created', 202: 'Accepted', 204: 'No Content', 301: 'Moved Permanently', 302: 'Found', 304: 'Not Modified', 307: 'Temporary Redirect', 308: 'Permanent Redirect', 400: 'Bad Request', 401: 'Unauthorized', 403: 'Forbidden', 404: 'Not Found', 405: 'Method Not Allowed', 409: 'Conflict', 410: 'Gone', 422: 'Unprocessable Entity', 429: 'Too Many Requests', 500: 'Internal Server Error', 501: 'Not Implemented', 503: 'Service Unavailable' };
const modules = new Map();
let crashed = false;

for (const r of spec.requests) {
  const method = String(r.method || 'GET').toUpperCase();
  const file = r.file || spec.entry;
  console.log('→ ' + method + ' ' + r.path + (r.label ? '   (' + r.label + ')' : ''));
  try {
    if (!modules.has(file)) modules.set(file, await import(pathToFileURL(path.resolve(file)).href));
    const handler = modules.get(file)[method];
    if (typeof handler !== 'function') {
      console.log('← 405 Method Not Allowed (' + file + ' does not export ' + method + ')\n');
      continue;
    }
    const headers = new Headers(r.headers || {});
    const hasBody = r.body !== undefined && method !== 'GET' && method !== 'HEAD';
    if (hasBody && typeof r.body !== 'string' && !headers.has('content-type')) headers.set('content-type', 'application/json');
    const req = new RequestClass('http://localhost:3000' + r.path, {
      method,
      headers,
      body: hasBody ? (typeof r.body === 'string' ? r.body : JSON.stringify(r.body)) : undefined,
    });
    const res = await handler(req, { params: Promise.resolve(r.params || {}) });
    if (!(res instanceof Response)) {
      console.log('← handler did not return a Response (got ' + typeof res + ')\n');
      crashed = true;
      continue;
    }
    console.log(('← ' + res.status + ' ' + (res.statusText || STATUS_TEXT[res.status] || '')).trim());
    for (const [k, v] of res.headers) console.log('  ' + k + ': ' + v);
    const text = await res.text();
    let shown = text;
    try { shown = JSON.stringify(JSON.parse(text), null, 2); } catch {}
    console.log(shown ? shown : '(empty body)');
    console.log('');
  } catch (err) {
    crashed = true;
    console.log('← handler threw: ' + (err && err.stack ? err.stack : err) + '\n');
  }
}
process.exit(crashed ? 1 : 0);
`;

async function runApi(meta: ScenarioMeta, files: FileMap): Promise<RunResult> {
  const entry = pickEntry(meta, files);
  const requests = meta.requests ?? [];
  if (requests.length === 0) throw new Error('This api scenario has no "requests" in meta.json.');
  const dir = makeRunDir({
    ...files,
    '__harness.mts': HARNESS,
    '__spec.json': JSON.stringify({ entry, requests }),
  });
  try {
    return toResult(await capture([NOWARN, '--import', TOOLS.tsx, '__harness.mts'], dir, nodeTimeout(), safeEnv()));
  } finally {
    removeDir(dir);
  }
}

// ---------------------------------------------------------------------------------------------
// test: vitest + jsdom + Testing Library
// ---------------------------------------------------------------------------------------------

const VITEST_CONFIG = `
import { transform } from 'esbuild';
// React Native scenarios: \`react-native\` is react-native-web (real DOM, so Testing Library works), and the few
// Expo / ecosystem packages the exercises import are tiny in-memory stand-ins.
const RN_SHIMS = {
  '@react-native-async-storage/async-storage':
    'const m = new Map(); const wait = (v) => new Promise((r) => setTimeout(() => r(v), 0));' +
    'export default { getItem: (k) => wait(m.has(k) ? m.get(k) : null), setItem: (k, v) => wait(void m.set(k, String(v))),' +
    ' removeItem: (k) => wait(void m.delete(k)), clear: () => wait(void m.clear()), getAllKeys: () => wait([...m.keys()]) };',
  'expo-status-bar': 'export const StatusBar = () => null;',
};
export default {
  resolve: { alias: { 'react-native': 'react-native-web' } },
  plugins: [{
    name: 'rn-shims',
    enforce: 'pre',
    resolveId(id) { return id in RN_SHIMS ? '\\0rn-shim:' + id : null; },
    load(id) { return id.startsWith('\\0rn-shim:') ? RN_SHIMS[id.slice(9)] : null; },
  }, {
    // Sandpack style projects put JSX inside .js files; Vite only expects it in .jsx / .tsx.
    name: 'js-with-jsx',
    enforce: 'pre',
    async transform(code, id) {
      const file = id.split('?')[0];
      if (!/\\.js$/.test(file) || file.includes('node_modules')) return null;
      const r = await transform(code, { loader: 'jsx', jsx: 'automatic', sourcemap: true, format: 'esm' });
      return { code: r.code, map: r.map };
    },
  }],
  test: {
    environment: 'jsdom',
    globals: true,
    server: { deps: { inline: ['react-native-web'] } },
    include: ['**/*.test.{js,jsx,ts,tsx}'],
    setupFiles: ['./__setup.js'],
    testTimeout: 8000,
  },
};
`;

interface VitestJson {
  testResults?: {
    name: string;
    message?: string;
    assertionResults?: { fullName?: string; title: string; status: string; failureMessages?: string[] }[];
  }[];
}

async function runTests(files: FileMap): Promise<RunResult> {
  const dir = makeRunDir({
    ...files,
    '__setup.js': "import '@testing-library/jest-dom/vitest';\n",
    'vitest.config.mjs': VITEST_CONFIG,
  });
  try {
    const captured = await capture(
      [TOOLS.vitest, 'run', '--config', 'vitest.config.mjs', '--root', '.', '--reporter=json', '--outputFile=__result.json'],
      dir,
      TEST_TIMEOUT_MS,
      safeEnv(),
    );
    const tests: TestCaseResult[] = [];
    let suiteError = '';
    try {
      const json = JSON.parse(fs.readFileSync(path.join(dir, '__result.json'), 'utf8')) as VitestJson;
      for (const file of json.testResults ?? []) {
        if (file.message && !(file.assertionResults ?? []).length) suiteError += `${file.name}: ${file.message}\n`;
        for (const t of file.assertionResults ?? []) {
          tests.push({
            name: t.fullName || t.title,
            status: t.status === 'passed' ? 'passed' : t.status === 'failed' ? 'failed' : 'skipped',
            message: t.failureMessages?.join('\n').replace(/\u001b\[[0-9;]*m/g, ''),
          });
        }
      }
    } catch {
      /* no JSON: fall through and show raw output */
    }
    const allPassed = tests.length > 0 && tests.every((t) => t.status !== 'failed');
    const noise = (s: string) => s.split('\n').filter((l) => !/^JSON report written to/.test(l)).join('\n').trim();
    const result = toResult({ ...captured, stdout: noise(captured.stdout), stderr: noise(captured.stderr) }, { tests });
    result.ok = captured.exitCode === 0 && allPassed && !captured.timedOut;
    if (suiteError) result.stderr = `${result.stderr}\n${suiteError}`.trim();
    if (tests.length === 0 && !captured.timedOut && !result.stderr) result.stderr = 'No tests were found or the test file failed to load.';
    return result;
  } finally {
    removeDir(dir);
  }
}

// ---------------------------------------------------------------------------------------------
// types: tsc --noEmit
// ---------------------------------------------------------------------------------------------

export async function checkTypes(files: FileMap): Promise<RunResult> {
  const dir = makeRunDir({
    ...files,
    'tsconfig.json': JSON.stringify({
      compilerOptions: {
        target: 'ES2022',
        lib: ['dom', 'dom.iterable', 'esnext'],
        module: 'esnext',
        moduleResolution: 'bundler',
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        jsx: 'react-jsx',
        esModuleInterop: true,
        types: ['node'],
      },
      include: ['**/*.ts', '**/*.tsx'],
    }),
  });
  try {
    const c = await capture([TOOLS.tsc, '-p', 'tsconfig.json', '--pretty', 'false'], dir, TYPES_TIMEOUT_MS, safeEnv());
    const text = (c.stdout + c.stderr).trim();
    return toResult({ ...c, stdout: text || '✓ No type errors found.', stderr: '' }, { ok: c.exitCode === 0 && !c.timedOut });
  } finally {
    removeDir(dir);
  }
}

// ---------------------------------------------------------------------------------------------
// public entry point
// ---------------------------------------------------------------------------------------------

export type RunMode = 'run' | 'types';

export async function runScenario(meta: ScenarioMeta, rawFiles: FileMap, mode: RunMode = 'run'): Promise<RunResult> {
  try {
    const files = sanitizeFiles(rawFiles);
    if (mode === 'types') return await checkTypes(files);
    switch (meta.type) {
      case 'node':
      case 'node-ts':
        return await runNode(meta, files);
      case 'api':
        return await runApi(meta, files);
      case 'test':
        return await runTests(files);
      default:
        throw new Error(`Scenario type "${meta.type}" is not run by the Node runner.`);
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { ok: false, stdout: '', stderr: message, exitCode: null, timedOut: false, truncated: false, durationMs: 0, error: message };
  }
}
