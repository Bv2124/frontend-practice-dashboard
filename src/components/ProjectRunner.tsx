'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ProjectStatus } from '@/lib/types';
import { Badge, Button } from './ui';

const ACTIVE = ['installing', 'starting', 'running'];
const COLORS: Record<string, string> = {
  idle: 'bg-slate-500/15 text-slate-600 dark:text-slate-300',
  installing: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
  starting: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
  running: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  stopped: 'bg-slate-500/15 text-slate-600 dark:text-slate-300',
  error: 'bg-rose-500/15 text-rose-700 dark:text-rose-300',
};

/** Install & Run / Stop / Open + live log panel for a mini-project in projects/<id>/. */
export default function ProjectRunner({ scenarioId, projectPath }: { scenarioId: string; projectPath: string }) {
  const [status, setStatus] = useState<ProjectStatus['status']>('idle');
  const [port, setPort] = useState<number | undefined>();
  const [message, setMessage] = useState<string | undefined>();
  const [logs, setLogs] = useState('');
  const offset = useRef(0);
  const logRef = useRef<HTMLPreElement>(null);

  const poll = useCallback(async () => {
    try {
      const res = await fetch(`/api/project?id=${encodeURIComponent(scenarioId)}&since=${offset.current}`, { cache: 'no-store' });
      const s = (await res.json()) as ProjectStatus;
      if (s.nextOffset < offset.current) setLogs(s.logs);
      else if (s.logs) setLogs((l) => (l + s.logs).slice(-120_000));
      offset.current = s.nextOffset;
      setStatus(s.status);
      setPort(s.port);
      setMessage(s.message);
    } catch {
      /* dashboard restarting: try again on the next tick */
    }
  }, [scenarioId]);

  // pick up a project that is already running from an earlier visit
  useEffect(() => {
    void poll();
  }, [poll]);

  useEffect(() => {
    if (!ACTIVE.includes(status)) return;
    const t = setInterval(poll, 1000);
    return () => clearInterval(t);
  }, [status, poll]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [logs]);

  const act = async (action: 'start' | 'stop') => {
    if (action === 'start') {
      offset.current = 0;
      setLogs('');
      setStatus('installing');
    }
    const res = await fetch('/api/project', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: scenarioId, action }) });
    const s = (await res.json()) as ProjectStatus & { error?: string };
    if (s.error) {
      setStatus('error');
      setMessage(s.error);
      return;
    }
    await poll();
  };

  const active = ACTIVE.includes(status);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary" onClick={() => act('start')} disabled={active}>▶ Install &amp; Run</Button>
        <Button variant="danger" onClick={() => act('stop')} disabled={!active}>■ Stop</Button>
        {status === 'running' && port ? (
          <a href={`http://localhost:${port}`} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-md bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-500">
            Open http://localhost:{port} ↗
          </a>
        ) : (
          <span className="rounded-md border border-dashed border-[var(--border)] px-3 py-1.5 text-sm text-[var(--muted)]">Open (available when running)</span>
        )}
        <Badge className={COLORS[status]}>{status}</Badge>
        {message && <span className="text-xs text-[var(--muted)]">{message}</span>}
      </div>
      <p className="text-xs text-[var(--muted)]">
        Reference code: <code>{projectPath}</code>. The first install can take a minute or two. Data is saved in a local JSON file inside that folder (no database).
        Projects are stopped automatically when the dashboard exits.
      </p>
      <pre ref={logRef} className="h-[380px] overflow-auto rounded-lg border border-[var(--border)] bg-[var(--code-bg)] p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap break-words">
        {logs || 'Logs appear here after you press Install & Run.'}
      </pre>
    </div>
  );
}
