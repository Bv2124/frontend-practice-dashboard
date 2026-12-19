import fs from 'node:fs';
import path from 'node:path';
import { expect, test, type APIRequestContext, type Page } from '@playwright/test';
import { SCENARIOS_DIR, allMeta, openScenario, tab } from './helpers';

// The three "syntax basics" categories. Every scenario must be red with its starter and green with its solution,
// checked through the same /api/run endpoint the Run button uses.
const CATEGORIES = ['react-syntax', 'typescript-syntax', 'nextjs-syntax', 'react-native-expo'];
const metas = allMeta().filter((m) => CATEGORIES.includes(m.category));

function readTree(dir: string, base = dir, out: Record<string, string> = {}) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) readTree(p, base, out);
    else out[path.relative(base, p).split(path.sep).join('/')] = fs.readFileSync(p, 'utf8');
  }
  return out;
}
const folder = (id: string, category: string) => {
  const f = fs.readdirSync(path.join(SCENARIOS_DIR, category)).find((d) => id === `${category}-${d}`);
  return path.join(SCENARIOS_DIR, category, f as string);
};
const run = async (request: APIRequestContext, id: string, files: Record<string, string>, mode: 'run' | 'types' = 'run') => {
  const res = await request.post('/api/run', { data: { id, files, mode } });
  expect(res.status()).toBe(200);
  return res.json() as Promise<{ ok: boolean; stdout: string; stderr: string; tests?: { status: string }[] }>;
};

test.describe('syntax basics: starter is red, solution is green', () => {
  test('there are 10 scenarios in each syntax category and 30 in react-native-expo', () => {
    for (const c of CATEGORIES) expect(metas.filter((m) => m.category === c)).toHaveLength(c === 'react-native-expo' ? 30 : 10);
  });

  // readonly concept scenarios have nothing to run
  for (const m of metas.filter((x) => x.type !== 'readonly')) {
    test(`${m.id} (${m.type})`, async ({ request }) => {
      test.setTimeout(120_000);
      const dir = folder(m.id, m.category);
      const starter = readTree(path.join(dir, 'starter'));
      const solution = readTree(path.join(dir, 'solution'));
      expect(JSON.stringify(starter)).toContain('TODO');
      expect(JSON.stringify(solution)).not.toContain('TODO');

      const good = await run(request, m.id, solution);
      const bad = await run(request, m.id, starter);
      if (m.type === 'test') {
        expect(good.ok, good.stderr || good.stdout).toBe(true);
        expect(good.tests?.length).toBeGreaterThanOrEqual(4);
        expect(good.tests?.every((t) => t.status === 'passed')).toBe(true);
        // at least one provided test fails until the TODOs are done (not when the learner WRITES the tests)
        if (!m.id.includes('write-the-tests')) {
          expect(bad.ok).toBe(false);
          expect(bad.tests?.some((t) => t.status === 'failed')).toBe(true);
        }
      } else if (m.type === 'node-ts') {
        expect(good.ok, good.stderr).toBe(true);
        expect(good.stdout).not.toContain('FAIL');
        expect(good.stdout).toContain('PASS');
        expect((await run(request, m.id, solution, 'types')).ok).toBe(true);
        expect((await run(request, m.id, starter, 'types')).ok).toBe(false); // type errors until fixed
      } else {
        expect(good.ok, good.stderr).toBe(true);
        expect(good.stdout).not.toMatch(/← 5\d\d/);
        expect(bad.stdout).not.toBe(good.stdout); // the starter's responses differ from the finished ones
      }
    });
  }
});

test.describe('syntax basics: the Try it tab opens on the guided starter', () => {
  const output = (page: Page) => page.locator('section').filter({ has: page.getByRole('heading', { name: /^(Output|Type check)$/ }) }).first();
  const first = (c: string) => metas.find((m) => m.category === c && m.id.startsWith(`${c}-01-`))!.id;

  test('categories are listed first on the home page', async ({ page }) => {
    await page.goto('/');
    const titles = await page.getByRole('heading', { level: 3 }).allInnerTexts();
    expect(titles.slice(0, 4)).toEqual(['React syntax basics', 'TypeScript syntax basics', 'Next.js syntax basics', 'React Native with Expo']);
  });

  test('react-syntax: starter has TODOs, Run tests shows red tests', async ({ page }) => {
    await openScenario(page, first('react-syntax'));
    await tab(page, 'Try it').click();
    await expect(page.locator('.cm-content').first()).toContainText('TODO', { timeout: 30_000 });
    await expect(page.getByRole('button', { name: 'Blank playground' })).toHaveCount(0);
    await page.getByRole('button', { name: '▶ Run tests' }).click();
    await expect(output(page).locator('li').first()).toBeVisible({ timeout: 45_000 });
    await expect(output(page)).toContainText('✗');
  });

  test('typescript-syntax: Run prints labelled checks, Check types reports errors', async ({ page }) => {
    await openScenario(page, first('typescript-syntax'));
    await tab(page, 'Try it').click();
    await expect(page.locator('.cm-content').first()).toContainText('TODO', { timeout: 30_000 });
    await page.getByRole('button', { name: '▶ Run' }).click();
    await expect(output(page)).toContainText(/PASS|FAIL/, { timeout: 30_000 });
    await page.getByRole('button', { name: 'Check types' }).click();
    await expect(page.locator('main')).toContainText(/TS\d{4}/, { timeout: 45_000 });
  });

  test('nextjs-syntax: Run fires the listed requests', async ({ page }) => {
    await openScenario(page, first('nextjs-syntax'));
    await tab(page, 'Try it').click();
    await expect(page.locator('.cm-content').first()).toContainText('TODO', { timeout: 30_000 });
    await page.getByRole('button', { name: '▶ Run' }).click();
    await expect(output(page)).toContainText('→ GET', { timeout: 30_000 });
    await expect(output(page)).toContainText(/← \d{3}/);
  });
});
