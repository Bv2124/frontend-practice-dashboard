/**
 * WHAT:  GET /api/countries?q=&region=&sort=&page=&pageSize= : one page of countries from a local JSON dataset.
 * WHY:   Search and pagination are done on the server, like a real API would, so the browser only ever holds one page.
 * HOW:   Read the query string, validate the few values that must be exact, delegate to queryCountries().
 */
import countries from "../../../lib/countries.json";
import { REGIONS, SORTS, queryCountries } from "../../../lib/country-logic";

export const dynamic = "force-dynamic";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const region = searchParams.get("region") ?? "";
  const sort = searchParams.get("sort") ?? "name";
  if (region && !REGIONS.includes(region)) return Response.json({ error: `region must be one of ${REGIONS.join(", ")}` }, { status: 400 });
  if (!(sort in SORTS)) return Response.json({ error: `sort must be one of ${Object.keys(SORTS).join(", ")}` }, { status: 400 });

  // A short fake delay (a real network is never instant). It makes the loading state and
  // the "ignore stale responses" logic visible during practice.
  await sleep(120);

  const result = queryCountries(countries, {
    q: searchParams.get("q") ?? "",
    region,
    sort,
    page: searchParams.get("page") ?? 1,
    pageSize: searchParams.get("pageSize") ?? 10,
  });
  return Response.json(result);
}
