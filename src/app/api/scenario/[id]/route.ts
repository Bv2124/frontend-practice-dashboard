import { forbidden, isLocalRequest } from '@/lib/guard';
import { getAnswer, getPayload, getSolution } from '@/lib/scenarios';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * GET /api/scenario/<id>?part=payload|answer|solution
 * Answers and solutions are only sent when the browser asks for them (after "Reveal").
 */
export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!isLocalRequest(req)) return forbidden();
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
