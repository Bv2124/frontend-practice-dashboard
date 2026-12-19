import { describe, expect, it } from "vitest";
import { metadata } from "./about";
import { generateMetadata } from "./post";

// `metadata` is a plain object and generateMetadata is a plain async function,
// so they can be tested without rendering anything.
const meta = (slug) => generateMetadata({ params: Promise.resolve({ slug }) });

describe("static metadata (about page)", () => {
  it("has the title", () => {
    expect(metadata.title).toBe("About us");
  });

  it("has the description", () => {
    expect(metadata.description).toBe("Who we are and what we build.");
  });
});

describe("generateMetadata (post page)", () => {
  it("is an async function that returns a Promise", () => {
    expect(generateMetadata({ params: Promise.resolve({ slug: "x" }) })).toBeInstanceOf(Promise);
  });

  it("builds the title from the slug", async () => {
    expect((await meta("hello")).title).toBe("Post: hello");
  });

  it("gives another page another title", async () => {
    expect((await meta("second")).title).toBe("Post: second");
  });

  it("mentions the slug in the description", async () => {
    expect((await meta("intro")).description).toBe('Read the post "intro".');
  });
});
