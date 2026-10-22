// @vitest-environment happy-dom
import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Field } from "./Field";
import { Select, SelectItem } from "./Select";

describe("Select", () => {
  it("forwards its ref to the focusable trigger", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Select ref={ref} aria-label="Color">
        <SelectItem value="green">Green</SelectItem>
      </Select>,
    );

    expect(ref.current).toBe(screen.getByRole("combobox", { name: "Color" }));
    ref.current?.focus();
    expect(ref.current).toHaveFocus();
  });

  it("submits named values and forwards required state", () => {
    render(
      <form aria-label="Preferences">
        <Select name="color" defaultValue="green" required aria-label="Color">
          <SelectItem value="green">Green</SelectItem>
        </Select>
      </form>,
    );

    const form = screen.getByRole<HTMLFormElement>("form", {
      name: "Preferences",
    });
    expect([...new FormData(form).entries()]).toEqual([["color", "green"]]);
    expect(screen.getByRole("combobox", { name: "Color" })).toHaveAttribute(
      "aria-required",
      "true",
    );
    expect(form.querySelector('select[name="color"]')).toBeRequired();
  });

  it("disables both the trigger and the native form control", () => {
    render(
      <form>
        <Select name="color" defaultValue="red" disabled aria-label="Color">
          <SelectItem value="red">Red</SelectItem>
        </Select>
      </form>,
    );

    expect(screen.getByRole("combobox", { name: "Color" })).toBeDisabled();
    expect(document.querySelector('select[name="color"]')).toBeDisabled();
  });

  it("preserves an empty required value for native validation", () => {
    render(
      <form aria-label="Preferences">
        <Select name="color" required placeholder="Choose" aria-label="Color">
          <SelectItem value="green">Green</SelectItem>
        </Select>
      </form>,
    );

    const form = screen.getByRole<HTMLFormElement>("form", {
      name: "Preferences",
    });
    expect(new FormData(form).get("color")).toBe("");
    expect(form.querySelector('select[name="color"]')).toBeInvalid();
  });

  it("renders the trigger with the placeholder when uncontrolled and empty", () => {
    render(
      <Select placeholder="Pick a color">
        <SelectItem value="red">Red</SelectItem>
        <SelectItem value="green">Green</SelectItem>
      </Select>,
    );
    expect(screen.getByText("Pick a color")).toBeInTheDocument();
  });

  it("renders the selected label when value is set", () => {
    render(
      <Select value="green" onValueChange={() => {}} ariaLabel="Color">
        <SelectItem value="red">Red</SelectItem>
        <SelectItem value="green">Green</SelectItem>
      </Select>,
    );
    // Radix renders the selected item's text inside the closed trigger via RSelect.Value
    const trigger = screen.getByRole("combobox", { name: "Color" });
    expect(trigger).toHaveTextContent("Green");
  });

  it("receives label, supporting text, and invalid state from Field", () => {
    render(
      <Field
        label="Color"
        hint="Choose a brand color"
        error="Color is required"
      >
        <Select placeholder="Pick a color">
          <SelectItem value="red">Red</SelectItem>
        </Select>
      </Field>,
    );

    const trigger = screen.getByRole("combobox", { name: "Color" });
    expect(trigger.id).not.toBe("");
    expect(trigger).toHaveAccessibleDescription(
      "Choose a brand color Color is required",
    );
    expect(trigger).toHaveAttribute("aria-invalid", "true");
  });

  it("forwards explicit trigger ARIA attributes", () => {
    render(
      <Select
        id="color"
        aria-label="Brand color"
        aria-describedby="color-help"
        aria-invalid="spelling"
      >
        <SelectItem value="red">Red</SelectItem>
      </Select>,
    );

    const trigger = screen.getByRole("combobox", { name: "Brand color" });
    expect(trigger).toHaveAttribute("id", "color");
    expect(trigger).toHaveAttribute("aria-describedby", "color-help");
    expect(trigger).toHaveAttribute("aria-invalid", "spelling");
  });
});
