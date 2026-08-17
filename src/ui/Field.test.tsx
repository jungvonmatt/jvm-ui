// @vitest-environment happy-dom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Field } from "./Field";
import { Input } from "./Input";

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

  it("renders error text in place of hint when error is set", () => {
    render(
      <Field label="Email" htmlFor="email" hint="We never share it." error="Required">
        <Input id="email" />
      </Field>,
    );
    expect(screen.queryByText("We never share it.")).not.toBeInTheDocument();
    expect(screen.getByText("Required")).toBeInTheDocument();
  });
});
