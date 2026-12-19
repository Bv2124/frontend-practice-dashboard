// Real Next.js file: app/actions.ts
// TODO 1: the directive "use server"; must be the FIRST statement of this file (comments may come before it).
import { redirect } from "next/navigation";
import { posts } from "./db";

// Used by a form like:  <form action={createPost}> <input name="title" /> ... </form>
export async function createPost(formData) {
  // TODO 2: read the field:  const raw = formData.get("title");
  //         it is a string, a File or null, so only use it when typeof raw === "string".
  // TODO 3: trim it. If it is empty -> return { ok: false, error: "Title is required" }.
  // TODO 4: if it is shorter than 3 characters -> return { ok: false, error: "Title must be at least 3 characters" }.
  // TODO 5: posts.push({ title }) then redirect("/posts").  (redirect throws, so nothing runs after it)
  void formData;
  void posts;
  void redirect;
  return { ok: false, error: "Not implemented" };
}
