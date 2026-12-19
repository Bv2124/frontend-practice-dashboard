'use client';
import { SandpackCodeEditor, SandpackConsole, SandpackPreview, SandpackProvider, useSandpack } from '@codesandbox/sandpack-react';
import { useEffect, useMemo, useState } from 'react';
import { useIsDark } from '@/lib/theme';
import type { ScenarioMeta } from '@/lib/types';
import { copyText } from './clipboard';
import PresetButtons from './PresetButtons';
import { fromSandpack, orderFiles, toSandpack, type RunnerProps } from './runnerShared';
import { Button } from './ui';

const TEMPLATE = { react: 'react', 'react-ts': 'react-ts', static: 'static' } as const;
const HEIGHT = 560;

export default function SandpackRunner(props: RunnerProps & { meta: ScenarioMeta }) {
  const { meta, getFiles, version, entry } = props;
  const dark = useIsDark();
  const initial = useMemo(() => getFiles(), [getFiles, version]); // eslint-disable-line react-hooks/exhaustive-deps
  const order = orderFiles(initial, entry);
  const keys = useMemo(() => Object.keys(initial), [initial]);
  const type = meta.type as keyof typeof TEMPLATE;
  // Sandpack resets the editor whenever the `files` / `customSetup` props change by REFERENCE, and this component re-renders every
  // second (the page timer). Fresh objects here would wipe whatever the learner just typed, so keep them stable.
  const sandpackFiles = useMemo(() => toSandpack(initial), [initial]);
  const customSetup = useMemo(() => (meta.dependencies ? { dependencies: meta.dependencies } : undefined), [meta.dependencies]);

  return (
    <SandpackProvider
      key={version}
      template={TEMPLATE[type]}
      theme={dark ? 'dark' : 'light'}
      files={sandpackFiles}
      customSetup={customSetup}
      options={{
        activeFile: `/${order[0]}`,
        visibleFiles: order.map((f) => `/${f}`),
        autorun: true,
        recompileMode: 'delayed',
        recompileDelay: 700,
      }}
    >
      <Inner {...props} keys={keys} />
    </SandpackProvider>
  );
}

function Inner({ onFilesChange, onReset, onUsePreset, defaultKind, keys }: RunnerProps & { keys: string[] }) {
  const { sandpack, dispatch } = useSandpack();
  const [copied, setCopied] = useState(false);

  // remember the user's edits (debounced)
  useEffect(() => {
    const t = setTimeout(() => onFilesChange(fromSandpack(sandpack.files, keys)), 600);
    return () => clearTimeout(t);
  }, [sandpack.files, keys, onFilesChange]);

  const run = () => dispatch({ type: 'refresh' });

  // Ctrl/Cmd + Enter = Run (capture phase so the editor does not swallow it)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        dispatch({ type: 'refresh' });
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [dispatch]);

  const copy = async () => {
    const ok = await copyText(sandpack.files[sandpack.activeFile]?.code ?? '');
    setCopied(ok);
    setTimeout(() => setCopied(false), 1500);
  };

  const colStyle = { height: HEIGHT, flex: '1 1 420px', minWidth: 0 } as const;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary" onClick={run} title="Ctrl+Enter">▶ Run</Button>
        <Button onClick={onReset} title={defaultKind === 'blank' ? 'Back to the blank playground' : 'Back to the starter'}>↺ Reset</Button>
        {onUsePreset && <PresetButtons onUsePreset={onUsePreset} defaultKind={defaultKind} />}
        <Button onClick={copy}>{copied ? '✓ Copied' : 'Copy code'}</Button>
        <span className="text-xs text-[var(--muted)]">The preview updates as you type. The browser needs internet the first time (Sandpack bundler).</span>
      </div>
      <div className="flex flex-wrap gap-3">
        <div style={colStyle} className="overflow-hidden rounded-lg border border-[var(--border)]">
          <SandpackCodeEditor showTabs closableTabs={false} showLineNumbers showInlineErrors wrapContent style={{ height: '100%' }} />
        </div>
        <div style={colStyle} className="flex flex-col gap-3">
          <div className="min-h-0 flex-[3] overflow-hidden rounded-lg border border-[var(--border)]">
            <SandpackPreview showNavigator={false} showOpenInCodeSandbox={false} showRefreshButton style={{ height: '100%' }} />
          </div>
          <div className="min-h-0 flex-[2] overflow-hidden rounded-lg border border-[var(--border)]">
            <SandpackConsole resetOnPreviewRestart showSyntaxError style={{ height: '100%' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
