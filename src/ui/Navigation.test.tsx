import { createRef } from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { Navigation } from "./Navigation";

const items = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/ui", label: "UI" },
] as const;

describe("Navigation", () => {
  it.each([
    ["/", "Home"],
    ["/dashboard", "Dashboard"],
    ["/dashboard/settings", "Dashboard"],
    ["/dashboard/", "Dashboard"],
    ["/ui", "UI"],
    ["/ui/buttons", "UI"],
    ["/dashboard-other", undefined],
    ["/profile", undefined],
  ])("matches route boundaries for %s", (pathname, activeLabel) => {
    render(
      <Navigation
        items={items}
        pathname={pathname}
        aria-label="Main navigation"
      />,
    );

    const navigation = screen.getByRole("navigation", {
      name: "Main navigation",
    });
    for (const { href, label } of items) {
      const link = within(navigation).getByRole("link", { name: label });
      expect(link).toHaveAttribute("href", href);
      if (label === activeLabel) {
        expect(link).toHaveAttribute("aria-current", "page");
        expect(link).toHaveClass("underline", "opacity-100");
      } else {
        expect(link).not.toHaveAttribute("aria-current");
        expect(link).toHaveClass("opacity-70", "hover:opacity-100");
      }
    }
  });

  it("updates active styles when the app supplies a new pathname", () => {
    const { rerender } = render(
      <Navigation items={items} pathname="/dashboard" aria-label="Navigation" />,
    );

    rerender(
      <Navigation items={items} pathname="/ui" aria-label="Navigation" />,
    );

    expect(screen.getByRole("link", { name: "UI" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Dashboard" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("passes href, label, styles, and active state to a custom link renderer", () => {
    render(
      <Navigation
        items={items}
        pathname="/dashboard"
        aria-label="Navigation"
        renderLink={(props) => <a {...props} data-router-link />}
      />,
    );

    for (const { href, label } of items) {
      const link = screen.getByRole("link", { name: label });
      expect(link).toHaveAttribute("href", href);
      expect(link).toHaveAttribute("data-router-link");
      expect(link).toHaveClass("min-h-11", "focus-visible:outline-focus");
    }
    expect(screen.getByRole("link", { name: "Dashboard" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "UI" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("forwards native navigation props and its ref", () => {
    const ref = createRef<HTMLElement>();
    render(
      <Navigation
        ref={ref}
        id="primary-navigation"
        className="custom-navigation"
        items={items}
        pathname="/"
        aria-label="Hauptnavigation"
      />,
    );

    const navigation = screen.getByRole("navigation", {
      name: "Hauptnavigation",
    });
    expect(ref.current).toBe(navigation);
    expect(navigation.tagName).toBe("NAV");
    expect(navigation).toHaveAttribute("id", "primary-navigation");
    expect(navigation).toHaveClass("custom-navigation", "gap-6");
  });

  it("preserves native keyboard navigation through the links", async () => {
    const user = userEvent.setup();
    render(
      <Navigation items={items} pathname="/" aria-label="Navigation" />,
    );

    for (const { label } of items) {
      await user.tab();
      expect(screen.getByRole("link", { name: label })).toHaveFocus();
    }
  });

  it("has no detectable accessibility violations", async () => {
    const { container } = render(
      <Navigation items={items} pathname="/dashboard" aria-label="Navigation" />,
    );

    expect((await axe(container)).violations).toEqual([]);
  });
});
