// @vitest-environment happy-dom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Field } from "./Field";
import { Select, SelectItem } from "./Select";

describe("Select", () => {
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
