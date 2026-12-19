import { expect, test, type Page } from '@playwright/test';
import { ID, openScenario, readStore, tab, typeInEditor, watchErrors } from './helpers';

const output = (page: Page) => page.locator('section').filter({ has: page.getByRole('heading', { name: /^(Output|Type check)$/ }) }).first();

test.describe('Node runner (type node)', () => {
  test('Run shows stdout, and the expected output appears only after the first run', async ({ page }) => {
    await openScenario(page, ID.outputQuestion);
    await tab(page, 'Try it').click();
    await expect(page.getByText('Predict the output first.')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Expected output' })).toHaveCount(0);
    await expect(page.getByText('Press Run (or Ctrl+Enter)')).toBeVisible();
    await page.getByRole('button', { name: '▶ Run' }).click();
    await expect(output(page)).toContainText('var loop: 3');
    await expect(output(page)).toContainText('let loop: 2');
    await expect(page.getByRole('heading', { name: 'Expected output' })).toBeVisible();
    await expect(page.getByText('matches expected')).toBeVisible();
    await expect(output(page).getByText('ok', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Clear output' }).click();
    await expect(page.getByText('Press Run (or Ctrl+Enter)')).toBeVisible();
  });

  test('Ctrl+Enter runs the code in the editor', async ({ page }) => {
    await openScenario(page, ID.outputQuestion);
    await tab(page, 'Try it').click();
    await typeInEditor(page, 'console.log("from the editor", 6 * 7);');
    await page.keyboard.press('Control+Enter');
    await expect(output(page)).toContainText('from the editor 42');
    await expect(page.getByText('matches expected')).toHaveCount(0);
  });

  test('runtime error shows stderr and a non-zero exit', async ({ page }) => {
    await openScenario(page, ID.outputQuestion);
    await tab(page, 'Try it').click();
    await typeInEditor(page, 'throw new Error("boom");');
    await page.getByRole('button', { name: '▶ Run' }).click();
    await expect(output(page)).toContainText('boom');
    await expect(output(page).getByText(/^exit 1$/)).toBeVisible();
  });

  test('an infinite loop is stopped after about 5 seconds', async ({ page }) => {
    await openScenario(page, ID.outputQuestion);
    await tab(page, 'Try it').click();
    await typeInEditor(page, 'while (true) {}');
    const t0 = Date.now();
    await page.getByRole('button', { name: '▶ Run' }).click();
    await expect(page.getByRole('button', { name: 'Running…' })).toBeVisible();
    await expect(output(page).getByText('timed out')).toBeVisible({ timeout: 20_000 });
    expect(Date.now() - t0).toBeLessThan(15_000);
    await expect(output(page)).toContainText('Stopped');
  });

  test('edits are saved per scenario, Reset restores the starter after a confirm', async ({ page }) => {
    await openScenario(page, ID.outputQuestion);
    await tab(page, 'Try it').click();
    await typeInEditor(page, 'console.log("kept")');
    await readStore(page, 1300);
    await page.reload();
    await tab(page, 'Try it').click();
    await expect(page.locator('.cm-content').first()).toContainText('console.log("kept")');

    page.once('dialog', (d) => d.dismiss());
    await page.getByRole('button', { name: '↺ Reset' }).click();
    await expect(page.locator('.cm-content').first()).toContainText('kept');
    page.once('dialog', (d) => d.accept());
    await page.getByRole('button', { name: '↺ Reset' }).click();
    await expect(page.locator('.cm-content').first()).toContainText('var loop');
    expect((await readStore(page)).code?.[ID.outputQuestion]).toBeUndefined();
  });

  test('build-from-scratch scenario opens blank; Guided starter / Blank playground switch with a confirm', async ({ page }) => {
    await openScenario(page, ID.nodeBlank);
    await tab(page, 'Try it').click();
    await expect(page.locator('.cm-content').first()).toContainText('Playground');
    page.once('dialog', (d) => d.accept()); // the app confirms whenever the editor differs from the preset
    await page.getByRole('button', { name: 'Guided starter' }).click();
    await expect(page.locator('.cm-content').first()).toContainText('TODO');
    page.once('dialog', (d) => d.accept());
    await page.getByRole('button', { name: 'Blank playground' }).click();
    await expect(page.locator('.cm-content').first()).toContainText('Playground');
  });

  test('Copy code gives feedback', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await openScenario(page, ID.outputQuestion);
    await tab(page, 'Try it').click();
    await page.getByRole('button', { name: 'Copy code' }).click();
    await expect(page.getByRole('button', { name: '✓ Copied' })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('var loop');
  });
});

test.describe('TypeScript runner (type node-ts)', () => {
  test('Run and Check types both work, and a type error is reported', async ({ page }) => {
    await openScenario(page, ID.nodeTs);
    await tab(page, 'Try it').click();
    await page.getByRole('button', { name: '▶ Run' }).click();
    await expect(output(page).locator('xpath=..')).toBeVisible();
    await typeInEditor(page, 'const n: number = "not a number";\nconsole.log(n);\nexport {};\n');
    await page.getByRole('button', { name: 'Check types' }).click();
    await expect(page.getByRole('heading', { name: 'Type check' })).toBeVisible({ timeout: 45_000 });
    await expect(page.locator('main')).toContainText('TS2322');
    await typeInEditor(page, 'const n: number = 1;\nconsole.log(n);\nexport {};\n');
    await page.getByRole('button', { name: 'Check types' }).click();
    await expect(page.locator('main')).toContainText('No type errors found', { timeout: 45_000 });
  });
});

test.describe('API runner (type api)', () => {
  test('fires the listed requests at the handlers and prints status + body', async ({ page }) => {
    await openScenario(page, ID.api);
    await tab(page, 'Try it').click();
    await page.getByText(/Requests sent to your handlers \(\d+\)/).click();
    await expect(page.getByText('POST', { exact: false }).first()).toBeVisible();
    await page.getByRole('button', { name: '▶ Run' }).click();
    await expect(output(page)).toContainText('→ POST /api/todos', { timeout: 30_000 });
    await expect(output(page)).toContainText(/← \d{3}/);
  });
});

test.describe('Test runner (type test)', () => {
  test('starter run lists pass / fail per test', async ({ page }) => {
    await openScenario(page, ID.test);
    await tab(page, 'Try it').click();
    await page.getByRole('button', { name: '▶ Run tests' }).click();
    await expect(output(page).locator('li').first()).toBeVisible({ timeout: 45_000 });
    await expect(output(page).locator('li').first()).toContainText(/Counter/);
  });

  test('a passing test file shows a green result', async ({ page }) => {
    await openScenario(page, ID.test);
    await tab(page, 'Try it').click();
    await typeInEditor(page, '');
    // the Counter component is a separate file in the editor; replace the test file with a trivial passing one
    await page.keyboard.insertText('import { it, expect } from "vitest";\nit("adds", () => { expect(1 + 1).toBe(2); });\n');
    await page.getByRole('button', { name: '▶ Run tests' }).click();
    await expect(output(page)).toContainText('✓', { timeout: 45_000 });
    await expect(output(page).getByText('ok', { exact: true })).toBeVisible();
  });
});

test.describe('React / static editor (Sandpack)', () => {
  test('editor, preview frame and console mount; edits persist; Reset works', async ({ page }) => {
    const errors = watchErrors(page);
    await openScenario(page, ID.react);
    await tab(page, 'Try it').click();
    await expect(page.getByRole('button', { name: '▶ Run' })).toBeVisible();
    await expect(page.locator('.cm-content').first()).toBeVisible({ timeout: 30_000 });
    await expect(page.locator('iframe.sp-preview-iframe, iframe').first()).toBeAttached();
    await typeInEditor(page, 'export default function App() { return <h1>hello e2e</h1>; }');
    await readStore(page, 1300);
    await page.reload();
    await tab(page, 'Try it').click();
    await expect(page.locator('.cm-content').first()).toContainText('hello e2e');
    page.once('dialog', (d) => d.accept());
    await page.getByRole('button', { name: '↺ Reset' }).click();
    await expect(page.locator('.cm-content').first()).not.toContainText('hello e2e');
    page.once('dialog', (d) => d.accept());
    await page.getByRole('button', { name: 'Guided starter' }).click();
    await expect(page.locator('.cm-content').first()).toContainText('TODO');
    expect(errors).toEqual([]);
  });

  test('preview boots, shows the starter app, and re-renders after an edit + Run (needs internet for the Sandpack bundler)', async ({ page }) => {
    test.setTimeout(150_000);
    await openScenario(page, 'react-concepts-01-parent-re-render-causes-child-re-render');
    await tab(page, 'Try it').click();
    const frame = page.frameLocator('iframe').first();
    const booted = await frame.getByText('Naive').first().waitFor({ timeout: 90_000 }).then(() => true, () => false);
    test.skip(!booted, 'Sandpack bundler (CodeSandbox CDN) did not boot within 90 s on this machine');
    await expect(page.locator('.sp-console')).toContainText('rendered');
    await typeInEditor(page, 'export default function App() { return <h1>hello preview</h1>; }');
    await page.keyboard.press('Control+Enter');
    await expect(frame.getByText('hello preview')).toBeVisible({ timeout: 30_000 });
  });

  test('static (HTML/CSS) scenario mounts the editor', async ({ page }) => {
    await openScenario(page, ID.staticCss);
    await tab(page, 'Try it').click();
    await expect(page.locator('.cm-content').first()).toBeVisible({ timeout: 30_000 });
    await expect(page.getByRole('button', { name: 'Blank playground' })).toBeVisible();
  });
});

test.describe('Project runner UI', () => {
  test('idle state: Install & Run enabled, Stop and Open disabled', async ({ page }) => {
    await openScenario(page, ID.project);
    await tab(page, 'Try it').click();
    await expect(page.getByRole('button', { name: /Install & Run/ })).toBeEnabled();
    await expect(page.getByRole('button', { name: /Stop/ })).toBeDisabled();
    await expect(page.getByText('Open (available when running)')).toBeVisible();
    await expect(page.getByText('idle', { exact: true })).toBeVisible();
    await expect(page.getByText('Logs appear here')).toBeVisible();
  });

  test('Install & Run starts the mini project, Open shows its port, Stop ends it (slow, needs npm + internet)', async ({ page }) => {
    test.skip(!process.env.E2E_PROJECT, 'set E2E_PROJECT=1 to run the real npm install / dev server');
    test.setTimeout(300_000);
    await openScenario(page, ID.project);
    await tab(page, 'Try it').click();
    await page.getByRole('button', { name: /Install & Run/ }).click();
    await expect(page.getByText('running', { exact: true })).toBeVisible({ timeout: 280_000 });
    const open = page.getByRole('link', { name: /Open http:\/\/localhost:\d+/ });
    const href = await open.getAttribute('href');
    const res = await page.request.get(href!);
    expect(res.status()).toBe(200);
    await page.getByRole('button', { name: /Stop/ }).click();
    await expect(page.getByText('stopped', { exact: true })).toBeVisible({ timeout: 20_000 });
  });
});
