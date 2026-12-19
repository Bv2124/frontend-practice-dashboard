// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Profile from "./Profile";
// ?raw gives us the component file as text, so we can check the syntax you typed.
import source from "./Profile.jsx?raw";

describe("Profile (JSX basics)", () => {
  it("shows the name inside an h2", () => {
    render(<Profile />);
    expect(screen.getByRole("heading", { level: 2, name: "Ada Lovelace" })).toBeInTheDocument();
  });

  it("renders the avatar image with src and alt", () => {
    render(<Profile />);
    const img = screen.getByRole("img", { name: "Ada Lovelace" });
    expect(img).toHaveAttribute("src", "/ada.png");
  });

  it("prints the number of skills with an expression", () => {
    render(<Profile />);
    expect(screen.getByText("Skills: 3")).toBeInTheDocument();
  });

  it("uses className, never the HTML word class", () => {
    const { container } = render(<Profile />);
    expect(container.querySelector("header.profile-card")).not.toBeNull();
    expect(container.querySelector("p.skills")).not.toBeNull();
    // Static check of your source: `class=` is HTML, JSX wants `className=`.
    expect(source).not.toMatch(/<\w+[^>]*\sclass=/);
  });

  it("returns a fragment: header and p are direct children, no wrapper div", () => {
    const { container } = render(<Profile />);
    expect(Array.from(container.children).map((el) => el.tagName)).toEqual(["HEADER", "P"]);
  });
});
