import fs from "node:fs";
import path from "node:path";
import { beforeEach, describe, expect, it } from "vitest";
import { createPost } from "./actions";
import { posts } from "./db";

// A Server Action is a normal async function. In a real form Next.js builds the FormData;
// in a test we build it ourselves.
const form = (fields) => {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
};

beforeEach(() => {
  posts.length = 0;
});

describe("createPost server action", () => {
  it('starts with the "use server" directive', () => {
    const source = fs.readFileSync(path.join(__dirname, "actions.js"), "utf8");
    const withoutLeadingComments = source.replace(/^(?:\s+|\/\/[^\n]*|\/\*[\s\S]*?\*\/)+/, "");
    expect(withoutLeadingComments).toMatch(/^(["'])use server\1;?/);
  });

  it("returns an error when the title is missing", async () => {
    expect(await createPost(form({}))).toEqual({ ok: false, error: "Title is required" });
  });

  it("returns an error when the title is only spaces", async () => {
    expect(await createPost(form({ title: "   " }))).toEqual({ ok: false, error: "Title is required" });
  });

  it("returns an error when the title is shorter than 3 characters", async () => {
    expect(await createPost(form({ title: "Hi" }))).toEqual({
      ok: false,
      error: "Title must be at least 3 characters",
    });
    expect(posts).toHaveLength(0);
  });

  it("saves the trimmed title when it is valid", async () => {
    await createPost(form({ title: "  Hello Actions  " })).catch(() => {}); // redirect() throws, ignore it here
    expect(posts).toEqual([{ title: "Hello Actions" }]);
  });

  it("redirects to /posts after saving", async () => {
    await expect(createPost(form({ title: "Hello Actions" }))).rejects.toMatchObject({
      digest: expect.stringMatching(/^NEXT_REDIRECT;.*\/posts/),
    });
  });
});
