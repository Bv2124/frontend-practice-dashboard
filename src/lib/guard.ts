const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1']);

const hostnameOf = (hostWithPort: string) => hostWithPort.replace(/:\d+$/, '').replace(/^\[|\]$/g, '').toLowerCase();

/** True on a Vercel deployment (Vercel sets VERCEL=1). Serverless cannot run user code, so the runner is switched off there. */
export const isHosted = !!process.env.VERCEL;

/**
 * The runner executes code, so it only answers requests that come from this machine:
 * the Host header must be localhost and, when a browser sends an Origin, it must be localhost too.
 * Never true on a hosted deployment, whatever Host header the caller sends.
 */
export function isLocalRequest(req: Request): boolean {
  if (isHosted) return false;
  if (!LOCAL_HOSTS.has(hostnameOf(req.headers.get('host') ?? ''))) return false;
  const origin = req.headers.get('origin');
  if (origin) {
    try {
      if (!LOCAL_HOSTS.has(hostnameOf(new URL(origin).host))) return false;
    } catch {
      return false;
    }
  }
  return true;
}

export const forbidden = () =>
  Response.json({ error: isHosted ? 'The code runner is not available on this hosted deployment. Run the dashboard locally to use it.' : 'Only requests from localhost are allowed.' }, { status: 403 });
