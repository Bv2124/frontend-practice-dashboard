'use client';
import type { RunResult } from '@/lib/types';
import { Badge } from './ui';

export interface ShownResult extends RunResult {
  mode: 'run' | 'types';
}

const norm = (s: string) => s.replace(/\r\n/g, '\n').trim();

/** stdout / stderr / test list of one run. When `expected` is given it is shown next to the real output. */
export default function OutputPanel({ result, busy, expected }: { result: ShownResult | null; busy: boolean; expected?: string }) {
  if (busy && !result) return <Panel title="Output"><p className="text-sm text-[var(--muted)]">Running…</p></Panel>;
  if (!result) {
    return (
      <Panel title="Output">
        <p className="text-sm text-[var(--muted)]">Press <b>Run</b> (or Ctrl+Enter) to see the output here.</p>
      </Panel>
    );
  }
  const matches = expected !== undefined && result.ok && norm(result.stdout) === norm(expected);
  return (
    <div className={`grid gap-3 ${expected !== undefined ? 'lg:grid-cols-2' : ''}`}>
      <Panel
        title={result.mode === 'types' ? 'Type check' : 'Output'}
        right={
          <div className="flex items-center gap-2">
            {matches && <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">matches expected</Badge>}
            <Badge className={result.ok ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'}>
              {result.timedOut ? 'timed out' : result.ok ? 'ok' : `exit ${result.exitCode ?? '?'}`}
            </Badge>
            <span className="text-xs text-[var(--muted)]">{result.durationMs} ms</span>
          </div>
        }
      >
        {busy && <p className="mb-2 text-xs text-[var(--muted)]">Running…</p>}
        {result.tests && result.tests.length > 0 && (
          <ul className="mb-3 space-y-1.5">
            {result.tests.map((t, i) => (
              <li key={i} className="text-sm">
                <span className={t.status === 'passed' ? 'text-emerald-600 dark:text-emerald-400' : t.status === 'failed' ? 'text-rose-600 dark:text-rose-400' : 'text-[var(--muted)]'}>
                  {t.status === 'passed' ? '✓' : t.status === 'failed' ? '✗' : '○'}
                </span>{' '}
                {t.name}
                {t.status === 'failed' && t.message && <pre className="mt-1 max-h-48 overflow-auto rounded bg-rose-500/10 p-2 text-xs text-rose-700 dark:text-rose-300">{t.message}</pre>}
              </li>
            ))}
          </ul>
        )}
        {result.stdout && <pre className="max-h-96 overflow-auto whitespace-pre-wrap break-words text-sm leading-relaxed">{result.stdout}</pre>}
        {result.stderr && <pre className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap break-words rounded bg-rose-500/10 p-2 text-sm text-rose-700 dark:text-rose-300">{result.stderr}</pre>}
        {!result.stdout && !result.stderr && !(result.tests && result.tests.length) && <p className="text-sm text-[var(--muted)]">(no output)</p>}
      </Panel>
      {expected !== undefined && (
        <Panel title="Expected output">
          <pre className="max-h-96 overflow-auto whitespace-pre-wrap break-words text-sm leading-relaxed">{expected}</pre>
        </Panel>
      )}
    </div>
  );
}

function Panel({ title, right, children }: { title: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-[var(--border)] bg-[var(--panel)]">
      <header className="flex items-center justify-between border-b border-[var(--border)] px-3 py-1.5">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">{title}</h3>
        {right}
      </header>
      <div className="p-3 font-mono">{children}</div>
    </section>
  );
}
