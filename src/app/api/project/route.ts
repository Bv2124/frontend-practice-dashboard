import { forbidden, isLocalRequest } from '@/lib/guard';
import { startProject, statusProject, stopProject } from '@/lib/projects';
import { findRecord, getProjectDir } from '@/lib/scenarios';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** GET /api/project?id=...&since=N -> status, port and the log text after offset N. */
export async function GET(req: Request) {
  if (!isLocalRequest(req)) return forbidden();
  const url = new URL(req.url);
  const id = url.searchParams.get('id') ?? '';
  return Response.json(statusProject(id, Number(url.searchParams.get('since') ?? 0) || 0));
}

/** POST /api/project  { id, action: "start" | "stop" } */
export async function POST(req: Request) {
  if (!isLocalRequest(req)) return forbidden();
  let body: { id?: string; action?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }
  // valid JSON can still be null / a number / an array
  if (!body || typeof body !== 'object') return Response.json({ error: 'Body must be a JSON object.' }, { status: 400 });
  const rec = body.id ? findRecord(body.id) : undefined;
  if (!rec || rec.meta.type !== 'project') return Response.json({ error: 'Unknown project scenario.' }, { status: 400 });
  if (body.action === 'stop') return Response.json(stopProject(rec.meta.id));
  if (body.action === 'start') {
    const dir = getProjectDir(rec.meta);
    if (!dir) return Response.json({ error: 'Project folder not found under projects/.' }, { status: 404 });
    return Response.json(await startProject(rec.meta.id, dir));
  }
  return Response.json({ error: 'Unknown action.' }, { status: 400 });
}
