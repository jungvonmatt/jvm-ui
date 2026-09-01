// @vitest-environment happy-dom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Field } from "./Field";
import { Input } from "./Input";
import { Textarea } from "./Textarea";

describe("Field", () => {
  it("associates the label with the control via htmlFor/id", () => {
    render(
      <Field label="Display name" htmlFor="display-name">
        <Input id="display-name" defaultValue="Ada" />
      </Field>,
    );
    const label = screen.getByText("Display name");
    const input = screen.getByLabelText("Display name");
    expect(label.tagName).toBe("LABEL");
    expect(input).toHaveValue("Ada");
  });

  it("associates hint and error text and marks the control invalid", () => {
    render(
      <Field
        label="Email"
        htmlFor="email"
        hint="We never share it."
        error="Required"
      >
        <Input id="email" />
      </Field>,
    );
    const input = screen.getByLabelText("Email");
    const hint = screen.getByText("We never share it.");
    const error = screen.getByText("Required");

    expect(input).toHaveAccessibleDescription("We never share it. Required");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-describedby", `${hint.id} ${error.id}`);
  });

  it("generates associations and preserves explicit control descriptions", () => {
    render(
      <Field label="Display name" hint="Shown publicly">
        <Input aria-describedby="character-limit" />
        <span id="character-limit">Maximum 40 characters</span>
      </Field>,
    );

    const input = screen.getByLabelText("Display name");
    expect(input.id).not.toBe("");
    expect(input).toHaveAccessibleDescription(
      "Shown publicly Maximum 40 characters",
    );
  });

  it("associates a generated label and hint with a textarea", () => {
    render(
      <Field label="Notes" hint="Optional">
        <Textarea defaultValue="Follow up" />
      </Field>,
    );

    const textarea = screen.getByLabelText("Notes");
    expect(textarea).toHaveValue("Follow up");
    expect(textarea).toHaveAccessibleDescription("Optional");
  });
});
