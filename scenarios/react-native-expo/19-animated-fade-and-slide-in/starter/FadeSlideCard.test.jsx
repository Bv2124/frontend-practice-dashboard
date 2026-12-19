// These tests are given. Read the names: each one is a requirement.
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import FadeSlideCard from "./FadeSlideCard";

describe("FadeSlideCard (Animated)", () => {
  it("starts invisible and 24px low on the first frame", () => {
    render(<FadeSlideCard />);
    const card = screen.getByTestId("card");
    expect(card).toHaveStyle("opacity: 0");
    expect(card).toHaveStyle("transform: translateY(24px)");
  });

  it("fades in to full opacity after mounting", async () => {
    render(<FadeSlideCard />);
    await waitFor(() => expect(screen.getByTestId("card")).toHaveStyle("opacity: 1"));
  });

  it("slides up into place after mounting", async () => {
    render(<FadeSlideCard />);
    await waitFor(() => expect(screen.getByTestId("card")).toHaveStyle("transform: translateY(0px)"));
  });

  it("Hide animates out and the button becomes Show", async () => {
    const user = userEvent.setup();
    render(<FadeSlideCard />);
    await waitFor(() => expect(screen.getByTestId("card")).toHaveStyle("opacity: 1"));
    await user.click(screen.getByRole("button", { name: "Hide" }));
    expect(screen.getByRole("button", { name: "Show" })).toBeInTheDocument();
    await waitFor(() => expect(screen.getByTestId("card")).toHaveStyle("opacity: 0"));
    expect(screen.getByTestId("card")).toHaveStyle("transform: translateY(24px)");
  });

  it("Show animates the card back in", async () => {
    const user = userEvent.setup();
    render(<FadeSlideCard />);
    await waitFor(() => expect(screen.getByTestId("card")).toHaveStyle("opacity: 1"));
    await user.click(screen.getByRole("button", { name: "Hide" }));
    await waitFor(() => expect(screen.getByTestId("card")).toHaveStyle("opacity: 0"));
    await user.click(screen.getByRole("button", { name: "Show" }));
    await waitFor(() => expect(screen.getByTestId("card")).toHaveStyle("opacity: 1"));
    expect(screen.getByTestId("card")).toHaveStyle("transform: translateY(0px)");
  });
});
