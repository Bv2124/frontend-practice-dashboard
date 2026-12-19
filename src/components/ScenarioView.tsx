'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { actions, readStore, useStore, type Rating, type Status } from '@/lib/store';
import type { FileMap, ScenarioPayload } from '@/lib/types';
import { copyText } from './clipboard';
import { useIndex } from './IndexContext';
import LocalOnly from './LocalOnly';
import Markdown from './Markdown';
import { sameFiles } from './runnerShared';
import { blankFiles, hasBlankPlayground, startsBlank } from '@/lib/playground';
import StarNotepad from './StarNotepad';
import { Badge, Button, DifficultyBadge, STATUS_LABEL, fmtTime } from './ui';

// Sandpack and CodeMirror only run in the browser.
const SandpackRunner = dynamic(() => import('./SandpackRunner'), { ssr: false, loading: () => <Loading /> });
const NodeRunner = dynamic(() => import('./NodeRunner'), { ssr: false, loading: () => <Loading /> });
const ProjectRunner = dynamic(() => import('./ProjectRunner'), { ssr: false, loading: () => <Loading /> });

const Loading = () => <p className="py-10 text-center text-sm text-[var(--muted)]">Loading editor…</p>;

type TabId = 'question' | 'try' | 'hints' | 'answer' | 'followups' | 'notes';

function useRemote<T>(url: string, enabled: boolean) {
  const [state, setState] = useState<{ data?: T; error?: string; loading: boolean }>({ loading: false });
  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    setState({ loading: true });
    fetch(url, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`Request failed (${r.status})`))))
      .then((data: T) => !cancelled && setState({ data, loading: false }))
      .catch((e: Error) => !cancelled && setState({ error: e.message, loading: false }));
    return () => {
      cancelled = true;
    };
  }, [url, enabled]);
  return state;
}

function useElapsed(id: string, enabled: boolean): number {
  const [elapsed, setElapsed] = useState(0);
  const pending = useRef(0);
  useEffect(() => {
    if (!enabled) return;
    const t = setInterval(() => {
      if (document.hidden) return;
      setElapsed((e) => e + 1);
      pending.current += 1;
      if (pending.current >= 15) {
        actions.addTime(id, pending.current);
        pending.current = 0;
      }
    }, 1000);
    return () => {
      clearInterval(t);
      if (pending.current) {
        actions.addTime(id, pending.current);
        pending.current = 0;
      }
    };
  }, [id, enabled]);
  return elapsed;
}

const EXT_LANG: Record<string, string> = {
  js: 'javascript', jsx: 'javascript', mjs: 'javascript', cjs: 'javascript', ts: 'typescript', tsx: 'typescript', mts: 'typescript',
  css: 'css', html: 'html', json: 'json', md: 'markdown',
};

/** The page header already shows the title, so the leading "# title" line of question.md / answer.md is dropped (one <h1> per page). */
const stripTitle = (md: string) => md.replace(/^# .*\n+/, '');

function codeBlock(name: string, code: string): string {
  const ext = name.split('.').pop() ?? '';
  const longest = Math.max(2, ...(code.match(/`+/g) ?? []).map((m) => m.length));
  const fence = '`'.repeat(longest + 1);
  return `${fence}${EXT_LANG[ext] ?? ''}\n${code}\n${fence}`;
}

function Gate({ revealed, onReveal, what, children }: { revealed: boolean; onReveal: () => void; what: string; children: ReactNode }) {
  const [confirming, setConfirming] = useState(false);
  if (revealed) return <>{children}</>;
  return (
    <div className="mx-auto max-w-lg rounded-xl border border-dashed border-[var(--border)] bg-[var(--panel)] p-8 text-center">
      <p className="text-3xl">🔒</p>
      <h3 className="mt-2 text-lg font-semibold">{what} hidden (practice mode)</h3>
      <p className="mt-1 text-sm text-[var(--muted)]">Struggle a little first. That is where the learning happens. Use the Hints tab if you are stuck.</p>
      {!confirming ? (
        <Button className="mt-4" variant="primary" onClick={() => setConfirming(true)}>Reveal {what.toLowerCase()}</Button>
      ) : (
        <div className="mt-4 space-y-2">
          <p className="text-sm font-medium">Have you tried it yourself first?</p>
          <div className="flex justify-center gap-2">
            <Button variant="danger" onClick={() => { setConfirming(false); onReveal(); }}>Yes, reveal</Button>
            <Button onClick={() => setConfirming(false)}>Not yet</Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ScenarioView({ payload, mode = 'practice' }: { payload: ScenarioPayload; mode?: 'practice' | 'mock' }) {
  const { meta, question, starter, hasAnswer, hasSolution } = payload;
  const mock = mode === 'mock';
  const router = useRouter();
  const store = useStore();
  const { neighbors, randomId, index } = useIndex();

  const runnable = meta.type !== 'readonly';
  const isStar = meta.type === 'readonly' && (meta.star ?? meta.category.includes('behavioural'));
  const hints = meta.hints ?? [];
  const practice = store.settings.practiceMode;

  const [tab, setTab] = useState<TabId>('question');
  const [hintsShown, setHintsShown] = useState(0);
  // The Answer tab holds the explanation AND the correct code; one reveal covers both. The Try it tab never contains the answer.
  const [answerRevealed, setAnswerRevealed] = useState(false);
  const [solFile, setSolFile] = useState<string>('');
  const showAnswer = !practice || answerRevealed;

  const elapsed = useElapsed(meta.id, !mock);
  const allowed = meta.timeMinutes * 60;

  // ----- editor state kept here so Reset / Blank / Guided starter work from any tab -------------------
  // Try it opens as a blank playground for react / node style questions, and as the authored starter when the exercise
  // hands you files (HTML to style, code under test, route handlers).
  const blank = useMemo(() => blankFiles(meta), [meta]);
  const defaultKind: 'blank' | 'starter' = blank && startsBlank(meta) ? 'blank' : 'starter';
  const initialFiles: FileMap = defaultKind === 'blank' && blank ? blank : starter;
  const filesRef = useRef<FileMap>(initialFiles);
  const [version, setVersion] = useState(0);
  useEffect(() => {
    // readStore(): the `store` captured by this render is still the empty server snapshot right after hydration.
    filesRef.current = (!mock && readStore().code[meta.id]) || initialFiles;
    setVersion((v) => v + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meta.id]);
  const getFiles = useCallback(() => filesRef.current, []);
  const onFilesChange = useCallback(
    (files: FileMap) => {
      if (sameFiles(files, filesRef.current)) return;
      filesRef.current = files;
      if (!mock) actions.setCode(meta.id, sameFiles(files, initialFiles) ? null : files);
    },
    [meta.id, initialFiles, mock],
  );
  const onReset = useCallback(() => {
    if (!sameFiles(filesRef.current, initialFiles) && !window.confirm(defaultKind === 'blank' ? 'Reset the editor to the blank playground? Your changes will be lost.' : 'Reset the editor to the starter code? Your changes will be lost.')) return;
    filesRef.current = initialFiles;
    actions.setCode(meta.id, null);
    setVersion((v) => v + 1);
  }, [meta.id, initialFiles, defaultKind]);
  const onUsePreset = useCallback(
    (kind: 'blank' | 'starter') => {
      const next = kind === 'blank' ? blank : starter;
      if (!next) return;
      if (!sameFiles(filesRef.current, next) && !(blank && sameFiles(filesRef.current, blank)) && !sameFiles(filesRef.current, starter) && !window.confirm(`Replace the editor with the ${kind === 'blank' ? 'blank playground' : 'guided starter'}? Your changes will be lost.`)) return;
      filesRef.current = next;
      actions.setCode(meta.id, sameFiles(next, initialFiles) ? null : next);
      setVersion((v) => v + 1);
    },
    [meta.id, blank, starter, initialFiles],
  );

  const answerRes = useRemote<{ answer: string }>(`/api/scenario/${encodeURIComponent(meta.id)}?part=answer`, hasAnswer && showAnswer && !mock && tab === 'answer');
  const solutionRes = useRemote<{ solution: FileMap }>(`/api/scenario/${encodeURIComponent(meta.id)}?part=solution`, hasSolution && showAnswer && !mock && tab === 'answer');

  const status = store.status[meta.id];
  const rating = store.rating[meta.id];
  const toggleStatus = (s: Status) => actions.setStatus(meta.id, status === s ? null : s);
  const toggleRating = (r: Rating) => actions.setRating(meta.id, rating === r ? null : r);

  const tabs: { id: TabId; label: string }[] = [{ id: 'question', label: 'Question' }];
  if (runnable || isStar) tabs.push({ id: 'try', label: runnable ? 'Try it' : 'Your answer' });
  if (!mock && hints.length) tabs.push({ id: 'hints', label: `Hints (${hints.length})` });
  if (!mock && (hasAnswer || hasSolution)) tabs.push({ id: 'answer', label: 'Answer' });
  if (!mock && meta.followUps?.length) tabs.push({ id: 'followups', label: 'Follow-ups' });
  tabs.push({ id: 'notes', label: 'My notes' });

  const nb = neighbors(meta.id);
  const category = index.categories.find((c) => c.slug === meta.category);
  const runnerProps = {
    scenarioId: meta.id,
    getFiles,
    version,
    entry: meta.entry,
    onFilesChange,
    onReset,
    onUsePreset: blank && hasBlankPlayground(meta) ? onUsePreset : undefined,
    defaultKind,
  };

  const solFiles = solutionRes.data?.solution ?? {};
  const solNames = Object.keys(solFiles);
  const [solCopied, setSolCopied] = useState(false);
  const activeSol = solFiles[solFile] !== undefined ? solFile : (meta.entry && solFiles[meta.entry] !== undefined ? meta.entry : solNames[0]);

  // "Try this solution": put the reference files into the Try it editor and open it, so nothing has to be copied by hand.
  const canTrySolution = runnable && meta.type !== 'project';
  const onTrySolution = () => {
    const cur = filesRef.current;
    const untouched = sameFiles(cur, solFiles) || sameFiles(cur, initialFiles) || sameFiles(cur, starter) || (!!blank && sameFiles(cur, blank));
    if (!untouched && !window.confirm('Replace the code in the Try it editor with this solution? Your current code will be lost.')) return;
    filesRef.current = solFiles;
    actions.setCode(meta.id, sameFiles(solFiles, initialFiles) ? null : solFiles);
    setVersion((v) => v + 1);
    setTab('try');
  };

  const copySolution = async () => {
    setSolCopied(await copyText(solFiles[activeSol] ?? ''));
    setTimeout(() => setSolCopied(false), 1500);
  };

  return (
    <div className="mx-auto max-w-[1500px] p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="mb-1 flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
            <span>{category?.title ?? meta.category}</span>
            <span>·</span>
            <DifficultyBadge value={meta.difficulty} />
            <Badge className="bg-[var(--panel-2)] text-[var(--muted)]">{meta.type}</Badge>
            {meta.tags.map((t) => (
              <Badge key={t} className="bg-[var(--panel-2)] text-[var(--muted)]">#{t}</Badge>
            ))}
          </div>
          <h1 className="text-xl font-bold sm:text-2xl">{meta.title}</h1>
        </div>
        {!mock && (
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-md border px-2 py-1 font-mono text-sm ${elapsed > allowed ? 'border-rose-500/50 text-rose-600 dark:text-rose-400' : 'border-[var(--border)]'}`}
              title={`Timer since you opened this scenario. Suggested time: ${meta.timeMinutes} min. Total across visits: ${fmtTime((store.timeSpent[meta.id] ?? 0) + (elapsed % 15))}`}
            >
              ⏱ {fmtTime(elapsed)} / {meta.timeMinutes}:00
            </span>
            <Button onClick={() => nb.prev && router.push(`/s/${nb.prev.id}`)} disabled={!nb.prev} title="Previous ( [ )">← Prev</Button>
            <Button onClick={() => nb.next && router.push(`/s/${nb.next.id}`)} disabled={!nb.next} title="Next ( ] )">Next →</Button>
            <Button onClick={() => { const id = randomId(meta.id); if (id) router.push(`/s/${id}`); }} title="Random scenario (not done yet)">🎲 Random</Button>
          </div>
        )}
      </div>

      {!mock && (
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-[var(--muted)]">Mark as</span>
            {(['done', 'revise', 'struggled'] as Status[]).map((s) => (
              <Button key={s} variant={status === s ? (s === 'done' ? 'success' : s === 'struggled' ? 'danger' : 'primary') : 'ghost'} onClick={() => toggleStatus(s)} className="!py-1 !text-xs">
                {STATUS_LABEL[s]}
              </Button>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-[var(--muted)]">For me it was</span>
            {(['easy', 'medium', 'hard'] as Rating[]).map((r) => (
              <Button key={r} variant={rating === r ? 'primary' : 'ghost'} onClick={() => toggleRating(r)} className="!py-1 !text-xs capitalize">
                {r}
              </Button>
            ))}
          </div>
        </div>
      )}

      <div role="tablist" className="mt-4 flex flex-wrap gap-1 border-b border-[var(--border)]">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`-mb-px rounded-t-md border border-b-0 px-3 py-1.5 text-sm ${
              tab === t.id ? 'border-[var(--border)] bg-[var(--panel)] font-semibold text-[var(--accent)]' : 'border-transparent text-[var(--muted)] hover:text-[var(--fg)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="pt-4">
        {tab === 'question' && (
          <div className="max-w-4xl">
            <Markdown>{stripTitle(question)}</Markdown>
            {runnable && (
              <p className="mt-4 text-sm text-[var(--muted)]">
                Open the <b>Try it</b> tab to build your solution and press Run.
                {blank && startsBlank(meta) && ' It starts as a blank playground; use Guided starter there if you want the provided files and TODO hints.'}
                {' '}Stuck? The <b>Answer</b> tab has the correct code, with a <b>Try this solution</b> button that loads it into the editor.
              </p>
            )}
            {isStar && <p className="mt-4 text-sm text-[var(--muted)]">Open <b>Your answer</b> to write your own STAR answer first.</p>}
          </div>
        )}

        {tab === 'try' && runnable && (meta.type === 'react' || meta.type === 'react-ts' || meta.type === 'static') && <SandpackRunner {...runnerProps} meta={meta} />}
        {tab === 'try' && runnable && ['node', 'node-ts', 'api', 'test'].includes(meta.type) && <LocalOnly><NodeRunner {...runnerProps} meta={meta} /></LocalOnly>}
        {tab === 'try' && meta.type === 'project' && <LocalOnly><ProjectRunner scenarioId={meta.id} projectPath={`projects/${meta.projectDir ?? meta.id}`} /></LocalOnly>}
        {tab === 'try' && isStar && <StarNotepad scenarioId={meta.id} />}

        {tab === 'hints' && (
          <div className="max-w-3xl space-y-3">
            {hints.slice(0, hintsShown).map((h, i) => (
              <div key={i} className="rounded-lg border border-[var(--border)] bg-[var(--panel)] p-3">
                <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-[var(--accent)]">Hint {i + 1}</div>
                <Markdown>{h}</Markdown>
              </div>
            ))}
            {hintsShown < hints.length ? (
              <Button variant="primary" onClick={() => setHintsShown((n) => n + 1)}>
                {hintsShown === 0 ? 'Show first hint' : `Show next hint (${hintsShown}/${hints.length})`}
              </Button>
            ) : (
              <p className="text-sm text-[var(--muted)]">That was the last hint.</p>
            )}
          </div>
        )}

        {tab === 'answer' && (
          <Gate revealed={showAnswer} onReveal={() => setAnswerRevealed(true)} what="Answer">
            <div className="space-y-8">
              {(hasSolution || meta.type === 'project') && (
                <section aria-label="Correct code" className="space-y-3">
                  <h2 className="text-lg font-bold">Correct code</h2>
                  {meta.type === 'project' && (
                    <p className="rounded-lg border border-[var(--border)] bg-[var(--panel)] p-3 text-sm">
                      The full reference solution is the project folder <code>projects/{meta.projectDir ?? meta.id}/</code>. Open it in your editor, or run it from the Try it tab.
                    </p>
                  )}
                  {solutionRes.loading && <p className="text-sm text-[var(--muted)]">Loading…</p>}
                  {solutionRes.error && <p className="text-sm text-rose-500">{solutionRes.error}</p>}
                  {solNames.length > 0 && (
                    <>
                      <div className="flex flex-wrap items-center gap-2">
                        {solNames.map((n) => (
                          <button key={n} onClick={() => setSolFile(n)} className={`rounded-md border px-2.5 py-1 font-mono text-xs ${n === activeSol ? 'border-[var(--accent)] bg-[var(--panel-2)] font-semibold' : 'border-[var(--border)]'}`}>
                            {n}
                          </button>
                        ))}
                        {canTrySolution && <Button className="ml-auto" variant="primary" onClick={onTrySolution} title="Load these files into the Try it editor and open it">▶ Try this solution</Button>}
                        <Button className={canTrySolution ? '' : 'ml-auto'} onClick={copySolution}>{solCopied ? '✓ Copied' : 'Copy this file'}</Button>
                      </div>
                      <div className="max-w-5xl">
                        <Markdown>{codeBlock(activeSol, solFiles[activeSol] ?? '')}</Markdown>
                      </div>
                    </>
                  )}
                </section>
              )}
              {hasAnswer && (
                <section aria-label="Explanation" className="max-w-4xl">
                  {answerRes.loading && <p className="text-sm text-[var(--muted)]">Loading…</p>}
                  {answerRes.error && <p className="text-sm text-rose-500">{answerRes.error}</p>}
                  {answerRes.data && <Markdown>{stripTitle(answerRes.data.answer)}</Markdown>}
                </section>
              )}
            </div>
          </Gate>
        )}

        {tab === 'followups' && (
          <ol className="max-w-3xl list-decimal space-y-2 pl-6 text-[0.95rem]">
            {(meta.followUps ?? []).map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ol>
        )}

        {tab === 'notes' && (
          <div className="max-w-3xl">
            <textarea
              value={store.notes[meta.id] ?? ''}
              onChange={(e) => actions.setNotes(meta.id, e.target.value)}
              rows={14}
              placeholder="Write what you learned, mistakes you made, things to remember… (autosaved in this browser)"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--panel)] p-3 text-sm outline-none focus:border-[var(--accent)]"
            />
            <p className="mt-1 text-xs text-[var(--muted)]">Saved automatically. Use Export on the Progress page to back it up.</p>
          </div>
        )}
      </div>

      {!mock && (
        <p className="mt-8 text-xs text-[var(--muted)]">
          Shortcuts: <kbd>Ctrl</kbd>+<kbd>Enter</kbd> run · <kbd>[</kbd> previous · <kbd>]</kbd> next ·{' '}
          <Link href="/progress" className="underline">Progress</Link>
        </p>
      )}
    </div>
  );
}
