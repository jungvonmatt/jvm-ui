// @vitest-environment happy-dom
import { createRef } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { Field } from "./Field";
import { Input } from "./Input";
import { HelpTooltip } from "../index";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./Tooltip";

function FormExample() {
  return (
    <TooltipProvider delayDuration={0}>
      <form aria-label="Project settings">
        <Field
          label="Project name"
          hint="Required"
          labelAccessory={
            <HelpTooltip label="About project names">
              Use the name your team recognises.
            </HelpTooltip>
          }
        >
          <Input required />
        </Field>
      </form>
    </TooltipProvider>
  );
}

describe("Tooltip", () => {
  it("provides reusable help with trigger overrides, content props, and a button ref without submitting", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event) => event.preventDefault());
    const ref = createRef<HTMLButtonElement>();
    render(
      <TooltipProvider delayDuration={0}>
        <form onSubmit={onSubmit}>
          <HelpTooltip
            ref={ref}
            label="About visibility"
            className="size-8 custom-help"
            contentProps={{ side: "right", className: "custom-content" }}
          >
            <strong>Private</strong> means only you can view.
          </HelpTooltip>
        </form>
      </TooltipProvider>,
    );

    const trigger = screen.getByRole("button", { name: "About visibility" });
    expect(ref.current).toBe(trigger);
    expect(trigger).toHaveClass("size-8", "shrink-0", "custom-help");
    expect(trigger).not.toHaveClass("size-7");
    expect(trigger).toHaveAttribute("type", "button");
    await user.tab();
    const tooltip = await screen.findByRole("tooltip");
    expect(tooltip).toHaveClass("custom-content");
    expect(tooltip).toHaveAttribute("data-side", "right");
    expect(tooltip).toHaveTextContent("Private means only you can view.");
    await user.click(trigger);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("opens on hover and closes after the pointer leaves", async () => {
    const user = userEvent.setup();
    render(<FormExample />);
    const trigger = screen.getByRole("button", { name: "About project names" });

    await user.hover(trigger);
    expect(await screen.findByRole("tooltip")).toHaveTextContent(
      "Use the name your team recognises.",
    );
    expect(trigger).toHaveAttribute(
      "aria-describedby",
      screen.getByRole("tooltip").id,
    );
    await user.unhover(trigger);
    fireEvent.pointerMove(document.body, { clientX: 500, clientY: 500 });
    await waitFor(() =>
      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument(),
    );
  });

  it("opens on keyboard focus and closes with Escape without moving focus", async () => {
    const user = userEvent.setup();
    render(<FormExample />);

    await user.tab();
    const trigger = screen.getByRole("button", { name: "About project names" });
    expect(trigger).toHaveFocus();
    expect(await screen.findByRole("tooltip")).toBeVisible();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("textbox", { name: "Project name" })).toHaveFocus();
  });

  it("supports controlled state, custom triggers, content props, classes and refs", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <TooltipProvider>
        <Tooltip open onOpenChange={onOpenChange}>
          <TooltipTrigger asChild>
            <button type="button">Help</button>
          </TooltipTrigger>
          <TooltipContent
            ref={ref}
            className="custom-tooltip"
            side="right"
            sideOffset={10}
          >
            More information
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );

    expect(ref.current).toHaveClass("custom-tooltip", "bg-ink", "text-canvas");
    expect(ref.current).toHaveAttribute("data-side", "right");
    expect(container.contains(ref.current)).toBe(false);
    await user.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("keeps field labelling and hint associations intact with no accessibility violations", async () => {
    const user = userEvent.setup();
    render(<FormExample />);
    const input = screen.getByRole("textbox", { name: "Project name" });
    expect(input).toHaveAccessibleDescription("Required");
    const trigger = screen.getByRole("button", { name: "About project names" });
    expect(trigger.closest("label")).toBeNull();
    await user.tab();
    const tooltip = await screen.findByRole("tooltip");
    expect((await axe(screen.getByRole("form"))).violations).toEqual([]);
    expect((await axe(tooltip)).violations).toEqual([]);
  });
});
