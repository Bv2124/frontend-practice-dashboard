'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { computeStreak, useStore } from '@/lib/store';
import { useIndex } from './IndexContext';
import { Card, ProgressBar, fmtTime } from './ui';

export default function HomeView() {
  const { index, randomId } = useIndex();
  const store = useStore();
  const total = index.scenarios.length;
  const done = index.scenarios.filter((s) => store.status[s.id] === 'done').length;
  const revise = index.scenarios.filter((s) => store.status[s.id] === 'revise' || store.status[s.id] === 'struggled').length;
  const streak = computeStreak(store.days);
  const totalSeconds = Object.values(store.timeSpent).reduce((a, b) => a + b, 0);
  const nextUp = index.scenarios.find((s) => !store.status[s.id]);
  // picked after mount: Math.random() during render made the server and client HTML differ (hydration mismatch)
  const [rand, setRand] = useState<string>();
  useEffect(() => setRand(randomId()), []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-8">
      <h1 className="text-2xl font-bold sm:text-3xl">Frontend Interview Practice</h1>
      <p className="mt-1 max-w-2xl text-[var(--muted)]">
        {total} runnable scenarios. Pick one, try it in the editor, press Run, and only then reveal the answer. Everything runs and is saved on this machine.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          ['Scenarios', String(total)],
          ['Done', `${done} / ${total}`],
          ['Day streak', `${streak} 🔥`],
          ['Time practised', fmtTime(totalSeconds)],
        ].map(([label, value]) => (
          <Card key={label} className="p-4">
            <div className="text-xs uppercase tracking-wide text-[var(--muted)]">{label}</div>
            <div className="mt-1 text-2xl font-bold">{value}</div>
          </Card>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {nextUp && <Link href={`/s/${nextUp.id}`} className="rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-fg)] hover:opacity-90">▶ Continue: {nextUp.title}</Link>}
        {rand && <Link href={`/s/${rand}`} className="rounded-md border border-[var(--border)] bg-[var(--panel)] px-4 py-2 text-sm font-medium hover:bg-[var(--panel-2)]">🎲 Random scenario</Link>}
        <Link href="/mock" className="rounded-md border border-[var(--border)] bg-[var(--panel)] px-4 py-2 text-sm font-medium hover:bg-[var(--panel-2)]">⏱ Mock interview</Link>
        {revise > 0 && <Link href="/progress" className="rounded-md border border-[var(--border)] bg-[var(--panel)] px-4 py-2 text-sm font-medium hover:bg-[var(--panel-2)]">↻ {revise} to revisit (revise later + struggled)</Link>}
      </div>

      <h2 className="mt-8 mb-3 text-lg font-semibold">Categories</h2>
      {total === 0 && <p className="text-sm text-[var(--muted)]">No scenarios yet. Add folders under <code>scenarios/</code> (see README.md).</p>}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {index.categories.map((c) => {
          const items = index.scenarios.filter((s) => s.category === c.slug);
          const d = items.filter((s) => store.status[s.id] === 'done').length;
          const first = items.find((s) => store.status[s.id] !== 'done') ?? items[0];
          return (
            <Link key={c.slug} href={`/s/${first.id}`} className="block">
              <Card className="h-full p-4 transition hover:border-[var(--accent)]">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-semibold">{c.title}</h3>
                  <span className="text-xs text-[var(--muted)]">{d}/{items.length}</span>
                </div>
                {c.description && <p className="mt-1 line-clamp-2 text-xs text-[var(--muted)]">{c.description}</p>}
                <ProgressBar value={d} total={items.length} className="mt-3" />
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
