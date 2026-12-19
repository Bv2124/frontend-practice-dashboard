import { useEffect, useRef } from 'react';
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

/** Remembers the learner's edits 600 ms after the last keystroke, and immediately when the editor goes away (tab switch, navigation). */
export function useSaveEdits(files: Record<string, { code: string } | string>, keys: string[], onFilesChange: (files: FileMap) => void): void {
  const latest = useRef({ files, keys, onFilesChange });
  latest.current = { files, keys, onFilesChange };
  const lastSaved = useRef<string | undefined>(undefined);
  const snapshot = () => fromSandpack(latest.current.files, latest.current.keys);
  if (lastSaved.current === undefined) lastSaved.current = JSON.stringify(snapshot()); // what the editor opened with
  const save = () => {
    const now = snapshot();
    lastSaved.current = JSON.stringify(now);
    latest.current.onFilesChange(now);
  };
  useEffect(() => {
    const t = setTimeout(save, 600);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [files, keys, onFilesChange]);
  // Flush only a real, unsaved change: after Reset the editor is thrown away and must not write its old content back.
  useEffect(() => () => { if (JSON.stringify(snapshot()) !== lastSaved.current) save(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
}
