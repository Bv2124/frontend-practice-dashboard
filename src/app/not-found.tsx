import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="p-10 text-center">
      <h1 className="text-xl font-bold">Scenario not found</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">It may have been renamed. Pick one from the sidebar.</p>
      <Link href="/" className="mt-4 inline-block text-[var(--accent)] underline">Back to the dashboard</Link>
    </div>
  );
}
