'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { actions, computeStreak, useStore } from '@/lib/store';
import { useIndex } from './IndexContext';
import { Button, Card, DifficultyBadge, ProgressBar, STATUS_DOT, fmtTime } from './ui';

export default function ProgressView() {
  const { index } = useIndex();
  const store = useStore();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');

  const titleOf = new Map(index.scenarios.map((s) => [s.id, s]));
  const total = index.scenarios.length;
  const done = index.scenarios.filter((s) => store.status[s.id] === 'done').length;
  const streak = computeStreak(store.days);
  const revise = index.scenarios.filter((s) => store.status[s.id] === 'revise');
  const struggled = index.scenarios.filter((s) => store.status[s.id] === 'struggled');

  // weak areas: categories and tags where you struggled, wanted to revise, or rated "hard for me"
  const weight = (id: string) => (store.status[id] === 'struggled' ? 2 : 0) + (store.status[id] === 'revise' ? 1 : 0) + (store.rating[id] === 'hard' ? 1 : 0);
  const weakCats = index.categories
    .map((c) => {
      const items = index.scenarios.filter((s) => s.category === c.slug);
      const score = items.reduce((n, s) => n + weight(s.id), 0);
      return { c, score, count: items.length };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score / b.count - a.score / a.count)
    .slice(0, 5);
  const tagScore = new Map<string, number>();
  for (const s of index.scenarios) {
    const w = weight(s.id);
    if (w) for (const t of s.tags) tagScore.set(t, (tagScore.get(t) ?? 0) + w);
  }
  const weakTags = [...tagScore.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12);

  const doExport = () => {
    const blob = new Blob([actions.exportJson()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `practice-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const doImport = async (file?: File) => {
    if (!file) return;
    setMsg(actions.importJson(await file.text()).message);
    if (fileRef.current) fileRef.current.value = '';
  };

  const List = ({ items, empty }: { items: typeof revise; empty: string }) =>
    items.length === 0 ? (
      <p className="text-sm text-[var(--muted)]">{empty}</p>
    ) : (
      <ul className="space-y-1">
        {items.map((s) => (
          <li key={s.id}>
            <Link href={`/s/${s.id}`} className="flex items-center gap-2 rounded-md px-2 py-1 text-sm hover:bg-[var(--panel-2)]">
              <span className={`h-2 w-2 rounded-full ${STATUS_DOT[store.status[s.id] ?? 'revise']}`} />
              <span className="truncate">{s.title}</span>
              <DifficultyBadge value={s.difficulty} />
            </Link>
          </li>
        ))}
      </ul>
    );

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Your progress</h1>
        <div className="flex flex-wrap items-center gap-2">
          <Button onClick={doExport}>⬇ Export progress &amp; notes</Button>
          <Button onClick={() => fileRef.current?.click()}>⬆ Import</Button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => doImport(e.target.files?.[0])} />
        </div>
      </div>
      {msg && <p className="rounded-md border border-[var(--border)] bg-[var(--panel)] px-3 py-2 text-sm">{msg}</p>}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          ['Completed', `${done} / ${total}`],
          ['Day streak', `${streak} 🔥`],
          ['Revise later', String(revise.length)],
          ['Time practised', fmtTime(Object.values(store.timeSpent).reduce((a, b) => a + b, 0))],
        ].map(([l, v]) => (
          <Card key={l} className="p-4">
            <div className="text-xs uppercase tracking-wide text-[var(--muted)]">{l}</div>
            <div className="mt-1 text-2xl font-bold">{v}</div>
          </Card>
        ))}
      </div>

      <Card className="p-4">
        <h2 className="mb-3 font-semibold">By category</h2>
        <div className="space-y-3">
          {index.categories.map((c) => {
            const items = index.scenarios.filter((s) => s.category === c.slug);
            const d = items.filter((s) => store.status[s.id] === 'done').length;
            return (
              <div key={c.slug}>
                <div className="flex justify-between text-sm">
                  <span>{c.title}</span>
                  <span className="text-[var(--muted)]">{d} / {items.length}</span>
                </div>
                <ProgressBar value={d} total={items.length} className="mt-1" />
              </div>
            );
          })}
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-4">
          <h2 className="mb-2 font-semibold">↻ Revise later ({revise.length})</h2>
          <List items={revise} empty="Nothing marked for revision." />
        </Card>
        <Card className="p-4">
          <h2 className="mb-2 font-semibold">Struggled ({struggled.length})</h2>
          <List items={struggled} empty="Nothing marked as struggled." />
        </Card>
      </div>

      <Card className="p-4">
        <h2 className="mb-2 font-semibold">Weak areas</h2>
        {weakCats.length === 0 ? (
          <p className="text-sm text-[var(--muted)]">Mark scenarios as Struggled / Revise later or rate them “hard for me” and your weak areas show up here.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            <ul className="space-y-1 text-sm">
              {weakCats.map(({ c, score }) => (
                <li key={c.slug} className="flex justify-between"><span>{c.title}</span><span className="text-[var(--muted)]">score {score}</span></li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-1.5">
              {weakTags.map(([t, n]) => (
                <span key={t} className="rounded-full bg-rose-500/10 px-2 py-0.5 text-xs text-rose-700 dark:text-rose-300">#{t} · {n}</span>
              ))}
            </div>
          </div>
        )}
      </Card>

      <Card className="p-4">
        <h2 className="mb-2 font-semibold">Mock interview history</h2>
        {store.mock.length === 0 ? (
          <p className="text-sm text-[var(--muted)]">No mock interviews yet. <Link href="/mock" className="text-[var(--accent)] underline">Start one</Link>.</p>
        ) : (
          <ul className="space-y-2 text-sm">
            {store.mock.slice(0, 8).map((m) => (
              <li key={m.at}>
                <b>{new Date(m.at).toLocaleString()}</b> · {m.items.length} questions · {fmtTime(m.items.reduce((a, i) => a + i.seconds, 0))} total
                <div className="text-xs text-[var(--muted)]">{m.items.map((i) => titleOf.get(i.id)?.title ?? i.title).join(' · ')}</div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
