import { createRef } from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import {
  RadioGroup,
  RadioGroupItem,
  type RadioGroupProps,
} from "./RadioGroup";

function Options(props: RadioGroupProps) {
  return (
    <RadioGroup aria-label="Visibility" {...props}>
      <label>
        <RadioGroupItem value="private" />
        Private
      </label>
      <label>
        <RadioGroupItem value="restricted" disabled />
        Restricted
      </label>
      <label>
        <RadioGroupItem value="public" />
        Public
      </label>
    </RadioGroup>
  );
}

describe("RadioGroup", () => {
  it("supports uncontrolled selection and label activation without clearing the selection", async () => {
    const user = userEvent.setup();
    render(<Options defaultValue="private" />);

    const privateRadio = screen.getByRole("radio", { name: "Private" });
    const publicRadio = screen.getByRole("radio", { name: "Public" });
    expect(privateRadio).toBeChecked();
    expect(publicRadio).not.toBeChecked();

    await user.click(screen.getByText("Public"));
    expect(publicRadio).toBeChecked();
    expect(privateRadio).not.toBeChecked();
    await user.click(publicRadio);
    expect(publicRadio).toBeChecked();
  });

  it("keeps controlled state owned by the consumer", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <Options value="private" onValueChange={onValueChange} />,
    );

    await user.click(screen.getByRole("radio", { name: "Public" }));
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledWith("public");
    expect(screen.getByRole("radio", { name: "Private" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Public" })).not.toBeChecked();

    rerender(<Options value="public" onValueChange={onValueChange} />);
    expect(screen.getByRole("radio", { name: "Public" })).toBeChecked();
  });

  it("uses one tab stop and arrow keys to select, skip disabled items, and loop", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Options defaultValue="private" />
        <button>Continue</button>
      </>,
    );

    const privateRadio = screen.getByRole("radio", { name: "Private" });
    const publicRadio = screen.getByRole("radio", { name: "Public" });
    await user.tab();
    expect(privateRadio).toHaveFocus();

    // Radix moves focus asynchronously; keep the key held until focus settles.
    await user.keyboard("{ArrowDown>}");
    await waitFor(() => expect(publicRadio).toHaveFocus());
    expect(publicRadio).toBeChecked();
    await user.keyboard("{/ArrowDown}");

    await user.keyboard("{ArrowDown>}");
    await waitFor(() => expect(privateRadio).toHaveFocus());
    expect(privateRadio).toBeChecked();
    await user.keyboard("{/ArrowDown}");

    await user.tab();
    expect(screen.getByRole("button", { name: "Continue" })).toHaveFocus();
  });

  it("supports horizontal non-looping navigation", async () => {
    const user = userEvent.setup();
    render(
      <Options defaultValue="private" orientation="horizontal" loop={false} />,
    );

    const group = screen.getByRole("radiogroup");
    expect(group).toHaveAttribute("aria-orientation", "horizontal");
    await user.tab();
    await user.keyboard("{ArrowRight>}");
    const publicRadio = screen.getByRole("radio", { name: "Public" });
    await waitFor(() => expect(publicRadio).toHaveFocus());
    expect(publicRadio).toBeChecked();
    await user.keyboard("{/ArrowRight}");
    await user.keyboard("{ArrowRight}");
    expect(publicRadio).toHaveFocus();
  });

  it("starts unselected and selects the focused item with Space", async () => {
    const user = userEvent.setup();
    render(<Options />);
    const privateRadio = screen.getByRole("radio", { name: "Private" });
    expect(screen.getAllByRole("radio").every((radio) =>
      radio.getAttribute("aria-checked") === "false",
    )).toBe(true);

    await user.tab();
    expect(privateRadio).toHaveFocus();
    expect(privateRadio).not.toBeChecked();
    await user.keyboard(" ");
    expect(privateRadio).toBeChecked();
  });

  it("prevents selection of disabled items and disabled groups", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <Options defaultValue="private" onValueChange={onValueChange} />,
    );
    await user.click(screen.getByText("Restricted"));
    expect(screen.getByRole("radio", { name: "Restricted" })).toBeDisabled();
    expect(onValueChange).not.toHaveBeenCalled();

    rerender(<Options disabled onValueChange={onValueChange} />);
    for (const radio of screen.getAllByRole("radio")) {
      expect(radio).toBeDisabled();
    }
    await user.click(screen.getByText("Public"));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("forwards refs, native props, ARIA descriptions, and class overrides", () => {
    const groupRef = createRef<HTMLDivElement>();
    const itemRef = createRef<HTMLButtonElement>();
    render(
      <>
        <p id="visibility-label">Visibility</p>
        <p id="visibility-hint">Choose who can view this project.</p>
        <RadioGroup
          ref={groupRef}
          id="visibility"
          aria-labelledby="visibility-label"
          aria-describedby="visibility-hint"
          aria-invalid
          className="flex gap-4"
        >
          <RadioGroupItem
            ref={itemRef}
            id="private"
            value="private"
            className="h-6 w-6"
          />
          <label htmlFor="private">Private</label>
        </RadioGroup>
      </>,
    );

    const group = screen.getByRole("radiogroup", { name: "Visibility" });
    const radio = screen.getByRole("radio", { name: "Private" });
    expect(groupRef.current).toBe(group);
    expect(itemRef.current).toBe(radio);
    expect(group).toHaveAttribute("id", "visibility");
    expect(group).toHaveAccessibleDescription("Choose who can view this project.");
    expect(group).toHaveAttribute("aria-invalid", "true");
    expect(group).toHaveClass("flex", "gap-4");
    expect(group).not.toHaveClass("grid", "gap-3");
    expect(radio).toHaveClass("h-6", "w-6");
    expect(radio).not.toHaveClass("h-5", "w-5");
  });

  it("submits only the selected enabled value and forwards required state", async () => {
    const user = userEvent.setup();
    render(
      <form aria-label="Preferences">
        <Options name="visibility" defaultValue="private" required />
        <RadioGroup name="disabled" defaultValue="locked" disabled>
          <RadioGroupItem value="locked" aria-label="Locked" />
        </RadioGroup>
        <RadioGroup name="empty" aria-label="Empty">
          <RadioGroupItem value="unused" aria-label="Unused" />
        </RadioGroup>
      </form>,
    );

    const form = screen.getByRole<HTMLFormElement>("form", {
      name: "Preferences",
    });
    expect([...new FormData(form).entries()]).toEqual([["visibility", "private"]]);
    expect(screen.getByRole("radiogroup", { name: "Visibility" })).toHaveAttribute(
      "aria-required",
      "true",
    );
    for (const input of form.querySelectorAll('input[name="visibility"]')) {
      expect(input).toBeRequired();
    }

    await user.click(screen.getByText("Public"));
    expect([...new FormData(form).entries()]).toEqual([["visibility", "public"]]);
  });

  it("has no accessibility violations with named groups and items", async () => {
    const { container } = render(<Options defaultValue="private" />);
    expect((await axe(container)).violations).toEqual([]);
  });
});
