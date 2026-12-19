import fs from 'node:fs';
import path from 'node:path';
import { expect, type Page } from '@playwright/test';

export const SCENARIOS_DIR = path.join(process.cwd(), 'scenarios');

export interface Meta { id: string; category: string; title: string; type: string; difficulty: string; hints?: string[]; followUps?: string[] }

/** Every scenario's meta.json, read straight from disk (the same source the app uses). */
export function allMeta(): Meta[] {
  const out: Meta[] = [];
  for (const c of fs.readdirSync(SCENARIOS_DIR, { withFileTypes: true })) {
    if (!c.isDirectory() || c.name.startsWith('_')) continue;
    for (const s of fs.readdirSync(path.join(SCENARIOS_DIR, c.name))) {
      const f = path.join(SCENARIOS_DIR, c.name, s, 'meta.json');
      if (fs.existsSync(f)) out.push(JSON.parse(fs.readFileSync(f, 'utf8')));
    }
  }
  return out;
}

// Stable scenario ids, one per kind of scenario.
export const ID = {
  first: 'react-syntax-01-jsx-basics-expressions-classname-fragments',
  react: 'react-machine-coding-01-counter-with-step-and-reset',
  outputQuestion: 'js-output-questions-01-var-in-loop-with-settimeout',
  nodeBlank: 'js-implementations-01-debounce-leading-trailing-cancel',
  nodeTs: 'typescript-02-generic-function',
  api: 'nextjs-01-route-handler-crud',
  test: 'testing-01-test-a-counter-with-rtl',
  staticCss: 'css-html-01-center-a-div-5-ways',
  star: 'behavioural-and-projects-01-tell-me-about-yourself',
  diagram: 'frontend-system-design-01-design-autocomplete',
  project: 'projects-end-to-end-01-fullstack-todo',
};

export async function openScenario(page: Page, id: string) {
  await page.goto(`/s/${id}`);
  await expect(page.getByRole('tablist')).toBeVisible();
}

export const tab = (page: Page, name: string | RegExp) => page.getByRole('tab', { name });

// the store writes to localStorage 250 ms after a change; editor edits are debounced another 600 ms before that
export async function readStore(page: Page, waitMs = 450) {
  await page.waitForTimeout(waitMs);
  return page.evaluate(() => JSON.parse(localStorage.getItem('fpd:v1') ?? 'null'));
}

/** Replaces the content of the (first) CodeMirror editor on the page. */
export async function typeInEditor(page: Page, code: string) {
  const editor = page.locator('.cm-content').first();
  await editor.click();
  await page.keyboard.press('Control+A');
  await page.keyboard.press('Delete');
  await page.keyboard.insertText(code);
}

/** Collects uncaught exceptions and console errors (network noise from the Sandpack CDN is ignored). */
export function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    const t = m.text();
    if (/Failed to load resource|ERR_|sandpack|codesandbox|net::/i.test(t)) return;
    errors.push(`console.error: ${t}`);
  });
  return errors;
}
