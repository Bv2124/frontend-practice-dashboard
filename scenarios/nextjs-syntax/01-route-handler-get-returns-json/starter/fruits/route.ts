// File convention: this file lives at app/api/fruits/route.ts
// and answers requests to /api/fruits.
const fruits = ["apple", "banana", "cherry"];

// GET /api/fruits
export async function GET() {
  // TODO: return JSON shaped like { fruits: [...], count: 3 } (use the `fruits` array above).
  // TODO: answer with status 200.
  // TODO: add a response header  X-Total-Count  holding the number of fruits (as a string).
  // Hint: Response.json(data, { status: 200, headers: { "X-Total-Count": "..." } })
  void fruits;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}
