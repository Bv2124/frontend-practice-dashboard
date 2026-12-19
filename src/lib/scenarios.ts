import fs from 'node:fs';
import path from 'node:path';
import type { CategoryInfo, FileMap, ScenarioIndex, ScenarioMeta, ScenarioPayload, ScenarioSummary } from './types';

/** Root of the project. Next.js and tsx both start with cwd = project root. */
export const ROOT = process.cwd();
export const SCENARIOS_DIR = path.join(ROOT, 'scenarios');
export const PROJECTS_DIR = path.join(ROOT, 'projects');

const MAX_FILE_BYTES = 512 * 1024;
const IGNORED = new Set(['node_modules', '.next', '.git', '.DS_Store', 'package-lock.json']);

export interface ScenarioRecord {
  meta: ScenarioMeta;
  dir: string; // absolute
  folder: string; // <category>/<NN-slug>
}

function titleize(slug: string): string {
  return slug.split('-').map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w)).join(' ');
}

function readJson<T>(file: string): T | null {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8')) as T;
  } catch {
    return null;
  }
}

/** Reads a folder recursively into { "relative/posix/path": "content" }. */
export function readFilesDir(dir: string): FileMap {
  const out: FileMap = {};
  if (!fs.existsSync(dir)) return out;
  const walk = (current: string, prefix: string) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      if (IGNORED.has(entry.name)) continue;
      const abs = path.join(current, entry.name);
      const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
      if (entry.isDirectory()) walk(abs, rel);
      else if (fs.statSync(abs).size <= MAX_FILE_BYTES) out[rel] = fs.readFileSync(abs, 'utf8').replace(/\r\n/g, '\n');
    }
  };
  walk(dir, '');
  return out;
}

let cache: { at: number; records: ScenarioRecord[]; categories: CategoryInfo[] } | null = null;

/** Scans scenarios/ (cached for 2 seconds so adding a folder shows up almost instantly). */
export function loadAll(force = false): { records: ScenarioRecord[]; categories: CategoryInfo[] } {
  if (!force && cache && Date.now() - cache.at < 2000) return cache;

  const catFile = readJson<Record<string, { title: string; description?: string; order?: number }>>(
    path.join(SCENARIOS_DIR, '_categories.json'),
  ) ?? {};

  const records: ScenarioRecord[] = [];
  if (fs.existsSync(SCENARIOS_DIR)) {
    for (const cat of fs.readdirSync(SCENARIOS_DIR, { withFileTypes: true })) {
      if (!cat.isDirectory() || cat.name.startsWith('_') || cat.name.startsWith('.')) continue;
      const catDir = path.join(/* turbopackIgnore: true */ SCENARIOS_DIR, cat.name);
      for (const sc of fs.readdirSync(catDir, { withFileTypes: true })) {
        if (!sc.isDirectory()) continue;
        const dir = path.join(/* turbopackIgnore: true */ catDir, sc.name);
        const meta = readJson<ScenarioMeta>(path.join(dir, 'meta.json'));
        if (!meta || !meta.id) continue;
        records.push({ meta, dir, folder: `${cat.name}/${sc.name}` });
      }
    }
  }
  const slugs = [...new Set(records.map((r) => r.meta.category))];
  const categories: CategoryInfo[] = slugs
    .map((slug, i) => ({
      slug,
      title: catFile[slug]?.title ?? titleize(slug.replace(/^\d+-/, '')),
      description: catFile[slug]?.description,
      order: catFile[slug]?.order ?? 1000 + i,
    }))
    .sort((a, b) => a.order - b.order);
  const order = new Map(categories.map((c, i) => [c.slug, i]));
  records.sort((a, b) => (order.get(a.meta.category)! - order.get(b.meta.category)!) || a.folder.localeCompare(b.folder));
  cache = { at: Date.now(), records, categories };
  return cache;
}

export function getIndex(): ScenarioIndex {
  const { records, categories } = loadAll();
  const scenarios: ScenarioSummary[] = records.map(({ meta }) => ({
    id: meta.id,
    category: meta.category,
    title: meta.title,
    difficulty: meta.difficulty,
    timeMinutes: meta.timeMinutes,
    tags: meta.tags ?? [],
    type: meta.type,
  }));
  return { categories, scenarios };
}

export function findRecord(id: string): ScenarioRecord | undefined {
  return loadAll().records.find((r) => r.meta.id === id);
}

function readText(file: string): string {
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n') : '';
}

export function getPayload(id: string): ScenarioPayload | null {
  const rec = findRecord(id);
  if (!rec) return null;
  return {
    meta: rec.meta,
    question: readText(path.join(rec.dir, 'question.md')),
    starter: readFilesDir(path.join(rec.dir, 'starter')),
    hasAnswer: fs.existsSync(path.join(rec.dir, 'answer.md')),
    hasSolution: fs.existsSync(path.join(rec.dir, 'solution')),
  };
}

export function getAnswer(id: string): string | null {
  const rec = findRecord(id);
  return rec ? readText(path.join(rec.dir, 'answer.md')) : null;
}

export function getSolution(id: string): FileMap | null {
  const rec = findRecord(id);
  return rec ? readFilesDir(path.join(rec.dir, 'solution')) : null;
}

/** Folder of a `project` scenario, only ever inside projects/. */
export function getProjectDir(meta: ScenarioMeta): string | null {
  const name = meta.projectDir ?? meta.id;
  const abs = path.resolve(PROJECTS_DIR, name);
  if (!abs.startsWith(PROJECTS_DIR + path.sep)) return null;
  return fs.existsSync(path.join(abs, 'package.json')) ? abs : null;
}
