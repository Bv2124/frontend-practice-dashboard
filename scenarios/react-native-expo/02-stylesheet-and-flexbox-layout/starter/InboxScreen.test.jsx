// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import InboxScreen from "./InboxScreen";

describe("InboxScreen (StyleSheet and flexbox)", () => {
  it("the screen fills the space (flex: 1) with a light grey background", () => {
    render(<InboxScreen unread={0} />);
    expect(screen.getByTestId("screen")).toHaveStyle("flex-grow: 1; background-color: rgb(243, 244, 246)");
  });

  it("the header lays its children out in a row", () => {
    render(<InboxScreen unread={0} />);
    expect(screen.getByTestId("header")).toHaveStyle("flex-direction: row");
  });

  it("the header pushes title and badge apart and centres them vertically", () => {
    render(<InboxScreen unread={0} />);
    expect(screen.getByTestId("header")).toHaveStyle("justify-content: space-between; align-items: center");
  });

  it("the badge is grey when there is nothing unread", () => {
    render(<InboxScreen unread={0} />);
    expect(screen.getByTestId("badge")).toHaveStyle("background-color: rgb(156, 163, 175)");
  });

  it("the badge turns red when there are unread messages and keeps its padding (style array)", () => {
    render(<InboxScreen unread={3} />);
    expect(screen.getByTestId("badge")).toHaveStyle("background-color: rgb(239, 68, 68); padding-left: 8px; padding-right: 8px");
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("all three tabs share the width equally (flex: 1)", () => {
    render(<InboxScreen unread={0} />);
    const tabs = screen.getAllByTestId("tab");
    expect(tabs).toHaveLength(3);
    for (const tab of tabs) expect(tab).toHaveStyle("flex-grow: 1");
  });

  it("a View with no flexDirection stays a column (the React Native default)", () => {
    render(<InboxScreen unread={0} />);
    expect(screen.getByTestId("tabs-wrapper")).toHaveStyle("flex-direction: column");
  });
});
