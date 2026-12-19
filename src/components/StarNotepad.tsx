'use client';
import { actions, useStore, type StarField } from '@/lib/store';

const FIELDS: { key: StarField; title: string; hint: string }[] = [
  { key: 'situation', title: 'S: Situation', hint: 'Where and when? What was the context? (1 to 2 sentences)' },
  { key: 'task', title: 'T: Task', hint: 'What was your responsibility or goal?' },
  { key: 'action', title: 'A: Action', hint: 'What did YOU do, step by step? Use "I", not "we". This is the longest part.' },
  { key: 'result', title: 'R: Result', hint: 'What changed? Use numbers if you can (time saved, errors reduced). What did you learn?' },
];

/** Four text boxes for writing your own answer in STAR format. Autosaved in localStorage. */
export default function StarNotepad({ scenarioId }: { scenarioId: string }) {
  const store = useStore();
  const saved = store.star[scenarioId] ?? {};
  return (
    <div className="space-y-3">
      <p className="text-sm text-[var(--muted)]">Write your own answer first. It is saved in this browser only. Reveal the model answer afterwards on the Answer tab.</p>
      <div className="grid gap-3 md:grid-cols-2">
        {FIELDS.map((f) => (
          <label key={f.key} className="block rounded-lg border border-[var(--border)] bg-[var(--panel)] p-3">
            <span className="block text-sm font-semibold">{f.title}</span>
            <span className="mb-2 block text-xs text-[var(--muted)]">{f.hint}</span>
            <textarea
              value={saved[f.key] ?? ''}
              onChange={(e) => actions.setStar(scenarioId, f.key, e.target.value)}
              rows={6}
              className="w-full resize-y rounded-md border border-[var(--border)] bg-[var(--bg)] p-2 text-sm outline-none focus:border-[var(--accent)]"
              placeholder={`Your ${f.key}…`}
            />
          </label>
        ))}
      </div>
    </div>
  );
}
