/**
 * WHAT:  A Server Action: an async function that runs on the server when a form is submitted.
 * WHY:   Server Actions replace hand-written POST endpoints for forms. Interviewers check the
 *        "use server" directive, FormData handling, validation and redirect-after-success.
 * HOW:
 *   1. "use server" as the first statement marks every export of the file as a server function.
 *   2. The function receives a FormData built from the <form> inputs (matched by `name`).
 *   3. Validate. Return a result object for problems.
 *   4. On success, save and redirect.
 * EDGE CASES: missing field (null), spaces only, too short, a File where text was expected.
 */

// STEP 1: the directive. It must be the first statement of the file.
// COMMON MISTAKE: exporting a constant or a plain object from a "use server" file. Only async functions are allowed.
"use server";

import { redirect } from "next/navigation";
import { posts } from "./db";

// Used by a form like:  <form action={createPost}> <input name="title" /> ... </form>
export async function createPost(formData) {
  // STEP 2: read the field by its input `name`. `get` returns a string, a File or null.
  const raw = formData.get("title");
  // COMMON MISTAKE: calling raw.trim() when raw is null throws a TypeError.
  const title = typeof raw === "string" ? raw.trim() : "";

  // STEP 3: validate on the server. Client side `required` can be bypassed.
  // INTERVIEW TIP: treat a Server Action like a public POST endpoint. Always validate (and authorise) inside it.
  if (!title) {
    return { ok: false, error: "Title is required" };
  }
  if (title.length < 3) {
    return { ok: false, error: "Title must be at least 3 characters" };
  }

  // STEP 4: save, then redirect. redirect() throws a special error, so it must be last and outside try/catch.
  posts.push({ title });
  redirect("/posts");
}
