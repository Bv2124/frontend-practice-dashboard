import { forbidden, isLocalRequest } from '@/lib/guard';
import { runScenario } from '@/lib/runner';
import { findRecord } from '@/lib/scenarios';
import type { FileMap } from '@/lib/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Every run spawns a child process (vitest and tsc for up to 40-60 s), so a flood of requests would freeze the machine.
const MAX_CONCURRENT_RUNS = 6;
let running = 0;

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
  // valid JSON can still be null / a number / an array
  if (!body || typeof body !== 'object') return Response.json({ error: 'Body must be a JSON object.' }, { status: 400 });
  const rec = body.id ? findRecord(body.id) : undefined;
  if (!rec || !body.files) return Response.json({ error: 'Unknown scenario or missing files.' }, { status: 400 });
  if (running >= MAX_CONCURRENT_RUNS) return Response.json({ error: 'Too many runs at once. Wait for one to finish, then try again.' }, { status: 429 });
  running++;
  try {
    return Response.json(await runScenario(rec.meta, body.files, body.mode === 'types' ? 'types' : 'run'));
  } finally {
    running--;
  }
}
