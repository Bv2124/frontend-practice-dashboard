import fs from 'node:fs';
import { expect, test } from '@playwright/test';
import { ID, allMeta, openScenario, readStore, tab, typeInEditor, watchErrors } from './helpers';

const metas = allMeta();

test.describe('dashboard home', () => {
  test('shows stats, categories and quick links, with no console errors', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Frontend Interview Practice', level: 1 })).toBeVisible();
    await expect(page.getByText(`${metas.length} runnable scenarios`)).toBeVisible();
    await expect(page.getByText('Done', { exact: true })).toBeVisible();
    await expect(page.getByText(`0 / ${metas.length}`)).toBeVisible();
    await expect(page.getByRole('link', { name: /Continue:/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Random scenario/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Mock interview/ }).first()).toBeVisible();
    const categories = new Set(metas.map((m) => m.category));
    await expect(page.getByRole('heading', { level: 3 })).toHaveCount(categories.size);
    await page.waitForTimeout(500);
    expect(errors, 'console / page errors on the home page').toEqual([]);
  });

  test('"Continue" opens the first scenario and a category card opens that category', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /Continue:/ }).click();
    await expect(page).toHaveURL(new RegExp(`/s/${ID.first}$`));
    await page.goto('/');
    await page.getByRole('heading', { name: 'Git & tooling', level: 3 }).click();
    await expect(page).toHaveURL(/\/s\/git-and-tooling-/);
  });

  test('"Random scenario" lands on a scenario page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /Random scenario/ }).click();
    await expect(page).toHaveURL(/\/s\/.+/);
    await expect(page.getByRole('tablist')).toBeVisible();
  });

  test('top navigation reaches Progress, Mock interview and back', async ({ page }) => {
    await page.goto('/');
    const nav = page.locator('header nav');
    await nav.getByRole('link', { name: 'Progress' }).click();
    await expect(page.getByRole('heading', { name: 'Your progress' })).toBeVisible();
    await nav.getByRole('link', { name: 'Mock interview' }).click();
    await expect(page.getByRole('heading', { name: 'Mock interview' })).toBeVisible();
    await nav.getByRole('link', { name: 'Dashboard' }).click();
    await expect(page.getByRole('heading', { name: 'Frontend Interview Practice', level: 1 })).toBeVisible();
  });

  test('dark mode toggles, persists across reload, and the brand link goes home', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');
    const before = await html.evaluate((h) => h.classList.contains('dark'));
    await page.getByRole('button', { name: 'Toggle dark mode' }).click();
    await expect.poll(() => html.evaluate((h) => h.classList.contains('dark'))).toBe(!before);
    await page.reload();
    await expect.poll(() => html.evaluate((h) => h.classList.contains('dark'))).toBe(!before);
    expect(await page.evaluate(() => localStorage.getItem('fpd:theme'))).toBe(before ? 'light' : 'dark');
    await page.getByRole('link', { name: /Frontend Practice/ }).click();
    await expect(page).toHaveURL('/');
  });

  test('unknown scenario shows the not-found page', async ({ page }) => {
    const res = await page.goto('/s/does-not-exist');
    expect(res?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Scenario not found' })).toBeVisible();
    await page.getByRole('link', { name: 'Back to the dashboard' }).click();
    await expect(page).toHaveURL('/');
  });

  test('unknown route shows the not-found page', async ({ page }) => {
    const res = await page.goto('/nope/nothing');
    expect(res?.status()).toBe(404);
  });
});

test.describe('sidebar: search and filters', () => {
  const links = (page: import('@playwright/test').Page) => page.getByRole('navigation', { name: 'Categories' }).getByRole('link');

  test('categories expand and collapse', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Categories' });
    const first = nav.getByRole('button').first();
    await expect(first).toHaveAttribute('aria-expanded', 'false');
    await first.click();
    await expect(first).toHaveAttribute('aria-expanded', 'true');
    await expect(links(page).first()).toBeVisible();
    await first.click();
    await expect(first).toHaveAttribute('aria-expanded', 'false');
  });

  test('search narrows the list, shows a message for no match, and clear resets', async ({ page }) => {
    await page.goto('/');
    const q = page.getByLabel('Search scenarios');
    await q.fill('debounce');
    const expected = metas.filter((m) => `${m.title} ${m.category} ${m.type} ${m.id}`.toLowerCase().includes('debounce')).length;
    expect(expected).toBeGreaterThan(0);
    await expect(page.getByText(/\d+ match\)/)).toBeVisible();
    await expect(links(page).first()).toContainText(/debounce/i);
    await q.fill('zzzz-no-such-thing');
    await expect(page.getByText('No scenarios match these filters.')).toBeVisible();
    await page.getByRole('button', { name: 'clear' }).click();
    await expect(q).toHaveValue('');
    await expect(page.getByText('No scenarios match these filters.')).toHaveCount(0);
  });

  test('difficulty / type / tag / status filters combine', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /Filters/ }).click();
    await page.getByLabel('Difficulty').selectOption('hard');
    await page.getByLabel('Type').selectOption('project');
    await expect(page.getByText(/\(\d+ match\)/)).toBeVisible();
    const expected = metas.filter((m) => m.difficulty === 'hard' && m.type === 'project').length;
    await expect(links(page)).toHaveCount(expected);
    await page.getByLabel('Type').selectOption('');
    await page.getByLabel('Difficulty').selectOption('');
    await page.getByLabel('Tag').selectOption('debounce');
    await expect(links(page).first()).toBeVisible();
    await page.getByLabel('Tag').selectOption('');
    await page.getByLabel('Status').selectOption('done');
    await expect(page.getByText('No scenarios match these filters.')).toBeVisible();
  });

  test('status filter follows what you mark', async ({ page }) => {
    await openScenario(page, ID.outputQuestion);
    await page.getByRole('button', { name: 'Done', exact: true }).click();
    await page.getByRole('button', { name: /Filters/ }).click();
    await page.getByLabel('Status').selectOption('done');
    await expect(links(page)).toHaveCount(1);
    await page.getByLabel('Status').selectOption('none');
    await expect(page.getByText(`(${metas.length - 1} match)`)).toBeVisible();
  });
});

test.describe('scenario page', () => {
  test('renders question, metadata and tabs for a runnable scenario', async ({ page }) => {
    const m = metas.find((x) => x.id === ID.outputQuestion)!;
    await openScenario(page, m.id);
    await expect(page.getByRole('heading', { name: m.title, level: 1 }).first()).toBeVisible();
    for (const name of ['Question', 'Try it', /^Hints \(\d+\)/, 'Answer', 'Follow-ups', 'My notes']) await expect(tab(page, name)).toBeVisible();
    await expect(tab(page, 'Question')).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1); // the title is not repeated inside the question
    await tab(page, 'Answer').click();
    await page.getByRole('button', { name: /Reveal answer/ }).click();
    await page.getByRole('button', { name: 'Yes, reveal' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await tab(page, 'Question').click();
    await expect(page).toHaveTitle(new RegExp(m.title.replace(/[()]/g, '.')));
  });

  test('readonly scenario has no Try it tab but renders a Mermaid diagram in the answer', async ({ page }) => {
    await openScenario(page, ID.diagram);
    await expect(tab(page, 'Try it')).toHaveCount(0);
    await page.getByLabel('Practice mode').uncheck();
    await tab(page, 'Answer').click();
    await expect(page.locator('.mermaid-box svg').first()).toBeVisible({ timeout: 20_000 });
  });

  test('timer ticks and total time shows up on the Progress page', async ({ page }) => {
    await openScenario(page, ID.outputQuestion);
    await expect(page.getByText(/⏱ 00:0[2-9]/)).toBeVisible({ timeout: 8_000 });
    await page.getByRole('link', { name: 'Progress', exact: true }).first().click();
    await expect(page.getByText('Time practised').locator('xpath=following-sibling::div')).not.toHaveText('00:00');
  });

  test('status and rating toggle on / off, update the sidebar dot, and are stored', async ({ page }) => {
    await openScenario(page, ID.outputQuestion);
    const done = page.getByRole('button', { name: 'Done', exact: true });
    await done.click();
    await page.getByRole('button', { name: /^hard$/i }).click();
    let s = await readStore(page);
    expect(s.status[ID.outputQuestion]).toBe('done');
    expect(s.rating[ID.outputQuestion]).toBe('hard');
    expect(s.days).toHaveLength(1);
    await page.getByRole('button', { name: 'Struggled', exact: true }).click(); // switches status
    s = await readStore(page);
    expect(s.status[ID.outputQuestion]).toBe('struggled');
    await page.getByRole('button', { name: 'Struggled', exact: true }).click(); // toggles off
    await page.getByRole('button', { name: /^hard$/i }).click();
    s = await readStore(page);
    expect(s.status[ID.outputQuestion]).toBeUndefined();
    expect(s.rating[ID.outputQuestion]).toBeUndefined();
  });

  test('hints are revealed one at a time', async ({ page }) => {
    await openScenario(page, ID.outputQuestion);
    const total = metas.find((x) => x.id === ID.outputQuestion)!.hints!.length;
    await tab(page, /^Hints/).click();
    await expect(page.getByText(/^Hint \d/)).toHaveCount(0);
    await page.getByRole('button', { name: 'Show first hint' }).click();
    await expect(page.getByText(/^Hint \d/)).toHaveCount(1);
    for (let i = 1; i < total; i++) await page.getByRole('button', { name: /Show next hint/ }).click();
    await expect(page.getByText(/^Hint \d/)).toHaveCount(total);
    await expect(page.getByText('That was the last hint.')).toBeVisible();
  });

  test('answer is gated in practice mode: Not yet keeps it hidden, Yes reveals code + explanation', async ({ page }) => {
    await openScenario(page, ID.nodeBlank);
    await tab(page, 'Answer').click();
    await expect(page.getByRole('heading', { name: /Answer hidden/ })).toBeVisible();
    await expect(page.getByText('Correct code')).toHaveCount(0);
    await page.getByRole('button', { name: /Reveal answer/ }).click();
    await expect(page.getByText('Have you tried it yourself first?')).toBeVisible();
    await page.getByRole('button', { name: 'Not yet' }).click();
    await expect(page.getByRole('heading', { name: /Answer hidden/ })).toBeVisible();
    await page.getByRole('button', { name: /Reveal answer/ }).click();
    await page.getByRole('button', { name: 'Yes, reveal' }).click();
    await expect(page.getByRole('heading', { name: 'Correct code' })).toBeVisible();
    await expect(page.getByRole('region', { name: 'Explanation' })).toBeVisible();
    await expect(page.getByRole('region', { name: 'Correct code' }).locator('pre')).toContainText('function');
    await page.getByRole('button', { name: 'Copy this file' }).click();
    await expect(page.getByRole('button', { name: /Copied|Copy this file/ })).toBeVisible();
  });

  const revealAnswer = async (page: import('@playwright/test').Page) => {
    await tab(page, 'Answer').click();
    await page.getByRole('button', { name: /Reveal answer/ }).click();
    await page.getByRole('button', { name: 'Yes, reveal' }).click();
    await expect(page.getByRole('heading', { name: 'Correct code' })).toBeVisible();
  };

  test('Answer -> "Try this solution" loads the reference code into the editor and runs green (output question)', async ({ page }) => {
    await openScenario(page, ID.outputQuestion);
    await revealAnswer(page);
    await page.getByRole('button', { name: '▶ Try this solution' }).click(); // untouched editor: no confirm
    await expect(tab(page, 'Try it')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('.cm-content').first()).toContainText('STEP 1');
    await page.getByRole('button', { name: '▶ Run' }).click();
    await expect(page.getByText('matches expected')).toBeVisible();
  });

  test('"Try this solution" asks before replacing your own code, keeps it on Cancel, survives a reload, and Reset goes back to the starter', async ({ page }) => {
    await openScenario(page, ID.outputQuestion);
    await tab(page, 'Try it').click();
    await typeInEditor(page, 'console.log("my own attempt")');
    await page.waitForTimeout(800); // the app learns about an edit 600 ms after the last keystroke
    await revealAnswer(page);
    const trySolution = page.getByRole('button', { name: '▶ Try this solution' });

    page.once('dialog', (d) => { expect(d.message()).toContain('Your current code will be lost'); void d.dismiss(); });
    await trySolution.click();
    await expect(tab(page, 'Answer')).toHaveAttribute('aria-selected', 'true');
    await tab(page, 'Try it').click();
    await expect(page.locator('.cm-content').first()).toContainText('my own attempt');

    await tab(page, 'Answer').click();
    page.once('dialog', (d) => void d.accept());
    await trySolution.click();
    await expect(page.locator('.cm-content').first()).toContainText('STEP 1');
    await expect(page.locator('.cm-content').first()).not.toContainText('my own attempt');

    await readStore(page, 400);
    await page.reload();
    await tab(page, 'Try it').click();
    await expect(page.locator('.cm-content').first()).toContainText('STEP 1');

    page.once('dialog', (d) => void d.accept());
    await page.getByRole('button', { name: '↺ Reset' }).click();
    await expect(page.locator('.cm-content').first()).toContainText('TODO');
  });

  // every kind of runner gets the solution in its own editor
  for (const [label, id, run, ok] of [
    ['test (Vitest)', ID.test, '▶ Run tests', (p: import('@playwright/test').Page) => expect(p.getByText('✗')).toHaveCount(0)],
    ['node-ts', ID.nodeTs, 'Check types', (p: import('@playwright/test').Page) => expect(p.locator('main')).toContainText('No type errors found', { timeout: 45_000 })],
    ['api', ID.api, '▶ Run', (p: import('@playwright/test').Page) => expect(p.locator('main')).toContainText('← 201', { timeout: 30_000 })],
    ['node (blank playground scenario)', ID.nodeBlank, '▶ Run', (p: import('@playwright/test').Page) => expect(p.getByText('ok', { exact: true })).toBeVisible()],
  ] as const) {
    test(`"Try this solution" works for ${label}`, async ({ page }) => {
      await openScenario(page, id);
      await revealAnswer(page);
      await page.getByRole('button', { name: '▶ Try this solution' }).click();
      await expect(tab(page, 'Try it')).toHaveAttribute('aria-selected', 'true');
      await expect(page.locator('.cm-content').first()).toContainText(/STEP 1|WHAT/);
      await page.getByRole('button', { name: run }).click();
      await ok(page);
      if (label.startsWith('test')) await expect(page.getByText('✓').first()).toBeVisible({ timeout: 45_000 });
    });
  }

  test('"Try this solution" works for React and shows the solution in the Sandpack editor', async ({ page }) => {
    await openScenario(page, ID.react);
    await revealAnswer(page);
    await page.getByRole('button', { name: '▶ Try this solution' }).click();
    await expect(page.locator('.cm-content').first()).toContainText('STEP 1', { timeout: 30_000 });
    await expect(page.getByRole('button', { name: 'Blank playground' })).toBeVisible();
  });

  test('"Try this solution" is not offered for readonly or project scenarios', async ({ page }) => {
    await openScenario(page, ID.diagram);
    await page.getByLabel('Practice mode').uncheck();
    await tab(page, 'Answer').click();
    await expect(page.getByRole('heading', { name: 'Explanation', exact: false }).or(page.getByRole('region', { name: 'Explanation' }))).toBeVisible();
    await expect(page.getByRole('button', { name: /Try this solution/ })).toHaveCount(0);
    await openScenario(page, ID.project);
    await tab(page, 'Answer').click();
    await expect(page.getByRole('button', { name: /Try this solution/ })).toHaveCount(0);
  });

  test('turning practice mode off shows the answer without the gate, on again re-locks it', async ({ page }) => {
    await openScenario(page, ID.nodeBlank);
    await page.getByLabel('Practice mode').uncheck();
    await tab(page, 'Answer').click();
    await expect(page.getByRole('heading', { name: 'Correct code' })).toBeVisible();
    await page.getByLabel('Practice mode').check();
    await expect(page.getByRole('heading', { name: /Answer hidden/ })).toBeVisible();
  });

  test('the answer is never in the page payload before it is revealed', async ({ page }) => {
    const answerCalls: string[] = [];
    page.on('request', (r) => { if (r.url().includes('part=answer') || r.url().includes('part=solution')) answerCalls.push(r.url()); });
    await openScenario(page, ID.nodeBlank);
    await tab(page, 'Answer').click();
    await expect(page.getByRole('heading', { name: /Answer hidden/ })).toBeVisible();
    expect(answerCalls).toEqual([]);
    const html = await (await page.request.get(`/s/${ID.nodeBlank}`)).text();
    const solution = fs.readFileSync(`scenarios/js-implementations/01-debounce-leading-trailing-cancel/solution/index.js`, 'utf8').split('\n').find((l) => l.includes('STEP 1'))!;
    expect(html.includes(solution.trim())).toBe(false);
  });

  test('follow-ups list renders', async ({ page }) => {
    await openScenario(page, ID.outputQuestion);
    await tab(page, 'Follow-ups').click();
    const n = metas.find((x) => x.id === ID.outputQuestion)!.followUps!.length;
    await expect(page.getByRole('listitem').filter({ hasText: /\?/ })).toHaveCount(n);
  });

  test('notes autosave and survive a reload', async ({ page }) => {
    await openScenario(page, ID.outputQuestion);
    await tab(page, 'My notes').click();
    await page.getByPlaceholder(/Write what you learned/).fill('closures capture the variable, not the value');
    await readStore(page);
    await page.reload();
    await tab(page, 'My notes').click();
    await expect(page.getByPlaceholder(/Write what you learned/)).toHaveValue('closures capture the variable, not the value');
  });

  test('STAR scenario: Your answer tab keeps four fields', async ({ page }) => {
    await openScenario(page, ID.star);
    await tab(page, 'Your answer').click();
    for (const f of ['situation', 'task', 'action', 'result']) await page.getByPlaceholder(`Your ${f}…`).fill(`my ${f}`);
    await readStore(page);
    await page.reload();
    await tab(page, 'Your answer').click();
    for (const f of ['situation', 'task', 'action', 'result']) await expect(page.getByPlaceholder(`Your ${f}…`)).toHaveValue(`my ${f}`);
  });

  test('Prev / Next / Random buttons and [ ] shortcuts navigate', async ({ page }) => {
    await openScenario(page, ID.first);
    await expect(page.getByRole('button', { name: '← Prev' })).toBeDisabled();
    await page.getByRole('button', { name: 'Next →' }).click();
    await expect(page).not.toHaveURL(new RegExp(`${ID.first}$`));
    await expect(page.getByRole('tablist')).toBeVisible();
    await page.getByRole('button', { name: '← Prev' }).click();
    await expect(page).toHaveURL(new RegExp(`${ID.first}$`));
    await page.locator('h1').first().click();
    await page.keyboard.press(']');
    await expect(page).not.toHaveURL(new RegExp(`${ID.first}$`));
    await page.keyboard.press('[');
    await expect(page).toHaveURL(new RegExp(`${ID.first}$`));
    await page.getByRole('button', { name: /Random/ }).click();
    await expect(page.getByRole('tablist')).toBeVisible();
  });

  test('[ ] shortcuts are ignored while typing in notes', async ({ page }) => {
    await openScenario(page, ID.first);
    await tab(page, 'My notes').click();
    await page.getByPlaceholder(/Write what you learned/).click();
    await page.keyboard.type('a[b]c');
    await expect(page).toHaveURL(new RegExp(`${ID.first}$`));
  });

  test('Next follows the active filter', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Search scenarios').fill('debounce');
    await page.getByRole('navigation', { name: 'Categories' }).getByRole('link').first().click();
    await page.getByRole('button', { name: 'Next →' }).click();
    await expect(page.getByRole('heading', { level: 1 }).first()).toContainText(/debounce/i);
  });

  test('progress and edits are kept per scenario after a reload', async ({ page }) => {
    await openScenario(page, ID.outputQuestion);
    await page.getByRole('button', { name: 'Revise later' }).click();
    await readStore(page);
    await page.reload();
    await expect(page.getByRole('button', { name: 'Revise later' })).toHaveClass(/bg-\[var\(--accent\)\]/);
  });
});

test.describe('progress page', () => {
  test('empty state, then totals, revise / struggled lists and weak areas follow your marks', async ({ page }) => {
    await page.goto('/progress');
    await expect(page.getByText('Nothing marked for revision.')).toBeVisible();
    await expect(page.getByText('Nothing marked as struggled.')).toBeVisible();
    await expect(page.getByText('No mock interviews yet.')).toBeVisible();

    await openScenario(page, ID.outputQuestion);
    await page.getByRole('button', { name: 'Done', exact: true }).click();
    await openScenario(page, ID.nodeBlank);
    await page.getByRole('button', { name: 'Struggled', exact: true }).click();
    await page.getByRole('button', { name: /^hard$/i }).click();
    await openScenario(page, ID.staticCss);
    await page.getByRole('button', { name: 'Revise later' }).click();
    await readStore(page);

    await page.goto('/progress');
    await expect(page.getByText(`1 / ${metas.length}`)).toBeVisible();
    await expect(page.getByText('Day streak').locator('xpath=following-sibling::div')).toContainText('1');
    await expect(page.getByRole('heading', { name: /Revise later \(1\)/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Struggled \(1\)/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Weak areas' }).locator('..')).toContainText('JS implementations');
    await page.getByRole('link', { name: metas.find((m) => m.id === ID.staticCss)!.title }).click();
    await expect(page).toHaveURL(new RegExp(ID.staticCss));
  });

  test('export downloads JSON, import merges it back, a bad file shows an error', async ({ page }) => {
    await openScenario(page, ID.outputQuestion);
    await page.getByRole('button', { name: 'Done', exact: true }).click();
    await readStore(page);
    await page.goto('/progress');
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: /Export progress/ }).click()]);
    expect(download.suggestedFilename()).toMatch(/^practice-progress-\d{4}-\d{2}-\d{2}\.json$/);
    const exported = JSON.parse(fs.readFileSync((await download.path())!, 'utf8'));
    expect(exported.app).toBe('frontend-practice-dashboard');
    expect(exported.data.status[ID.outputQuestion]).toBe('done');

    // wipe, then import
    await page.evaluate(() => localStorage.clear());
    await page.context().clearCookies();
    const fresh = await page.context().newPage();
    await fresh.goto('/progress');
    await fresh.locator('input[type=file]').setInputFiles({ name: 'p.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(exported)) });
    await expect(fresh.getByText('Progress imported.')).toBeVisible();
    await expect(fresh.getByText(`1 / ${metas.length}`)).toBeVisible();

    await fresh.locator('input[type=file]').setInputFiles({ name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('not json') });
    await expect(fresh.getByText('Could not read that file (invalid JSON).')).toBeVisible();
    // structurally wrong but v:1 must be refused, not stored (a mock entry without items used to white-screen /progress)
    await fresh.locator('input[type=file]').setInputFiles({ name: 'wrong.json', mimeType: 'application/json', buffer: Buffer.from('{"v":1,"mock":[{"at":"x"}],"status":"abc"}') });
    await expect(fresh.getByText('This does not look like a progress export.')).toBeVisible();
    await fresh.reload();
    await expect(fresh.getByRole('heading', { name: 'Your progress' })).toBeVisible();
    await fresh.locator('input[type=file]').setInputFiles({ name: 'other.json', mimeType: 'application/json', buffer: Buffer.from('{"v":2}') });
    await expect(fresh.getByText('This does not look like a progress export.')).toBeVisible();
  });
});

test.describe('mock interview', () => {
  test('setup filters the pool, runs timed questions without answers, skips, finishes and records history', async ({ page }) => {
    await page.goto('/mock');
    await expect(page.getByRole('heading', { name: 'Mock interview' })).toBeVisible();
    const nonProject = metas.filter((m) => m.type !== 'project').length;
    await expect(page.getByText(`${nonProject} scenarios match.`)).toBeVisible();
    await page.getByLabel('Git & tooling').check();
    await page.getByLabel('Difficulty').selectOption('easy');
    const pool = metas.filter((m) => m.category === 'git-and-tooling' && m.difficulty === 'easy').length;
    await expect(page.getByText(`${pool} scenarios match.`)).toBeVisible();
    await page.getByLabel('Number of questions').fill('2');
    await page.getByRole('button', { name: /Start mock interview/ }).click();

    await expect(page.getByText(/Question 1 \/ 2/)).toBeVisible();
    await expect(page.getByRole('tablist')).toBeVisible();
    await expect(tab(page, 'Answer')).toHaveCount(0);
    await expect(tab(page, /^Hints/)).toHaveCount(0);
    await expect(page.getByText(/⏱ \d\d:\d\d/).first()).toBeVisible();

    await page.getByRole('button', { name: 'Skip' }).click();
    await expect(page.getByText(/Question 2 \/ 2/)).toBeVisible();
    await page.getByRole('button', { name: 'Finish' }).click();
    await expect(page.getByRole('heading', { name: 'Mock interview finished' })).toBeVisible();
    await expect(page.getByText('skipped')).toHaveCount(1);
    await expect(page.getByText(/2 questions in/)).toBeVisible();

    await page.getByRole('link', { name: 'Progress page' }).click();
    await expect(page.getByText(/2 questions · /)).toBeVisible();
  });

  test('End asks for confirmation and still saves the result', async ({ page }) => {
    await page.goto('/mock');
    await page.getByLabel('Number of questions').fill('3');
    await page.getByRole('button', { name: /Start mock interview/ }).click();
    await expect(page.getByText(/Question 1 \/ 3/)).toBeVisible();
    page.once('dialog', (d) => d.dismiss());
    await page.getByRole('button', { name: 'End' }).click();
    await expect(page.getByText(/Question 1 \/ 3/)).toBeVisible();
    page.once('dialog', (d) => d.accept());
    await page.getByRole('button', { name: 'End' }).click();
    await expect(page.getByRole('heading', { name: 'Mock interview finished' })).toBeVisible();
    await page.getByRole('button', { name: 'New mock interview' }).click();
    await expect(page.getByRole('button', { name: /Start mock interview/ })).toBeVisible();
  });

  test('Start is disabled when nothing matches', async ({ page }) => {
    await page.goto('/mock');
    await page.getByLabel('Git & tooling').check();
    await page.getByLabel('Difficulty').selectOption('hard');
    const pool = metas.filter((m) => m.category === 'git-and-tooling' && m.difficulty === 'hard').length;
    if (pool === 0) await expect(page.getByRole('button', { name: /Start mock interview/ })).toBeDisabled();
    else await expect(page.getByText(`${pool} scenarios match.`)).toBeVisible();
  });
});

test.describe('responsive layout', () => {
  test.use({ viewport: { width: 390, height: 800 } });
  test('phone: sidebar is a drawer that opens, navigates and closes', async ({ page }) => {
    await page.goto('/');
    const search = page.getByLabel('Search scenarios');
    await expect(search).not.toBeInViewport();
    await page.getByRole('button', { name: 'Toggle menu' }).click();
    await expect(search).toBeInViewport();
    await search.fill('debounce');
    await page.getByRole('navigation', { name: 'Categories' }).getByRole('link').first().click();
    await expect(page).toHaveURL(/\/s\//);
    await expect(search).not.toBeInViewport();
  });
});

test.describe('every scenario page', () => {
  test('all scenarios render on the server (HTTP 200 and the title in the HTML)', async ({ request }) => {
    test.setTimeout(180_000);
    const bad: string[] = [];
    const queue = [...metas];
    await Promise.all(Array.from({ length: 8 }, async () => {
      for (let m = queue.pop(); m; m = queue.pop()) {
        const res = await request.get(`/s/${m.id}`);
        const html = await res.text();
        if (res.status() !== 200 || !html.includes(m.title.split(/[<>&'"]/)[0].slice(0, 25))) bad.push(`${m.id} -> ${res.status()}`);
      }
    }));
    expect(bad).toEqual([]);
  });

  // one scenario per type and per category: open every tab and make sure nothing throws
  const seen = new Set<string>();
  const sample = metas.filter((m) => {
    const keys = [`t:${m.type}`, `c:${m.category}`];
    if (keys.every((k) => seen.has(k))) return false;
    keys.forEach((k) => seen.add(k));
    return true;
  });
  for (const m of sample) {
    test(`opens every tab: ${m.type} / ${m.category}`, async ({ page }) => {
      const errors = watchErrors(page);
      await openScenario(page, m.id);
      await page.getByLabel('Practice mode').uncheck();
      const names = await page.getByRole('tab').allInnerTexts();
      for (const n of names) {
        await page.getByRole('tab', { name: n, exact: true }).click();
        await expect(page.getByRole('tab', { name: n, exact: true })).toHaveAttribute('aria-selected', 'true');
        await page.waitForTimeout(150);
      }
      await expect(page.locator('body')).not.toContainText('Application error');
      expect(errors).toEqual([]);
    });
  }
});
