import type { FileMap } from '@/lib/types';

/** Sandpack wants "/App.js"; the rest of the app uses "App.js". */
export const toSandpack = (files: FileMap): Record<string, string> =>
  Object.fromEntries(Object.entries(files).map(([k, v]) => [`/${k}`, v]));

export function fromSandpack(files: Record<string, { code: string } | string>, keys: string[]): FileMap {
  const out: FileMap = {};
  for (const k of keys) {
    const f = files[`/${k}`];
    if (f !== undefined) out[k] = typeof f === 'string' ? f : f.code;
  }
  return out;
}

export const sameFiles = (a: FileMap, b: FileMap): boolean => {
  const ka = Object.keys(a);
  return ka.length === Object.keys(b).length && ka.every((k) => a[k] === b[k]);
};

/** Entry first, then the rest alphabetically. */
export function orderFiles(files: FileMap, entry?: string): string[] {
  const keys = Object.keys(files).sort((a, b) => a.localeCompare(b));
  return entry && keys.includes(entry) ? [entry, ...keys.filter((k) => k !== entry)] : keys;
}

export interface RunnerProps {
  scenarioId: string;
  getFiles: () => FileMap;
  version: number;
  entry?: string;
  onFilesChange: (files: FileMap) => void;
  /** Back to what this scenario opens with (a blank playground, or the authored starter for exercises that hand you files). */
  onReset: () => void;
  /** Switch the editor between the blank playground and the authored starter. Undefined when the type has no blank playground. */
  onUsePreset?: (kind: 'blank' | 'starter') => void;
  /** Which of the two the scenario opens with. */
  defaultKind: 'blank' | 'starter';
}
