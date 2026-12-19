import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ScenarioView from '@/components/ScenarioView';
import { getPayload } from '@/lib/scenarios';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const payload = getPayload(decodeURIComponent(id));
  return { title: payload ? `${payload.meta.title} · Practice` : 'Not found' };
}

export default async function ScenarioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const payload = getPayload(decodeURIComponent(id));
  if (!payload) notFound();
  return <ScenarioView key={payload.meta.id} payload={payload} />;
}
