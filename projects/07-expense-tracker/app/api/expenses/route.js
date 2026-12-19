/**
 * WHAT:  GET /api/expenses?month=YYYY-MM (expenses + chart data for that month) and POST /api/expenses (create).
 * WHY:   One response carries everything the screen needs, so the UI makes one request per month change.
 * HOW:   Validate the month and the body, convert dollars to cents, return honest status codes.
 */
import { CATEGORIES, isValidDate, isValidMonth, monthlyTotals, summarize, todayISO, toCents } from "../../../lib/expense-logic";
import { addExpense, listExpenses } from "../../../lib/expense-store";

export const dynamic = "force-dynamic";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const month = searchParams.get("month") ?? todayISO().slice(0, 7);
  if (!isValidMonth(month)) return Response.json({ error: "month must look like 2026-03" }, { status: 400 });
  const all = await listExpenses();
  return Response.json({
    month,
    expenses: all.filter((e) => e.date.startsWith(month)),
    summary: summarize(all, month),
    months: monthlyTotals(all, month, 6),
  });
}

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  if (!title) return Response.json({ error: "title is required" }, { status: 400 });
  const amountCents = toCents(body?.amount);
  if (!Number.isFinite(amountCents) || amountCents <= 0 || amountCents > 100_000_000) {
    return Response.json({ error: "amount must be a positive number" }, { status: 400 });
  }
  if (!CATEGORIES.includes(body?.category)) return Response.json({ error: `category must be one of ${CATEGORIES.join(", ")}` }, { status: 400 });
  if (!isValidDate(body?.date)) return Response.json({ error: "date must be a real date like 2026-03-15" }, { status: 400 });
  return Response.json(await addExpense({ title, amountCents, category: body.category, date: body.date }), { status: 201 });
}
