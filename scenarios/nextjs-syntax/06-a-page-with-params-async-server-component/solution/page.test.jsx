import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Page from "./page";

// A server component page is just an async function, so the test calls it,
// awaits the JSX it returns, and hands that to render().
// Next.js passes `params` as a Promise, so the test does the same.
const renderPage = async (slug) => render(await Page({ params: Promise.resolve({ slug }) }));

describe("blog post page", () => {
  it("is an async function (returns a Promise)", () => {
    const result = Page({ params: Promise.resolve({ slug: "hello" }) });
    expect(result).toBeInstanceOf(Promise);
  });

  it("shows the slug in a level 1 heading", async () => {
    await renderPage("hello-world");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Post: hello-world");
  });

  it("changes the heading when the slug changes", async () => {
    await renderPage("second-post");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Post: second-post");
  });

  it("shows the full path in a paragraph", async () => {
    await renderPage("intro");
    expect(screen.getByText("Path: /blog/intro")).toBeInTheDocument();
  });

  it("waits for params that resolve later", async () => {
    const later = new Promise((resolve) => setTimeout(() => resolve({ slug: "late" }), 20));
    render(await Page({ params: later }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Post: late");
  });
});
