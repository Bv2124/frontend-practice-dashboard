// These tests are given. Read the names: each one is a requirement.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import ContactBook from "./ContactBook";

// Wrap the real SectionList so the tests can read the props the component passes to it.
const seen = vi.hoisted(() => ({ props: null }));
vi.mock("react-native", async (importOriginal) => {
  const rn = await importOriginal();
  const React = await import("react");
  return {
    ...rn,
    SectionList: (props) => {
      seen.props = props;
      return React.createElement(rn.SectionList, props);
    },
  };
});

const texts = (id) => screen.getAllByTestId(id).map((el) => el.textContent);

describe("ContactBook (SectionList)", () => {
  it("renders one section header per first letter, A to Z", () => {
    render(<ContactBook />);
    expect(texts("section-header")).toEqual(["A", "B", "C", "D"]);
  });

  it("lists the names sorted, grouped under their letter", () => {
    render(<ContactBook />);
    expect(texts("contact-name")).toEqual(["Aaron", "Alice", "Bella", "Bob", "Carl", "Dana", "Daniel"]);
  });

  it("passes sections shaped { title, data } and an id keyExtractor", () => {
    render(<ContactBook />);
    const { sections, keyExtractor } = seen.props;
    expect(sections.map((s) => [s.title, s.data.length])).toEqual([
      ["A", 2],
      ["B", 2],
      ["C", 1],
      ["D", 2],
    ]);
    expect(keyExtractor({ id: "xyz", name: "Zed" }, 3)).toBe("xyz");
  });

  it("sticky headers start on and the toggle turns them off and on again", async () => {
    const user = userEvent.setup();
    render(<ContactBook />);
    expect(screen.getByText("Sticky headers: on")).toBeInTheDocument();
    expect(seen.props.stickySectionHeadersEnabled).toBe(true);

    await user.click(screen.getByRole("button", { name: "Sticky headers: on" }));
    expect(screen.getByText("Sticky headers: off")).toBeInTheDocument();
    expect(seen.props.stickySectionHeadersEnabled).toBe(false);
  });

  it("pressing a contact shows who is selected", async () => {
    const user = userEvent.setup();
    render(<ContactBook />);
    await user.click(screen.getByRole("button", { name: "Dana" }));
    expect(screen.getByText("Selected: Dana")).toBeInTheDocument();
  });

  it("groups lower case names with upper case ones and does not mutate the prop", () => {
    const contacts = [
      { id: "1", name: "zoe" },
      { id: "2", name: "Zack" },
    ];
    render(<ContactBook contacts={contacts} />);
    expect(texts("section-header")).toEqual(["Z"]);
    expect(texts("contact-name")).toEqual(["zoe", "Zack"].sort((a, b) => a.localeCompare(b)));
    expect(contacts.map((c) => c.id)).toEqual(["1", "2"]);
  });
});
