// These tests are given. Read the names: each one is a requirement.
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import NameForm from "./NameForm";

describe("NameForm (events and controlled input)", () => {
  it("starts with 'Hello, stranger!' and an empty input", () => {
    render(<NameForm />);
    expect(screen.getByText("Hello, stranger!")).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toHaveValue("");
  });

  it("updates the greeting live while you type", async () => {
    const user = userEvent.setup();
    render(<NameForm />);
    await user.type(screen.getByLabelText("Name"), "Ada");
    expect(screen.getByText("Hello, Ada!")).toBeInTheDocument();
  });

  it("keeps the typed text in the input (value comes from state)", async () => {
    const user = userEvent.setup();
    render(<NameForm />);
    await user.type(screen.getByLabelText("Name"), "Ada");
    expect(screen.getByLabelText("Name")).toHaveValue("Ada");
  });

  it("Save shows 'Saved: Ada' and clears the input", async () => {
    const user = userEvent.setup();
    render(<NameForm />);
    await user.type(screen.getByLabelText("Name"), "Ada");
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(screen.getByText("Saved: Ada")).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toHaveValue("");
  });

  it("pressing Enter submits the form", async () => {
    const user = userEvent.setup();
    render(<NameForm />);
    await user.type(screen.getByLabelText("Name"), "Grace{Enter}");
    expect(screen.getByText("Saved: Grace")).toBeInTheDocument();
  });

  it("prevents the default form submit (no page reload)", () => {
    const { container } = render(<NameForm />);
    // fireEvent returns false when a handler called event.preventDefault().
    expect(fireEvent.submit(container.querySelector("form"))).toBe(false);
  });
});
