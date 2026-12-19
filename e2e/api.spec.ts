import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { expect, test, type APIRequestContext } from '@playwright/test';
import { ID, allMeta } from './helpers';

const metas = allMeta();
const run = (request: APIRequestContext, data: unknown, headers: Record<string, string> = {}) =>
  request.post('/api/run', { data, headers });

test.describe('GET /api/scenario/[id]', () => {
  test('every scenario returns a valid payload without answer or solution', async ({ request }) => {
    test.setTimeout(180_000);
    const bad: string[] = [];
    const queue = [...metas];
    await Promise.all(Array.from({ length: 8 }, async () => {
      for (let m = queue.pop(); m; m = queue.pop()) {
        const res = await request.get(`/api/scenario/${m.id}`);
        const j = await res.json();
        const ok = res.status() === 200 && j.meta?.id === m.id && typeof j.question === 'string' && j.question.length > 20
          && typeof j.hasAnswer === 'boolean' && j.answer === undefined && j.solution === undefined;
        if (!ok) bad.push(`${m.id} (${res.status()})`);
      }
    }));
    expect(bad).toEqual([]);
  });

  test('part=answer and part=solution return content; unknown ids are 404', async ({ request }) => {
    const a = await request.get(`/api/scenario/${ID.nodeBlank}?part=answer`);
    expect(a.status()).toBe(200);
    expect((await a.json()).answer.length).toBeGreaterThan(50);
    const s = await request.get(`/api/scenario/${ID.nodeBlank}?part=solution`);
    expect(Object.keys((await s.json()).solution)).toContain('index.js');
    expect((await request.get('/api/scenario/nope')).status()).toBe(404);
    expect((await request.get('/api/scenario/nope?part=answer')).status()).toBe(404);
    expect((await request.get('/api/scenario/..%2F..%2Fpackage.json')).status()).toBe(404);
  });
});

test.describe('localhost guard', () => {
  const body = { id: ID.outputQuestion, files: { 'index.js': 'console.log(1)' } };
  test('foreign Host header is refused on every API route', async ({ request }) => {
    for (const host of ['evil.com', 'localhost.evil.com', '192.168.1.5:3000']) {
      expect((await run(request, body, { host })).status(), host).toBe(403);
      expect((await request.get(`/api/scenario/${ID.outputQuestion}`, { headers: { host } })).status(), host).toBe(403);
      expect((await request.get('/api/project?id=x', { headers: { host } })).status(), host).toBe(403);
      expect((await request.post('/api/project', { data: { id: ID.project, action: 'stop' }, headers: { host } })).status(), host).toBe(403);
    }
  });
  test('foreign or opaque Origin is refused (cross-site POST)', async ({ request }) => {
    for (const origin of ['http://evil.com', 'null', 'https://localhost.evil.com']) {
      expect((await run(request, body, { origin })).status(), origin).toBe(403);
    }
    expect((await run(request, body, { origin: 'http://localhost:3000' })).status()).toBe(200);
  });
});

test.describe('network exposure', () => {
  test('the server is not reachable on the LAN address, even with a spoofed Host: localhost header', async ({ baseURL }) => {
    const lan = Object.values(os.networkInterfaces()).flat().find((i) => i && i.family === 'IPv4' && !i.internal)?.address;
    test.skip(!lan, 'no LAN interface on this machine');
    const port = new URL(baseURL!).port;
    const attempt = await fetch(`http://${lan}:${port}/api/run`, {
      method: 'POST', headers: { host: `localhost:${port}`, 'content-type': 'application/json' },
      body: JSON.stringify({ id: ID.outputQuestion, files: { 'index.js': 'console.log(1)' } }),
    }).then((r) => r.status, () => 'refused');
    expect(attempt, 'the runner executes code, so it must listen on 127.0.0.1 only (next dev -H 127.0.0.1)').toBe('refused');
  });
});

test.describe('POST /api/run', () => {
  test('runs node code and returns stdout', async ({ request }) => {
    const j = await (await run(request, { id: ID.outputQuestion, files: { 'index.js': 'console.log(6*7)' } })).json();
    expect(j).toMatchObject({ ok: true, exitCode: 0, timedOut: false });
    expect(j.stdout.trim()).toBe('42');
  });

  test('rejects bad bodies', async ({ request }) => {
    expect((await request.post('/api/run', { headers: { 'content-type': 'application/json' }, data: '{oops' })).status()).toBe(400);
    expect((await run(request, { files: {} })).status()).toBe(400);
    expect((await run(request, { id: 'nope', files: { 'a.js': '1' } })).status()).toBe(400);
    expect((await run(request, { id: ID.outputQuestion })).status()).toBe(400);
    expect((await request.post('/api/run', { headers: { 'content-type': 'application/json' }, data: 'null' })).status()).toBe(400);
  });

  test('rejects illegal file names (path traversal, absolute, drive, empty, dot segments)', async ({ request }) => {
    for (const name of ['../evil.js', '..\\evil.js', 'a/../../evil.js', 'C:/evil.js', 'a//b.js', './a.js', 'a/./b.js']) {
      const j = await (await run(request, { id: ID.outputQuestion, files: { [name]: 'console.log(1)', 'index.js': 'console.log(2)' } })).json();
      expect(j.ok, name).toBe(false);
      expect(j.error, name).toMatch(/Illegal file name/);
    }
  });

  test('limits: too many files, and a file that is too large', async ({ request }) => {
    const many = Object.fromEntries(Array.from({ length: 61 }, (_, i) => [`f${i}.js`, '1']));
    expect((await (await run(request, { id: ID.outputQuestion, files: many })).json()).error).toMatch(/Too many files/);
    const big = { 'index.js': 'x'.repeat(300_001) };
    expect((await (await run(request, { id: ID.outputQuestion, files: big })).json()).error).toMatch(/too large/);
    const notText = { 'index.js': 123 };
    expect((await (await run(request, { id: ID.outputQuestion, files: notText })).json()).error).toMatch(/not text/);
  });

  test('a runaway loop is killed at the time limit', async ({ request }) => {
    const t0 = Date.now();
    const j = await (await run(request, { id: ID.outputQuestion, files: { 'index.js': 'while(true){}' } })).json();
    expect(j.timedOut).toBe(true);
    expect(j.ok).toBe(false);
    expect(Date.now() - t0).toBeLessThan(15_000);
  });

  test('huge output is truncated', async ({ request }) => {
    const code = 'for (let i = 0; i < 20000; i++) console.log("x".repeat(100));';
    const j = await (await run(request, { id: ID.outputQuestion, files: { 'index.js': code } })).json();
    expect(j.truncated).toBe(true);
    expect(j.stdout.length).toBeLessThan(400_000);
  });

  test('the child process gets a minimal environment (no tokens or npm / next variables)', async ({ request }) => {
    const j = await (await run(request, { id: ID.outputQuestion, files: { 'index.js': 'console.log(JSON.stringify(Object.keys(process.env)))' } })).json();
    const keys: string[] = JSON.parse(j.stdout);
    expect(keys.filter((k) => /^(npm_|__NEXT|NEXT_)/i.test(k) || /TOKEN|SECRET|PASSWORD|API_KEY/i.test(k))).toEqual([]);
  });

  test('run folders are cleaned up: two runs do not see each other\'s files', async ({ request }) => {
    await run(request, { id: ID.outputQuestion, files: { 'index.js': 'require("fs").writeFileSync("leak.txt","x")' } });
    const j = await (await run(request, { id: ID.outputQuestion, files: { 'index.js': 'console.log(require("fs").readdirSync(".").join(","))' } })).json();
    expect(j.stdout.trim()).toBe('index.js');
  });

  test('test scenario: the reference solution passes with the jest-dom matchers', async ({ request }) => {
    const dir = 'scenarios/testing/01-test-a-counter-with-rtl/solution';
    const files = Object.fromEntries(fs.readdirSync(dir).map((f) => [f, fs.readFileSync(path.join(dir, f), 'utf8')]));
    const j = await (await run(request, { id: ID.test, files })).json();
    expect(j.tests.map((t: { status: string; message?: string }) => t.status + ' ' + (t.message ?? '').slice(0, 80))).toEqual(Array(j.tests.length).fill('passed '));
    expect(j.ok).toBe(true);
  });

  test('mode=types type-checks TypeScript', async ({ request }) => {
    const bad = await (await run(request, { id: ID.nodeTs, mode: 'types', files: { 'index.ts': 'const n: number = "a"; export {};' } })).json();
    expect(bad.ok).toBe(false);
    expect(bad.stdout).toContain('TS2322');
    const good = await (await run(request, { id: ID.nodeTs, mode: 'types', files: { 'index.ts': 'const n: number = 1; export {n};' } })).json();
    expect(good.ok).toBe(true);
  });

  test('a flood of runs is capped with 429 instead of spawning unlimited processes', async ({ request }) => {
    const slow = { id: ID.outputQuestion, files: { 'index.js': 'setTimeout(() => {}, 2500)' } };
    const codes = await Promise.all(Array.from({ length: 14 }, () => run(request, slow).then((r) => r.status())));
    expect(codes.filter((c) => c === 429).length).toBeGreaterThan(0);
    expect(codes.filter((c) => c === 200).length).toBeGreaterThan(0);
  });

  test('the scenario type decides how code runs, not the browser (a react scenario is refused)', async ({ request }) => {
    const j = await (await run(request, { id: ID.react, files: { 'App.js': 'console.log(1)' } })).json();
    expect(j.ok).toBe(false);
    expect(j.error).toMatch(/not run by the Node runner/);
  });

  test('api scenario fires the meta.json requests, ignoring any browser supplied ones', async ({ request }) => {
    const code = 'export async function GET() { return Response.json({ hi: 1 }); }\nexport async function POST() { return Response.json({ made: true }, { status: 201 }); }\n';
    const j = await (await run(request, { id: ID.api, requests: [{ method: 'GET', path: '/evil' }], files: { 'todos/route.ts': code, 'todos/[id]/route.ts': code } })).json();
    expect(j.stdout).toContain('→ POST /api/todos');
    expect(j.stdout).not.toContain('/evil');
    expect(j.stdout).toContain('← 201');
  });
});

test.describe('/api/project', () => {
  test('GET reports idle for a project that was never started', async ({ request }) => {
    const j = await (await request.get('/api/project?id=never-started')).json();
    expect(j).toMatchObject({ status: 'idle', logs: '', nextOffset: 0 });
  });
  test('POST validates the scenario, type and action', async ({ request }) => {
    expect((await request.post('/api/project', { headers: { 'content-type': 'application/json' }, data: 'nope' })).status()).toBe(400);
    expect((await request.post('/api/project', { headers: { 'content-type': 'application/json' }, data: 'null' })).status()).toBe(400);
    expect((await request.post('/api/project', { data: { id: 'nope', action: 'start' } })).status()).toBe(400);
    expect((await request.post('/api/project', { data: { id: ID.outputQuestion, action: 'start' } })).status()).toBe(400); // not a project
    expect((await request.post('/api/project', { data: { id: ID.project, action: 'launch-missiles' } })).status()).toBe(400);
  });
  test('stop on a project that is not running is harmless', async ({ request }) => {
    const res = await request.post('/api/project', { data: { id: ID.project, action: 'stop' } });
    expect(res.status()).toBe(200);
    expect((await res.json()).status).toMatch(/idle|stopped/);
  });
  test('every project scenario points at a folder with a package.json and a dev script', async () => {
    for (const m of metas.filter((x) => x.type === 'project')) {
      const dir = (m as unknown as { projectDir?: string }).projectDir ?? m.id;
      const pkg = `projects/${dir}/package.json`;
      expect(fs.existsSync(pkg), `${m.id} -> ${pkg}`).toBe(true);
      expect(JSON.parse(fs.readFileSync(pkg, 'utf8')).scripts?.dev, pkg).toBeTruthy();
    }
  });
});
