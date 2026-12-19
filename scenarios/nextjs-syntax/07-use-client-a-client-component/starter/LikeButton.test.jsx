import fs from "node:fs";
import path from "node:path";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import LikeButton from "./LikeButton";

describe("LikeButton", () => {
  // Practise the syntax: read the source file and check its first statement.
  // Comments are allowed before the directive, so strip them first.
  it('starts with the "use client" directive', () => {
    const source = fs.readFileSync(path.join(__dirname, "LikeButton.jsx"), "utf8");
    const withoutLeadingComments = source.replace(/^(?:\s+|\/\/[^\n]*|\/\*[\s\S]*?\*\/)+/, "");
    expect(withoutLeadingComments).toMatch(/^(["'])use client\1;?/);
  });

  it("starts at 0 likes", () => {
    render(<LikeButton />);
    expect(screen.getByText("Likes: 0")).toBeInTheDocument();
  });

  it("adds one like per click", async () => {
    const user = userEvent.setup();
    render(<LikeButton />);
    await user.click(screen.getByRole("button", { name: "Like" }));
    expect(screen.getByText("Likes: 1")).toBeInTheDocument();
  });

  it("keeps counting on repeated clicks", async () => {
    const user = userEvent.setup();
    render(<LikeButton />);
    const button = screen.getByRole("button", { name: "Like" });
    await user.click(button);
    await user.click(button);
    await user.click(button);
    expect(screen.getByText("Likes: 3")).toBeInTheDocument();
  });
});
