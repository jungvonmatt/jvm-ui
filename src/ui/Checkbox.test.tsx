import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Checkbox } from "./Checkbox";

describe("Checkbox form integration", () => {
  it("submits checked values and excludes unchecked and disabled controls", async () => {
    const user = userEvent.setup();
    render(
      <form aria-label="Preferences">
        <Checkbox
          name="terms"
          value="accepted"
          defaultChecked
          aria-label="Terms"
        />
        <Checkbox
          name="notifications"
          defaultChecked
          aria-label="Notifications"
        />
        <Checkbox name="unchecked" aria-label="Unchecked" />
        <Checkbox name="disabled" defaultChecked disabled aria-label="Disabled" />
      </form>,
    );

    const form = screen.getByRole<HTMLFormElement>("form", {
      name: "Preferences",
    });
    expect([...new FormData(form).entries()]).toEqual([
      ["terms", "accepted"],
      ["notifications", "on"],
    ]);

    await user.click(screen.getByRole("checkbox", { name: "Terms" }));
    expect(new FormData(form).has("terms")).toBe(false);
  });

  it("forwards required to the native form input", async () => {
    const user = userEvent.setup();
    render(
      <form aria-label="Agreement">
        <Checkbox name="terms" required aria-label="Terms" />
      </form>,
    );

    const form = screen.getByRole<HTMLFormElement>("form", {
      name: "Agreement",
    });
    const input = form.querySelector('input[name="terms"]');
    expect(input).toBeRequired();
    expect(input).toBeInvalid();
    expect(screen.getByRole("checkbox", { name: "Terms" })).toHaveAttribute(
      "aria-required",
      "true",
    );

    await user.click(screen.getByRole("checkbox", { name: "Terms" }));
    expect(input).toBeValid();
  });

  it("forwards standard ARIA attributes and preserves its ref", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <>
        <p id="terms-help">You must accept the terms.</p>
        <Checkbox
          ref={ref}
          ariaLabel="Legacy label"
          aria-label="Terms"
          aria-describedby="terms-help"
          aria-invalid="true"
        />
      </>,
    );

    const checkbox = screen.getByRole("checkbox", { name: "Terms" });
    expect(checkbox).toHaveAccessibleDescription("You must accept the terms.");
    expect(checkbox).toHaveAttribute("aria-invalid", "true");
    expect(ref.current).toBe(checkbox);
  });
});
