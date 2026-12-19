'use client';
import { SandpackCodeEditor, SandpackProvider, useSandpack } from '@codesandbox/sandpack-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useIsDark } from '@/lib/theme';
import type { RunResult, ScenarioMeta } from '@/lib/types';
import { copyText } from './clipboard';
import PresetButtons from './PresetButtons';
import OutputPanel, { type ShownResult } from './OutputPanel';
import { fromSandpack, orderFiles, toSandpack, type RunnerProps } from './runnerShared';
import { Button } from './ui';

/** Editor (Sandpack's CodeMirror, no preview) + Run button that calls POST /api/run. */
export default function NodeRunner(props: RunnerProps & { meta: ScenarioMeta }) {
  const { getFiles, version, entry } = props;
  const dark = useIsDark();
  const initial = useMemo(() => getFiles(), [getFiles, version]); // eslint-disable-line react-hooks/exhaustive-deps
  const order = orderFiles(initial, entry);
  const keys = useMemo(() => Object.keys(initial), [initial]);
  // Stable reference: Sandpack resets the editor whenever `files` changes by reference (see SandpackRunner).
  const sandpackFiles = useMemo(() => toSandpack(initial), [initial]);
  return (
    <SandpackProvider
      key={version}
      template="vanilla"
      theme={dark ? 'dark' : 'light'}
      files={sandpackFiles}
      options={{ activeFile: `/${order[0]}`, visibleFiles: order.map((f) => `/${f}`), autorun: false }}
    >
      <Inner {...props} keys={keys} />
    </SandpackProvider>
  );
}

function Inner({ meta, scenarioId, onFilesChange, onReset, onUsePreset, defaultKind, keys }: RunnerProps & { meta: ScenarioMeta; keys: string[] }) {
  const { sandpack } = useSandpack();
  const [busy, setBusy] = useState<'run' | 'types' | null>(null);
  const [result, setResult] = useState<ShownResult | null>(null);
  const [copied, setCopied] = useState(false);
  const filesRef = useRef(sandpack.files);
  filesRef.current = sandpack.files;

  useEffect(() => {
    const t = setTimeout(() => onFilesChange(fromSandpack(sandpack.files, keys)), 600);
    return () => clearTimeout(t);
  }, [sandpack.files, keys, onFilesChange]);

  const exec = useCallback(
    async (mode: 'run' | 'types') => {
      setBusy(mode);
      try {
        const res = await fetch('/api/run', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ id: scenarioId, files: fromSandpack(filesRef.current, keys), mode }),
        });
        const data = (await res.json()) as RunResult & { error?: string };
        setResult({ ...(res.ok ? data : { ok: false, stdout: '', stderr: data.error ?? 'Request failed', exitCode: null, timedOut: false, truncated: false, durationMs: 0 }), mode });
      } catch (e) {
        setResult({ ok: false, stdout: '', stderr: `Could not reach the local runner: ${(e as Error).message}`, exitCode: null, timedOut: false, truncated: false, durationMs: 0, mode });
      } finally {
        setBusy(null);
      }
    },
    [scenarioId, keys],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        void exec('run');
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [exec]);

  const copy = async () => {
    setCopied(await copyText(sandpack.files[sandpack.activeFile]?.code ?? ''));
    setTimeout(() => setCopied(false), 1500);
  };

  // For output questions the expected output would spoil the guess, so show it only after the first run.
  const expected = meta.expectedOutput !== undefined && result?.mode === 'run' ? meta.expectedOutput : undefined;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary" onClick={() => exec('run')} disabled={busy !== null} title="Ctrl+Enter">
          {busy === 'run' ? 'Running…' : meta.type === 'test' ? '▶ Run tests' : '▶ Run'}
        </Button>
        {meta.type === 'node-ts' && (
          <Button onClick={() => exec('types')} disabled={busy !== null}>
            {busy === 'types' ? 'Checking…' : 'Check types'}
          </Button>
        )}
        <Button onClick={onReset} title={defaultKind === 'blank' ? 'Back to the blank playground' : 'Back to the starter'}>↺ Reset</Button>
        {onUsePreset && <PresetButtons onUsePreset={onUsePreset} defaultKind={defaultKind} />}
        <Button onClick={copy}>{copied ? '✓ Copied' : 'Copy code'}</Button>
        {result && <Button onClick={() => setResult(null)}>Clear output</Button>}
        <span className="text-xs text-[var(--muted)]">Runs locally on your machine (5 second limit).</span>
      </div>
      {meta.type === 'api' && meta.requests && (
        <details className="rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-2 text-sm">
          <summary className="cursor-pointer font-medium">Requests sent to your handlers ({meta.requests.length})</summary>
          <ul className="mt-2 space-y-1 font-mono text-xs">
            {meta.requests.map((r, i) => (
              <li key={i}>
                <b>{r.method}</b> {r.path} {r.body !== undefined && <span className="text-[var(--muted)]">{JSON.stringify(r.body)}</span>}
              </li>
            ))}
          </ul>
        </details>
      )}
      <div className="overflow-hidden rounded-lg border border-[var(--border)]">
        <SandpackCodeEditor showTabs closableTabs={false} showLineNumbers showInlineErrors showRunButton={false} wrapContent style={{ height: 'min(60vh, 460px)' }} />
      </div>
      {meta.expectedOutput !== undefined && !expected && <p className="text-xs text-[var(--muted)]">Predict the output first. The expected output appears next to yours after you press Run.</p>}
      <OutputPanel result={result} busy={busy !== null} expected={expected} />
    </div>
  );
}
