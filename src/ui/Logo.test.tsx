// @vitest-environment happy-dom
import { createRef } from "react";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Logo } from "./Logo";

describe("Logo", () => {
  it("renders the wordmark by default and forwards SVG attributes and refs", () => {
    const ref = createRef<SVGSVGElement>();
    const { container } = render(
      <Logo ref={ref} data-testid="logo" width={320} />,
    );
    const logo = container.querySelector("svg");

    expect(logo).toBe(ref.current);
    expect(logo).toHaveAttribute("viewBox", "0 0 1417.32 283.46");
    expect(logo).toHaveAttribute("width", "320");
  });

  it("renders the horse mark when selected", () => {
    const { container } = render(<Logo variant="horse" />);
    const logo = container.querySelector("svg");

    expect(logo).toHaveAttribute("viewBox", "0 0 43 72");
    expect(logo).toHaveAttribute("width", "43");
    expect(logo).toHaveAttribute("height", "72");
  });
});
