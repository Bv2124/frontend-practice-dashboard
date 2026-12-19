'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import type { ScenarioIndex } from '@/lib/types';
import { actions, useStore } from '@/lib/store';
import { toggleTheme } from '@/lib/theme';
import { IndexProvider, useIndex } from './IndexContext';
import Sidebar from './Sidebar';

const NAV = [
  { href: '/', label: 'Dashboard' },
  { href: '/progress', label: 'Progress' },
  { href: '/mock', label: 'Mock interview' },
];

function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const store = useStore();
  const { neighbors } = useIndex();
  const [drawer, setDrawer] = useState(false);
  const currentId = pathname.startsWith('/s/') ? decodeURIComponent(pathname.slice(3)) : undefined;
  const inMock = pathname.startsWith('/mock');

  // close the mobile drawer after navigating
  useEffect(() => setDrawer(false), [pathname]);

  // keyboard shortcuts: [ previous, ] next (ignored while typing)
  useEffect(() => {
    if (!currentId) return;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable || el.closest('.cm-editor'))) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const n = neighbors(currentId);
      if (e.key === '[' && n.prev) router.push(`/s/${n.prev.id}`);
      if (e.key === ']' && n.next) router.push(`/s/${n.next.id}`);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentId, neighbors, router]);

  return (
    <div className="flex h-screen flex-col">
      <header className="flex h-12 shrink-0 items-center gap-3 border-b border-[var(--border)] bg-[var(--panel)] px-3">
        <button className="rounded-md border border-[var(--border)] px-2 py-1 text-sm lg:hidden" onClick={() => setDrawer((v) => !v)} aria-label="Toggle menu">
          ☰
        </button>
        <Link href="/" className="text-sm font-bold tracking-tight">
          <span className="text-[var(--accent)]">▶</span> Frontend Practice
        </Link>
        <nav className="ml-2 hidden items-center gap-1 sm:flex">
          {NAV.map((n) => {
            const active = n.href === '/' ? pathname === '/' : pathname.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} className={`rounded-md px-2.5 py-1 text-sm ${active ? 'bg-[var(--panel-2)] font-semibold' : 'text-[var(--muted)] hover:text-[var(--fg)]'}`}>
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <label className="flex cursor-pointer items-center gap-1.5 text-xs text-[var(--muted)]" title="Practice mode hides the Answer tab (explanation and correct code) until you reveal it">
            <input type="checkbox" checked={store.settings.practiceMode} onChange={(e) => actions.setPracticeMode(e.target.checked)} />
            Practice mode
          </label>
          <button onClick={toggleTheme} className="rounded-md border border-[var(--border)] px-2 py-1 text-sm hover:bg-[var(--panel-2)]" aria-label="Toggle dark mode" title="Toggle dark / light">
            <span className="dark:hidden">🌙</span>
            <span className="hidden dark:inline">☀️</span>
          </button>
        </div>
      </header>
      <div className="relative flex min-h-0 flex-1">
        {drawer && <div className="absolute inset-0 z-20 bg-black/40 lg:hidden" onClick={() => setDrawer(false)} />}
        <aside
          className={`absolute inset-y-0 left-0 z-30 w-80 max-w-[85vw] shrink-0 border-r border-[var(--border)] bg-[var(--panel)] transition-transform lg:static lg:translate-x-0 ${
            drawer ? 'translate-x-0' : '-translate-x-full'
          } ${inMock ? 'lg:hidden' : ''}`}
        >
          <div className="flex h-full flex-col">
            {/* the top bar links are hidden on small screens, so repeat them here */}
            <nav className="flex shrink-0 gap-1 border-b border-[var(--border)] p-2 sm:hidden">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="flex-1 rounded-md border border-[var(--border)] px-2 py-1 text-center text-xs font-medium hover:bg-[var(--panel-2)]">
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className="min-h-0 flex-1">
              <Sidebar currentId={currentId} onNavigate={() => setDrawer(false)} />
            </div>
          </div>
        </aside>
        <main className="min-w-0 flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}

export default function AppShell({ index, children }: { index: ScenarioIndex; children: ReactNode }) {
  return (
    <IndexProvider index={index}>
      <Shell>{children}</Shell>
    </IndexProvider>
  );
}
