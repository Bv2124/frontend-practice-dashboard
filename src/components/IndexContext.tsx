'use client';
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { useStore } from '@/lib/store';
import type { ScenarioIndex, ScenarioSummary } from '@/lib/types';

export interface Filters {
  q: string;
  difficulty: string;
  type: string;
  tag: string;
  status: string; // '' | none | done | revise | struggled
}
export const NO_FILTERS: Filters = { q: '', difficulty: '', type: '', tag: '', status: '' };

interface Ctx {
  index: ScenarioIndex;
  filters: Filters;
  setFilters: (f: Filters) => void;
  filtered: ScenarioSummary[];
  filtersActive: boolean;
  neighbors: (id: string) => { prev?: ScenarioSummary; next?: ScenarioSummary };
  randomId: (excludeId?: string) => string | undefined;
}

const IndexCtx = createContext<Ctx | null>(null);

export function useIndex(): Ctx {
  const ctx = useContext(IndexCtx);
  if (!ctx) throw new Error('useIndex must be used inside <IndexProvider>');
  return ctx;
}

export function IndexProvider({ index, children }: { index: ScenarioIndex; children: ReactNode }) {
  const store = useStore();
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);

  const filtered = useMemo(() => {
    const words = filters.q.toLowerCase().split(/\s+/).filter(Boolean);
    return index.scenarios.filter((s) => {
      if (filters.difficulty && s.difficulty !== filters.difficulty) return false;
      if (filters.type && s.type !== filters.type) return false;
      if (filters.tag && !s.tags.includes(filters.tag)) return false;
      if (filters.status) {
        const st = store.status[s.id];
        if (filters.status === 'none' ? !!st : st !== filters.status) return false;
      }
      if (words.length) {
        const hay = `${s.title} ${s.tags.join(' ')} ${s.category} ${s.type} ${s.id}`.toLowerCase();
        if (!words.every((w) => hay.includes(w))) return false;
      }
      return true;
    });
  }, [index, filters, store.status]);

  const filtersActive = filtered.length !== index.scenarios.length || Object.values(filters).some(Boolean);

  const neighbors = useCallback(
    (id: string) => {
      let list = filtered;
      let i = list.findIndex((s) => s.id === id);
      if (i < 0) {
        list = index.scenarios;
        i = list.findIndex((s) => s.id === id);
      }
      return { prev: i > 0 ? list[i - 1] : undefined, next: i >= 0 && i < list.length - 1 ? list[i + 1] : undefined };
    },
    [filtered, index],
  );

  const randomId = useCallback(
    (excludeId?: string) => {
      const pool = filtered.filter((s) => s.id !== excludeId);
      const open = pool.filter((s) => store.status[s.id] !== 'done');
      const pick = open.length ? open : pool;
      return pick.length ? pick[Math.floor(Math.random() * pick.length)].id : undefined;
    },
    [filtered, store.status],
  );

  const value = useMemo(
    () => ({ index, filters, setFilters, filtered, filtersActive, neighbors, randomId }),
    [index, filters, filtered, filtersActive, neighbors, randomId],
  );
  return <IndexCtx.Provider value={value}>{children}</IndexCtx.Provider>;
}
