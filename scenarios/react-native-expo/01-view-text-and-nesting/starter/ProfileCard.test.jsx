// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProfileCard from "./ProfileCard";

const props = {
  name: "Ada Lovelace",
  role: "Mathematician",
  bio: "Wrote the first published algorithm for Charles Babbage's Analytical Engine and imagined machines that go beyond numbers.",
  joined: "2021",
};

describe("ProfileCard (View, Text and nesting)", () => {
  it("shows the name in a bold Text", () => {
    render(<ProfileCard {...props} />);
    expect(screen.getByText("Ada Lovelace")).toHaveStyle("font-weight: bold");
  });

  it("shows the role in a grey Text", () => {
    render(<ProfileCard {...props} />);
    expect(screen.getByText("Mathematician")).toHaveStyle("color: rgb(107, 114, 128)");
  });

  it("cuts the bio after 2 lines with numberOfLines", () => {
    render(<ProfileCard {...props} />);
    expect(screen.getByText(/first published algorithm/).getAttribute("style")).toContain("line-clamp: 2");
  });

  it("makes only the year bold with a nested Text inside the Member since Text", () => {
    render(<ProfileCard {...props} />);
    const year = screen.getByText("2021");
    const sentence = screen.getByText(/Member since/);
    expect(year).toHaveStyle("font-weight: bold");
    expect(sentence).toContainElement(year);
    expect(sentence).not.toBe(year);
    expect(sentence).toHaveTextContent("Member since 2021");
  });

  it("never puts a bare string directly inside a View (every word is inside a Text)", () => {
    render(<ProfileCard {...props} />);
    // react-native-web renders Text as <div dir="auto"> (or <span> when nested); a View is any other element.
    const views = [...screen.getByTestId("card").querySelectorAll("div")].filter((el) => el.getAttribute("dir") !== "auto");
    const bare = [screen.getByTestId("card"), ...views].filter((el) =>
      [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim() !== ""),
    );
    expect(bare).toHaveLength(0);
  });

  it("is a View that stacks its children in a column by default", () => {
    render(<ProfileCard {...props} />);
    expect(screen.getByTestId("card")).toHaveStyle("flex-direction: column");
  });
});
