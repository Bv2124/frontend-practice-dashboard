import { forbidden, isHosted, isLocalRequest } from '@/lib/guard';
import { getAnswer, getPayload, getSolution } from '@/lib/scenarios';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * GET /api/scenario/<id>?part=payload|answer|solution
 * Answers and solutions are only sent when the browser asks for them (after "Reveal").
 */
export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  // Read-only content that is already in the repo, so a hosted deployment serves it; only the code runner stays local.
  if (!isHosted && !isLocalRequest(req)) return forbidden();
  const { id } = await ctx.params;
  const part = new URL(req.url).searchParams.get('part') ?? 'payload';
  if (part === 'answer') {
    const answer = getAnswer(id);
    return answer === null ? Response.json({ error: 'Not found' }, { status: 404 }) : Response.json({ answer });
  }
  if (part === 'solution') {
    const solution = getSolution(id);
    return solution === null ? Response.json({ error: 'Not found' }, { status: 404 }) : Response.json({ solution });
  }
  const payload = getPayload(id);
  return payload ? Response.json(payload) : Response.json({ error: 'Not found' }, { status: 404 });
}
