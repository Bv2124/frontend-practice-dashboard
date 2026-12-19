'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { actions } from '@/lib/store';
import type { ScenarioPayload, ScenarioSummary } from '@/lib/types';
import { useIndex } from './IndexContext';
import ScenarioView from './ScenarioView';
import { Button, Card, DifficultyBadge, fmtTime, selectCls } from './ui';

interface Result { id: string; title: string; seconds: number; allowedSeconds: number; skipped: boolean }

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function MockView() {
  const { index } = useIndex();
  const [selected, setSelected] = useState<string[]>([]);
  const [count, setCount] = useState(5);
  const [difficulty, setDifficulty] = useState('');
  const [phase, setPhase] = useState<'setup' | 'running' | 'summary'>('setup');
  const [queue, setQueue] = useState<ScenarioSummary[]>([]);
  const [pos, setPos] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  const [payload, setPayload] = useState<ScenarioPayload | null>(null);
  const [error, setError] = useState('');
  const [elapsed, setElapsed] = useState(0);
  const lastAt = useRef(Date.now());

  // projects need a full install, so they are not part of a timed mock
  const pool = index.scenarios.filter((s) => s.type !== 'project' && (selected.length === 0 || selected.includes(s.category)) && (!difficulty || s.difficulty === difficulty));

  const current = queue[pos];

  // load the current question (without any answer)
  useEffect(() => {
    if (phase !== 'running' || !current) return;
    let cancelled = false;
    setPayload(null);
    setElapsed(0);
    lastAt.current = Date.now();
    fetch(`/api/scenario/${encodeURIComponent(current.id)}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('Could not load the question'))))
      .then((p: ScenarioPayload) => !cancelled && setPayload(p))
      .catch((e: Error) => !cancelled && setError(e.message));
    return () => {
      cancelled = true;
    };
  }, [phase, current]);

  // countdown tick
  useEffect(() => {
    if (phase !== 'running') return;
    const t = setInterval(() => setElapsed(Math.round((Date.now() - lastAt.current) / 1000)), 500);
    return () => clearInterval(t);
  }, [phase, pos]);

  const start = () => {
    const picked = shuffle(pool).slice(0, Math.max(1, Math.min(count, pool.length)));
    if (!picked.length) return;
    setQueue(picked);
    setPos(0);
    setResults([]);
    setError('');
    setPhase('running');
  };

  const finish = useCallback(
    (all: Result[]) => {
      actions.addMock({ at: new Date().toISOString(), categories: selected, difficulty: difficulty || 'any', items: all });
      setResults(all);
      setPhase('summary');
    },
    [selected, difficulty],
  );

  const advance = (skipped: boolean) => {
    if (!current) return;
    const seconds = Math.round((Date.now() - lastAt.current) / 1000);
    const all = [...results, { id: current.id, title: current.title, seconds, allowedSeconds: current.timeMinutes * 60, skipped }];
    setResults(all);
    if (pos + 1 >= queue.length) finish(all);
    else setPos(pos + 1);
  };

  if (phase === 'setup') {
    return (
      <div className="mx-auto max-w-3xl space-y-5 p-4 sm:p-8">
        <h1 className="text-2xl font-bold">Mock interview</h1>
        <p className="text-sm text-[var(--muted)]">Random questions, one at a time, with a countdown. Answers and correct code stay hidden until the end.</p>
        <Card className="space-y-4 p-4">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-sm font-semibold">Categories {selected.length === 0 && <span className="font-normal text-[var(--muted)]">(none selected = all)</span>}</h2>
              <button className="text-xs underline" onClick={() => setSelected([])}>clear</button>
            </div>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {index.categories.map((c) => (
                <label key={c.slug} className="flex cursor-pointer items-center gap-2 text-sm">
                  <input type="checkbox" checked={selected.includes(c.slug)} onChange={(e) => setSelected((s) => (e.target.checked ? [...s, c.slug] : s.filter((x) => x !== c.slug)))} />
                  {c.title}
                </label>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <label className="text-sm">
              <span className="mb-1 block font-semibold">Number of questions</span>
              <input type="number" min={1} max={30} value={count} onChange={(e) => setCount(Number(e.target.value) || 1)} className={`${selectCls} !w-24 !text-sm`} />
            </label>
            <label className="text-sm">
              <span className="mb-1 block font-semibold">Difficulty</span>
              <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className={`${selectCls} !w-36 !text-sm`}>
                <option value="">Any</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </label>
          </div>
          <p className="text-sm text-[var(--muted)]">{pool.length} scenarios match. Each question is timed with its suggested time.</p>
          <Button variant="primary" onClick={start} disabled={pool.length === 0}>▶ Start mock interview</Button>
        </Card>
      </div>
    );
  }

  if (phase === 'summary') {
    const total = results.reduce((a, r) => a + r.seconds, 0);
    return (
      <div className="mx-auto max-w-3xl space-y-5 p-4 sm:p-8">
        <h1 className="text-2xl font-bold">Mock interview finished</h1>
        <p className="text-sm text-[var(--muted)]">{results.length} questions in {fmtTime(total)}. Open each one to read the answer and the correct code.</p>
        <Card className="divide-y divide-[var(--border)]">
          {results.map((r) => {
            const over = r.seconds > r.allowedSeconds;
            return (
              <div key={r.id} className="flex flex-wrap items-center gap-3 px-4 py-3 text-sm">
                <Link href={`/s/${r.id}`} className="min-w-0 flex-1 truncate font-medium text-[var(--accent)] underline">{r.title}</Link>
                {r.skipped && <span className="rounded bg-slate-500/15 px-2 py-0.5 text-xs">skipped</span>}
                <span className={`font-mono ${over ? 'text-rose-600 dark:text-rose-400' : ''}`}>{fmtTime(r.seconds)} / {fmtTime(r.allowedSeconds)}</span>
              </div>
            );
          })}
        </Card>
        <div className="flex gap-2">
          <Button variant="primary" onClick={() => setPhase('setup')}>New mock interview</Button>
          <Link href="/progress" className="rounded-md border border-[var(--border)] bg-[var(--panel)] px-3 py-1.5 text-sm hover:bg-[var(--panel-2)]">Progress page</Link>
        </div>
      </div>
    );
  }

  const allowed = (current?.timeMinutes ?? 0) * 60;
  const left = allowed - elapsed;
  return (
    <div>
      <div className="sticky top-0 z-10 flex flex-wrap items-center gap-3 border-b border-[var(--border)] bg-[var(--panel)] px-4 py-2">
        <span className="text-sm font-semibold">Question {pos + 1} / {queue.length}</span>
        {current && <DifficultyBadge value={current.difficulty} />}
        <span className={`rounded-md border px-2 py-0.5 font-mono text-sm ${left < 0 ? 'border-rose-500/50 text-rose-600 dark:text-rose-400' : left < 60 ? 'border-amber-500/50 text-amber-600' : 'border-[var(--border)]'}`}>
          ⏱ {left < 0 ? `-${fmtTime(-left)}` : fmtTime(left)}
        </span>
        <div className="ml-auto flex gap-2">
          <Button onClick={() => advance(true)}>Skip</Button>
          <Button variant="primary" onClick={() => advance(false)}>{pos + 1 >= queue.length ? 'Finish' : 'Next question →'}</Button>
          {pos + 1 < queue.length && <Button variant="danger" onClick={() => { if (window.confirm('End the interview now?')) finish([...results, ...(current ? [{ id: current.id, title: current.title, seconds: elapsed, allowedSeconds: allowed, skipped: false }] : [])]); }}>End</Button>}
        </div>
      </div>
      {error && <p className="p-4 text-sm text-rose-500">{error}</p>}
      {payload ? <ScenarioView key={payload.meta.id} payload={payload} mode="mock" /> : !error && <p className="p-8 text-sm text-[var(--muted)]">Loading question…</p>}
    </div>
  );
}
