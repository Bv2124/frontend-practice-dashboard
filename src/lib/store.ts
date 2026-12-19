'use client';
/**
 * All progress lives in the browser's localStorage under one key. No server, no database.
 * `useStore()` re-renders components whenever something changes (useSyncExternalStore).
 */
import { useSyncExternalStore } from 'react';
import type { FileMap } from './types';

export type Status = 'done' | 'revise' | 'struggled';
export type Rating = 'easy' | 'medium' | 'hard';
export type StarField = 'situation' | 'task' | 'action' | 'result';

export interface MockResult {
  at: string; // ISO date
  categories: string[];
  difficulty: string;
  items: { id: string; title: string; seconds: number; allowedSeconds: number; skipped: boolean }[];
}

export interface Store {
  v: 1;
  status: Record<string, Status>;
  rating: Record<string, Rating>;
  notes: Record<string, string>;
  star: Record<string, Partial<Record<StarField, string>>>;
  timeSpent: Record<string, number>; // seconds, all visits together
  days: string[]; // YYYY-MM-DD with any practice activity
  code: Record<string, FileMap>; // your edits per scenario
  mock: MockResult[];
  settings: { practiceMode: boolean };
}

const KEY = 'fpd:v1';
export const EMPTY: Store = {
  v: 1,
  status: {},
  rating: {},
  notes: {},
  star: {},
  timeSpent: {},
  days: [],
  code: {},
  mock: [],
  settings: { practiceMode: true },
};

let state: Store = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();
let saveTimer: ReturnType<typeof setTimeout> | undefined;

function load(): void {
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...EMPTY, ...(JSON.parse(raw) as Partial<Store>), v: 1 };
  } catch {
    state = EMPTY;
  }
}

function commit(next: Store): void {
  state = next;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage full or blocked: keep working in memory */
    }
  }, 250);
  listeners.forEach((l) => l());
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeunload', () => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  });
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): Store {
  if (!loaded && typeof window !== 'undefined') load();
  return state;
}

export function useStore(): Store {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}

/** Non-hook read for event handlers. */
export const readStore = (): Store => getSnapshot();

export const todayKey = (d = new Date()): string => d.toLocaleDateString('en-CA');

function withDay(s: Store): Store {
  const t = todayKey();
  return s.days.includes(t) ? s : { ...s, days: [...s.days, t].slice(-400) };
}

// ----- actions ---------------------------------------------------------------------------------

export const actions = {
  setStatus(id: string, status: Status | null) {
    const next = { ...getSnapshot(), status: { ...getSnapshot().status } };
    if (status) next.status[id] = status;
    else delete next.status[id];
    commit(withDay(next));
  },
  setRating(id: string, rating: Rating | null) {
    const next = { ...getSnapshot(), rating: { ...getSnapshot().rating } };
    if (rating) next.rating[id] = rating;
    else delete next.rating[id];
    commit(next);
  },
  setNotes(id: string, text: string) {
    commit({ ...getSnapshot(), notes: { ...getSnapshot().notes, [id]: text } });
  },
  setStar(id: string, field: StarField, text: string) {
    const s = getSnapshot();
    commit({ ...s, star: { ...s.star, [id]: { ...s.star[id], [field]: text } } });
  },
  addTime(id: string, seconds: number) {
    const s = getSnapshot();
    commit(withDay({ ...s, timeSpent: { ...s.timeSpent, [id]: (s.timeSpent[id] ?? 0) + seconds } }));
  },
  setCode(id: string, files: FileMap | null) {
    const s = getSnapshot();
    const code = { ...s.code };
    if (files) code[id] = files;
    else delete code[id];
    commit({ ...s, code });
  },
  addMock(result: MockResult) {
    const s = getSnapshot();
    commit(withDay({ ...s, mock: [result, ...s.mock].slice(0, 50) }));
  },
  setPracticeMode(on: boolean) {
    const s = getSnapshot();
    commit({ ...s, settings: { ...s.settings, practiceMode: on } });
  },
  exportJson(): string {
    return JSON.stringify({ app: 'frontend-practice-dashboard', exportedAt: new Date().toISOString(), data: getSnapshot() }, null, 2);
  },
  /** Merge = keep what is already here and add / overwrite with the imported values. */
  importJson(text: string): { ok: boolean; message: string } {
    try {
      const parsed = JSON.parse(text);
      const data = (parsed?.data ?? parsed) as Partial<Store>;
      const plain = (x: unknown) => x === undefined || (!!x && typeof x === 'object' && !Array.isArray(x));
      const shapeOk =
        !!data && typeof data === 'object' && data.v === 1 &&
        [data.status, data.rating, data.notes, data.star, data.timeSpent, data.code].every(plain) &&
        (data.days === undefined || Array.isArray(data.days)) &&
        (data.mock === undefined || (Array.isArray(data.mock) && data.mock.every((m) => m && typeof m.at === 'string' && Array.isArray(m.items))));
      if (!shapeOk) return { ok: false, message: 'This does not look like a progress export.' };
      const s = getSnapshot();
      commit({
        ...s,
        status: { ...s.status, ...data.status },
        rating: { ...s.rating, ...data.rating },
        notes: { ...s.notes, ...data.notes },
        star: { ...s.star, ...data.star },
        timeSpent: { ...s.timeSpent, ...data.timeSpent },
        days: [...new Set([...s.days, ...(data.days ?? [])])].sort(),
        code: { ...s.code, ...data.code },
        mock: [...(data.mock ?? []), ...s.mock].slice(0, 50),
      });
      return { ok: true, message: 'Progress imported.' };
    } catch {
      return { ok: false, message: 'Could not read that file (invalid JSON).' };
    }
  },
};

/** Consecutive days with activity, ending today (or yesterday, so the streak is not lost before you practise). */
export function computeStreak(days: string[]): number {
  const set = new Set(days);
  const cursor = new Date();
  if (!set.has(todayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (set.has(todayKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
