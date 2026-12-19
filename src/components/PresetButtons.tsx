'use client';
import { Button } from './ui';

/** Two switches next to Reset: the blank playground, or the authored starter with the provided files and TODO hints. */
export default function PresetButtons({ onUsePreset }: { onUsePreset: (kind: 'blank' | 'starter') => void; defaultKind?: 'blank' | 'starter' }) {
  return (
    <>
      <Button onClick={() => onUsePreset('blank')} title="Replace the editor with an empty setup">Blank playground</Button>
      <Button onClick={() => onUsePreset('starter')} title="Replace the editor with the provided files (data, fake API, markup) and TODO hints. It never contains the answer.">Guided starter</Button>
    </>
  );
}
