// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import LikeButton from "./LikeButton";

describe("LikeButton (useState)", () => {
  it("starts at Likes: 0 with a Like button", () => {
    render(<LikeButton />);
    expect(screen.getByText("Likes: 0")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Like" })).toBeInTheDocument();
  });

  it("clicking Like adds one and the button becomes Unlike", async () => {
    const user = userEvent.setup();
    render(<LikeButton />);
    await user.click(screen.getByRole("button", { name: "Like" }));
    expect(screen.getByText("Likes: 1")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Unlike" })).toBeInTheDocument();
  });

  it("clicking Unlike takes the like back", async () => {
    const user = userEvent.setup();
    render(<LikeButton />);
    await user.click(screen.getByRole("button", { name: "Like" }));
    await user.click(screen.getByRole("button", { name: "Unlike" }));
    expect(screen.getByText("Likes: 0")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Like" })).toBeInTheDocument();
  });

  it("Super like adds 3 in one click (functional updates)", async () => {
    const user = userEvent.setup();
    render(<LikeButton />);
    await user.click(screen.getByRole("button", { name: "Super like (+3)" }));
    expect(screen.getByText("Likes: 3")).toBeInTheDocument();
  });

  it("keeps separate state for each instance", async () => {
    const user = userEvent.setup();
    render(
      <>
        <LikeButton />
        <LikeButton />
      </>,
    );
    await user.click(screen.getAllByRole("button", { name: "Like" })[0]);
    expect(screen.getAllByText(/^Likes:/).map((p) => p.textContent)).toEqual(["Likes: 1", "Likes: 0"]);
  });
});
