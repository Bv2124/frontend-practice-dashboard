'use client';
import { useSyncExternalStore, type ReactNode } from 'react';

const LOCAL = ['localhost', '127.0.0.1', '[::1]'];
const subscribe = () => () => {};

/** The Node / API / test / project runners need this machine's Node. On a hosted copy (Vercel) show how to run locally instead. */
export default function LocalOnly({ children }: { children: ReactNode }) {
  // server snapshot = local, so the real runner is what hydrates on localhost
  const local = useSyncExternalStore(subscribe, () => LOCAL.includes(window.location.hostname), () => true);
  if (local) return <>{children}</>;
  return (
    <div role="note" className="max-w-2xl rounded-xl border border-dashed border-[var(--border)] bg-[var(--panel)] p-6 text-sm">
      <h3 className="text-base font-semibold">This type of scenario runs on your own machine</h3>
      <p className="mt-2 text-[var(--muted)]">
        This hosted copy cannot execute Node, API, test or project code. React and HTML/CSS scenarios still run in the browser.
        To run this one, clone the repo and start the dashboard locally:
      </p>
      <pre className="mt-3 rounded-md border border-[var(--border)] bg-[var(--code-bg)] p-3 font-mono text-xs">npm install{'\n'}npm run dev</pre>
      <p className="mt-3 text-[var(--muted)]">The question, hints and Answer tab work here as usual.</p>
    </div>
  );
}
