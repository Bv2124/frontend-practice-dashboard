// A tiny in-memory "database" shared by the action and the tests.
// (It lives in its own file because a "use server" file may only export async functions.)
export const posts = [];
