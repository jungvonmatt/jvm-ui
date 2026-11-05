// @vitest-environment happy-dom
import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FilterBar } from "./FilterBar";

describe("FilterBar", () => {
  it("lays out start, end, and optional active filters", () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <FilterBar
        ref={ref}
        id="offer-filters"
        start={<button type="button">Search</button>}
        end={<button type="button">Sort</button>}
        filters={<span>Client: Example GmbH</span>}
      />,
    );

    const root = container.firstElementChild;
    expect(ref.current).toBe(root);
    expect(root).toHaveAttribute("id", "offer-filters");
    expect(root).toHaveClass("flex", "flex-col", "gap-3");
    expect(screen.getByRole("button", { name: "Search" })).toBeInTheDocument();
    const sortButton = screen.getByRole("button", { name: "Sort" });
    expect(sortButton).toBeInTheDocument();
    expect(sortButton.parentElement).toHaveClass("ms-auto");
    expect(screen.getByText("Client: Example GmbH").parentElement).toHaveClass(
      "border-t",
      "border-hairline",
    );
  });

  it("omits the active-filter row when filters are not provided", () => {
    const { container } = render(<FilterBar start="Search" />);

    expect(container.firstElementChild?.children).toHaveLength(1);
  });
});
