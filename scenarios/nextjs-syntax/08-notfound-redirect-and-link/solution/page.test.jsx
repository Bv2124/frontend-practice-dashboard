import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Page from "./page";

// params is a Promise, exactly as Next.js passes it.
const open = (id) => Page({ params: Promise.resolve({ id }) });

describe("post page", () => {
  it("renders the post title for a known id", async () => {
    render(await open("1"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Hello Next.js");
  });

  it("renders a different post for another id", async () => {
    render(await open("2"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Server Components");
  });

  it("links back to /posts with a real anchor", async () => {
    render(await open("1"));
    expect(screen.getByRole("link", { name: "Back to all posts" })).toHaveAttribute("href", "/posts");
  });

  // notFound() throws an error whose digest starts with NEXT_HTTP_ERROR_FALLBACK;404
  it("calls notFound() for an unknown id", async () => {
    await expect(open("99")).rejects.toMatchObject({
      digest: expect.stringContaining("NEXT_HTTP_ERROR_FALLBACK;404"),
    });
  });

  // redirect() throws an error whose digest contains NEXT_REDIRECT and the target path
  it("redirects /posts/old to /posts/1", async () => {
    await expect(open("old")).rejects.toMatchObject({
      digest: expect.stringMatching(/^NEXT_REDIRECT;.*\/posts\/1/),
    });
  });
});
