/**
 * WHAT:  DELETE /api/expenses/:id.
 * WHY:   Dynamic route parameter plus a 404 when the expense is already gone.
 */
import { deleteExpense } from "../../../../lib/expense-store";

export const dynamic = "force-dynamic";

export async function DELETE(_req, { params }) {
  const { id } = await params; // params is a Promise in recent Next.js versions
  const ok = await deleteExpense(id);
  return ok ? new Response(null, { status: 204 }) : Response.json({ error: "Expense not found" }, { status: 404 });
}
