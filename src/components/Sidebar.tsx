'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useStore } from '@/lib/store';
import { SCENARIO_TYPES } from '@/lib/types';
import { NO_FILTERS, useIndex } from './IndexContext';
import { DIFF_STYLE, ProgressBar, STATUS_DOT, selectCls } from './ui';

export default function Sidebar({ currentId, onNavigate }: { currentId?: string; onNavigate?: () => void }) {
  const { index, filters, setFilters, filtered, filtersActive } = useIndex();
  const store = useStore();
  const [showFilters, setShowFilters] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const currentCategory = index.scenarios.find((s) => s.id === currentId)?.category;
  useEffect(() => {
    if (currentCategory) setOpen((o) => (o[currentCategory] ? o : { ...o, [currentCategory]: true }));
  }, [currentCategory]);

  const allTags = useMemo(() => [...new Set(index.scenarios.flatMap((s) => s.tags))].sort((a, b) => a.localeCompare(b)), [index]);

  const byCategory = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    for (const s of filtered) map.set(s.category, [...(map.get(s.category) ?? []), s]);
    return map;
  }, [filtered]);

  const set = (patch: Partial<typeof filters>) => setFilters({ ...filters, ...patch });

  return (
    <div className="flex h-full flex-col gap-3 p-3">
      <input
        value={filters.q}
        onChange={(e) => set({ q: e.target.value })}
        placeholder="Search title, tag, category…"
        aria-label="Search scenarios"
        className="w-full rounded-md border border-[var(--border)] bg-[var(--panel)] px-3 py-1.5 text-sm outline-none focus:border-[var(--accent)]"
      />
      <div>
        <button className="text-xs font-medium text-[var(--accent)]" onClick={() => setShowFilters((v) => !v)}>
          {showFilters ? '▾' : '▸'} Filters{filtersActive ? ` (${filtered.length} match)` : ''}
        </button>
        {filtersActive && (
          <button className="ml-3 text-xs text-[var(--muted)] underline" onClick={() => setFilters(NO_FILTERS)}>
            clear
          </button>
        )}
        {showFilters && (
          <div className="mt-2 grid grid-cols-2 gap-2">
            <select className={selectCls} value={filters.difficulty} onChange={(e) => set({ difficulty: e.target.value })} aria-label="Difficulty">
              <option value="">Any difficulty</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
            <select className={selectCls} value={filters.type} onChange={(e) => set({ type: e.target.value })} aria-label="Type">
              <option value="">Any type</option>
              {SCENARIO_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <select className={selectCls} value={filters.status} onChange={(e) => set({ status: e.target.value })} aria-label="Status">
              <option value="">Any status</option>
              <option value="none">Not started</option>
              <option value="done">Done</option>
              <option value="revise">Revise later</option>
              <option value="struggled">Struggled</option>
            </select>
            <select className={selectCls} value={filters.tag} onChange={(e) => set({ tag: e.target.value })} aria-label="Tag">
              <option value="">Any tag</option>
              {allTags.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      <nav className="-mx-1 flex-1 space-y-1 overflow-y-auto px-1" aria-label="Categories">
        {index.categories.map((cat) => {
          const all = index.scenarios.filter((s) => s.category === cat.slug);
          const items = byCategory.get(cat.slug) ?? [];
          if (filtersActive && items.length === 0) return null;
          const done = all.filter((s) => store.status[s.id] === 'done').length;
          const isOpen = filtersActive ? true : !!open[cat.slug];
          return (
            <div key={cat.slug} className="rounded-lg">
              <button
                onClick={() => setOpen((o) => ({ ...o, [cat.slug]: !o[cat.slug] }))}
                className="w-full rounded-lg px-2 py-1.5 text-left hover:bg-[var(--panel-2)]"
                aria-expanded={isOpen}
              >
                <div className="flex items-center justify-between gap-2 text-sm font-medium">
                  <span className="truncate">{isOpen ? '▾' : '▸'} {cat.title}</span>
                  <span className="shrink-0 text-xs text-[var(--muted)]">
                    {filtersActive ? `${items.length}/${all.length}` : `${done}/${all.length}`}
                  </span>
                </div>
                <ProgressBar value={done} total={all.length} className="mt-1" />
              </button>
              {isOpen && (
                <ul className="mt-0.5 mb-1 ml-2 border-l border-[var(--border)] pl-1">
                  {items.map((s) => {
                    const st = store.status[s.id];
                    return (
                      <li key={s.id}>
                        <Link
                          href={`/s/${s.id}`}
                          onClick={onNavigate}
                          className={`flex items-center gap-2 rounded-md px-2 py-1 text-[13px] hover:bg-[var(--panel-2)] ${
                            s.id === currentId ? 'bg-[var(--panel-2)] font-semibold text-[var(--accent)]' : ''
                          }`}
                        >
                          <span className={`h-2 w-2 shrink-0 rounded-full ${st ? STATUS_DOT[st] : 'border border-[var(--border)]'}`} title={st ?? 'not started'} />
                          <span className="truncate">{s.title}</span>
                          <span className={`ml-auto shrink-0 rounded px-1 text-[10px] ${DIFF_STYLE[s.difficulty]}`}>{s.difficulty[0].toUpperCase()}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
        {filtersActive && filtered.length === 0 && <p className="px-2 py-4 text-sm text-[var(--muted)]">No scenarios match these filters.</p>}
        {index.scenarios.length === 0 && <p className="px-2 py-4 text-sm text-[var(--muted)]">No scenarios found in the scenarios/ folder yet.</p>}
      </nav>
    </div>
  );
}
