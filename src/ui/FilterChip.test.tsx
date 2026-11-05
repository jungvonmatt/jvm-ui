// @vitest-environment happy-dom
import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { FilterChip } from "./FilterChip";

describe("FilterChip", () => {
  it("renders a compact chip with a named remove button", async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    const ref = createRef<HTMLSpanElement>();
    const { container } = render(
      <FilterChip
        ref={ref}
        label="Client"
        value="Example GmbH"
        onRemove={onRemove}
      />,
    );

    const chip = container.querySelector("span");
    const removeButton = screen.getByRole("button", {
      name: "Remove filter: Client Example GmbH",
    });
    expect(ref.current).toBe(chip);
    expect(chip).toHaveClass("h-7", "bg-surface-soft");
    expect(screen.getByText("Client")).toBeInTheDocument();
    expect(screen.getByText("Example GmbH")).toBeInTheDocument();
    expect(removeButton).toHaveAttribute("type", "button");
    expect(removeButton.className).toContain("focus-visible:outline-2");

    await user.tab();
    expect(removeButton).toHaveFocus();
    await user.click(removeButton);
    expect(onRemove).toHaveBeenCalledOnce();
    expect((await axe(container)).violations).toEqual([]);
  });

  it("supports link-based removal and a custom accessible name", () => {
    render(
      <FilterChip
        label="Status"
        value="Draft"
        removeHref="/offers?status=all"
        removeLabel="Remove the Draft status filter"
      />,
    );

    expect(
      screen.getByRole("link", { name: "Remove the Draft status filter" }),
    ).toHaveAttribute("href", "/offers?status=all");
  });
});
