import { forbidden, isLocalRequest } from '@/lib/guard';
import { runScenario } from '@/lib/runner';
import { findRecord } from '@/lib/scenarios';
import type { FileMap } from '@/lib/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * POST /api/run  { id, files, mode?: "run" | "types" }
 * The scenario type and requests are read from meta.json on the server, never trusted from the browser.
 */
export async function POST(req: Request) {
  if (!isLocalRequest(req)) return forbidden();
  let body: { id?: string; files?: FileMap; mode?: 'run' | 'types' };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }
  const rec = body.id ? findRecord(body.id) : undefined;
  if (!rec || !body.files) return Response.json({ error: 'Unknown scenario or missing files.' }, { status: 400 });
  const result = await runScenario(rec.meta, body.files, body.mode === 'types' ? 'types' : 'run');
  return Response.json(result);
}
