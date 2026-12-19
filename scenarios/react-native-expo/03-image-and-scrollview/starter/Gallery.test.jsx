// These tests are given. Read the names: each one is a requirement.
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Gallery, { Avatar } from "./Gallery";

const ada = { id: 1, name: "Ada Lovelace", uri: "https://example.test/ada.png" };
const alan = { id: 2, name: "Alan Turing", uri: "https://example.test/alan.png" };

describe("Avatar (Image)", () => {
  it("loads the picture from source={{ uri }}", () => {
    render(<Avatar name={ada.name} uri={ada.uri} />);
    expect(screen.getByAltText("Ada Lovelace's avatar")).toHaveAttribute("src", ada.uri);
  });

  it("has an explicit 48 x 48 size and a round border", () => {
    render(<Avatar name={ada.name} uri={ada.uri} />);
    const image = screen.getByLabelText("Ada Lovelace's avatar");
    expect(image).toHaveStyle("width: 48px; height: 48px; border-top-left-radius: 24px");
  });

  it("is announced to screen readers with an accessibilityLabel", () => {
    render(<Avatar name={ada.name} uri={ada.uri} />);
    expect(screen.getByLabelText("Ada Lovelace's avatar")).toBeInTheDocument();
  });

  it("crops to fill the box with resizeMode cover", () => {
    render(<Avatar name={ada.name} uri={ada.uri} />);
    // react-native-web draws the picture as a background layer next to a hidden <img>.
    const layer = screen.getByAltText("Ada Lovelace's avatar").previousElementSibling;
    expect(layer).toHaveStyle("background-size: cover");
  });

  it("shows the initials and no image when there is no uri", () => {
    render(<Avatar name={ada.name} />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.getByText("AL")).toBeInTheDocument();
  });
});

describe("Gallery (ScrollView)", () => {
  it("scrolls sideways: a horizontal ScrollView with every person inside", () => {
    render(<Gallery people={[ada, alan]} />);
    const gallery = screen.getByTestId("gallery");
    expect(gallery).toHaveStyle("flex-direction: row");
    expect(within(gallery).getByText("Ada Lovelace")).toBeInTheDocument();
    expect(within(gallery).getByText("Alan Turing")).toBeInTheDocument();
    expect(within(gallery).getAllByRole("img")).toHaveLength(2);
  });
});
