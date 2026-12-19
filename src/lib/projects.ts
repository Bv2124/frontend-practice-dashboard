/**
 * Runs the mini-projects in projects/<id>/ as child processes: `npm install`, then `npm run dev` on a free port.
 * Processes are tracked on globalThis (survives hot reload) and killed on Stop or when the dashboard exits.
 */
import { spawn, type ChildProcess } from 'node:child_process';
import net from 'node:net';
import { killTree } from './runner';
import type { ProjectStatus } from './types';

type Env = Record<string, string | undefined>;

interface Proc {
  child: ChildProcess | null;
  status: ProjectStatus['status'];
  port?: number;
  buf: string;
  base: number; // characters already dropped from the front of buf
  message?: string;
  probe?: NodeJS.Timeout;
}

const MAX_LOG_CHARS = 200_000;
const FIRST_PORT = 4100;

const g = globalThis as unknown as { __fpdProjects?: Map<string, Proc>; __fpdExitHook?: boolean };
const procs: Map<string, Proc> = (g.__fpdProjects ??= new Map());

if (!g.__fpdExitHook) {
  g.__fpdExitHook = true;
  const killAll = () => {
    for (const p of procs.values()) {
      if (p.probe) clearInterval(p.probe);
      killTree(p.child?.pid);
    }
  };
  process.on('exit', killAll);
  for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP'] as const) {
    process.on(sig, () => {
      killAll();
      process.exit(0);
    });
  }
}

function log(p: Proc, text: string) {
  p.buf += text;
  if (p.buf.length > MAX_LOG_CHARS) {
    const cut = p.buf.length - MAX_LOG_CHARS;
    p.buf = p.buf.slice(cut);
    p.base += cut;
  }
}

function isPortFree(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const srv = net.createServer();
    srv.once('error', () => resolve(false));
    srv.once('listening', () => srv.close(() => resolve(true)));
    srv.listen(port, '127.0.0.1');
  });
}

async function findFreePort(): Promise<number> {
  const taken = new Set([...procs.values()].map((p) => p.port));
  for (let port = FIRST_PORT; port < FIRST_PORT + 200; port++) {
    if (!taken.has(port) && (await isPortFree(port))) return port;
  }
  throw new Error('No free port found.');
}

function canConnect(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const s = net.connect(port, '127.0.0.1');
    s.once('connect', () => (s.destroy(), resolve(true)));
    s.once('error', () => resolve(false));
  });
}

/** Environment for the child: drop variables the dashboard's own Next.js process set for itself. */
function childEnv(port: number): Env {
  const env: Env = {};
  for (const [k, v] of Object.entries(process.env)) {
    if (k.startsWith('__NEXT') || k.startsWith('TURBOPACK') || k === 'NEXT_RUNTIME' || k === 'NODE_ENV') continue;
    env[k] = v;
  }
  return { ...env, PORT: String(port), NEXT_TELEMETRY_DISABLED: '1', BROWSER: 'none', FORCE_COLOR: '0' };
}

function run(p: Proc, command: string, cwd: string, env: Env, onExit: (code: number | null) => void) {
  log(p, `\n$ ${command}\n`);
  const child = spawn(command, {
    cwd,
    env: env as NodeJS.ProcessEnv,
    shell: true, // npm is npm.cmd on Windows
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true,
    detached: process.platform !== 'win32',
  });
  p.child = child;
  child.stdout?.on('data', (d: Buffer) => log(p, d.toString('utf8')));
  child.stderr?.on('data', (d: Buffer) => log(p, d.toString('utf8')));
  child.on('error', (e) => {
    log(p, `\n[error] ${e.message}\n`);
    p.status = 'error';
    p.message = e.message;
  });
  child.on('close', (code) => {
    if (p.child === child) p.child = null;
    onExit(code);
  });
}

export async function startProject(id: string, dir: string): Promise<ProjectStatus> {
  const existing = procs.get(id);
  if (existing && ['installing', 'starting', 'running'].includes(existing.status)) return statusProject(id, 0);

  const port = await findFreePort();
  const p: Proc = { child: null, status: 'installing', port, buf: '', base: 0 };
  procs.set(id, p);
  const env = childEnv(port);

  run(p, 'npm install --no-audit --no-fund', dir, env, (code) => {
    if (p.status === 'stopped') return;
    if (code !== 0) {
      p.status = 'error';
      p.message = `npm install failed (exit code ${code}).`;
      return;
    }
    p.status = 'starting';
    run(p, 'npm run dev', dir, env, (devCode) => {
      if (p.probe) clearInterval(p.probe);
      if (p.status === 'stopped') return;
      p.status = devCode === 0 ? 'stopped' : 'error';
      p.message = devCode === 0 ? 'The dev server exited.' : `The dev server exited with code ${devCode}.`;
    });
    let tries = 0;
    p.probe = setInterval(async () => {
      tries++;
      if (p.status !== 'starting') return void (p.status !== 'running' && clearInterval(p.probe));
      if (await canConnect(port)) {
        p.status = 'running';
        clearInterval(p.probe);
      } else if (tries > 240) {
        p.status = 'error';
        p.message = 'The dev server did not open its port within 2 minutes.';
        clearInterval(p.probe);
      }
    }, 500);
  });
  return statusProject(id, 0);
}

export function stopProject(id: string): ProjectStatus {
  const p = procs.get(id);
  if (p) {
    if (p.probe) clearInterval(p.probe);
    p.status = 'stopped';
    p.message = 'Stopped.';
    killTree(p.child?.pid);
    p.child = null;
    log(p, '\n[stopped]\n');
  }
  return statusProject(id, 0);
}

export function statusProject(id: string, since: number): ProjectStatus {
  const p = procs.get(id);
  if (!p) return { status: 'idle', logs: '', nextOffset: 0 };
  const from = Math.max(0, since - p.base);
  return { status: p.status, port: p.port, logs: p.buf.slice(from), nextOffset: p.base + p.buf.length, message: p.message };
}
