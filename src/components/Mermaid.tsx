'use client';
import { useEffect, useId, useState } from 'react';
import { useIsDark } from '@/lib/theme';

/** Renders a ```mermaid code block as an SVG diagram (falls back to the plain text if it cannot parse). */
export default function Mermaid({ code }: { code: string }) {
  const dark = useIsDark();
  const id = 'mmd' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const [svg, setSvg] = useState('');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const mermaid = (await import('mermaid')).default;
        mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: dark ? 'dark' : 'default' });
        const out = await mermaid.render(id, code);
        if (!cancelled) {
          setSvg(out.svg);
          setFailed(false);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [code, dark, id]);

  if (failed) return <pre><code>{code}</code></pre>;
  if (!svg) return <div className="mermaid-box text-sm" style={{ color: 'var(--muted)' }}>Rendering diagram…</div>;
  return <div className="mermaid-box" dangerouslySetInnerHTML={{ __html: svg }} />;
}
