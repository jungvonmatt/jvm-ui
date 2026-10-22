import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Checkbox } from "./Checkbox";
import { Field } from "./Field";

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

describe("Checkbox with Field", () => {
  it("associates the generated label, hint, and error and supports label activation", async () => {
    const user = userEvent.setup();
    render(
      <Field label="Accept terms" hint="Read them first." error="Required">
        <Checkbox />
      </Field>,
    );

    const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });
    expect(checkbox.id).not.toBe("");
    expect(screen.getByLabelText("Accept terms")).toBe(checkbox);
    expect(checkbox).toHaveAccessibleDescription("Read them first. Required");
    expect(checkbox).toHaveAttribute("aria-invalid", "true");

    await user.click(screen.getByText("Accept terms"));
    expect(checkbox).toBeChecked();
    await user.click(screen.getByText("Accept terms"));
    expect(checkbox).not.toBeChecked();
  });

  it("preserves explicit IDs and invalid state and appends explicit descriptions", () => {
    render(
      <Field
        htmlFor="terms"
        label="Accept terms"
        hint="Read them first."
        error="Required"
      >
        <Checkbox id="terms" aria-describedby="extra-help" aria-invalid={false} />
        <span id="extra-help">Contact us with questions.</span>
      </Field>,
    );

    const checkbox = screen.getByLabelText("Accept terms");
    expect(checkbox).toHaveAttribute("id", "terms");
    expect(checkbox).toHaveAttribute("aria-invalid", "false");
    expect(checkbox).toHaveAccessibleDescription(
      "Read them first. Required Contact us with questions.",
    );
  });

  it("keeps field associations distinct and clears invalid state when an error is removed", () => {
    function Fields({ error }: { error?: string }) {
      return (
        <>
          <Field label="Accept terms" hint="Required agreement." error={error}>
            <Checkbox />
          </Field>
          <Field label="Subscribe" hint="Optional updates.">
            <Checkbox />
          </Field>
        </>
      );
    }

    const { rerender } = render(<Fields error="Accept to continue." />);
    const terms = screen.getByLabelText("Accept terms");
    const subscribe = screen.getByLabelText("Subscribe");
    const termsId = terms.id;
    expect(termsId).not.toBe(subscribe.id);
    expect(terms).toHaveAccessibleDescription(
      "Required agreement. Accept to continue.",
    );
    expect(subscribe).toHaveAccessibleDescription("Optional updates.");
    expect(subscribe).not.toHaveAttribute("aria-invalid");

    rerender(<Fields />);
    expect(terms).toHaveAttribute("id", termsId);
    expect(terms).toHaveAccessibleDescription("Required agreement.");
    expect(terms).not.toHaveAttribute("aria-invalid");
  });

  it("keeps controlled state owned by the consumer and forwards its ref", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const ref = createRef<HTMLButtonElement>();
    const { rerender } = render(
      <Field label="Accept terms">
        <Checkbox ref={ref} checked={false} onCheckedChange={onCheckedChange} />
      </Field>,
    );

    const checkbox = screen.getByLabelText("Accept terms");
    expect(ref.current).toBe(checkbox);
    await user.click(screen.getByText("Accept terms"));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(checkbox).not.toBeChecked();

    rerender(
      <Field label="Accept terms">
        <Checkbox ref={ref} checked onCheckedChange={onCheckedChange} />
      </Field>,
    );
    expect(checkbox).toBeChecked();
    await user.click(screen.getByText("Accept terms"));
    expect(onCheckedChange).toHaveBeenLastCalledWith(false);
    expect(checkbox).toBeChecked();
  });

  it("preserves uncontrolled default state, form values, and disabled behavior", async () => {
    const user = userEvent.setup();
    render(
      <form aria-label="Preferences">
        <Field label="Subscribe">
          <Checkbox name="subscribe" value="yes" defaultChecked />
        </Field>
        <Field label="Locked option">
          <Checkbox disabled />
        </Field>
      </form>,
    );

    const form = screen.getByRole<HTMLFormElement>("form", {
      name: "Preferences",
    });
    expect(new FormData(form).get("subscribe")).toBe("yes");
    await user.click(screen.getByText("Subscribe"));
    expect(new FormData(form).has("subscribe")).toBe(false);
    await user.click(screen.getByText("Locked option"));
    expect(screen.getByLabelText("Locked option")).toBeDisabled();
    expect(screen.getByLabelText("Locked option")).not.toBeChecked();
  });

  it("still supports standalone wrapping labels without field associations", async () => {
    const user = userEvent.setup();
    render(
      <label>
        <Checkbox defaultChecked />
        Subscribe
      </label>,
    );

    const checkbox = screen.getByRole("checkbox", { name: "Subscribe" });
    expect(checkbox).toBeChecked();
    expect(checkbox).not.toHaveAttribute("aria-describedby");
    expect(checkbox).not.toHaveAttribute("aria-invalid");
    await user.click(screen.getByText("Subscribe"));
    expect(checkbox).not.toBeChecked();
  });
});
