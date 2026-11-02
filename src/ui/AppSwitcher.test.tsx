import { createRef } from "react";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { AppSwitcher } from "./AppSwitcher";

const items = [
  { href: "https://offers.example.com", label: "Offers", icon: <svg data-testid="offers-icon" /> },
  { href: "https://assets.example.com", label: "Assets" },
  { href: "https://projects.example.com", label: "Projects" },
  { href: "https://people.example.com", label: "People" },
];

describe("AppSwitcher", () => {
  it("renders a nine-dot trigger and forwards button props and ref", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <AppSwitcher
        ref={ref}
        items={items}
        aria-label="Switch apps"
        id="apps"
        className="custom-trigger"
      />,
    );

    const trigger = screen.getByRole("button", { name: "Switch apps" });
    expect(ref.current).toBe(trigger);
    expect(trigger).toHaveAttribute("id", "apps");
    expect(trigger).toHaveAttribute("type", "button");
    expect(trigger).toHaveAttribute("aria-haspopup", "menu");
    expect(trigger).toHaveClass("custom-trigger", "min-h-11", "min-w-11");
    expect(trigger.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(trigger.querySelectorAll("circle")).toHaveLength(9);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("opens a grid of app links in new tabs with decorative icons and initial fallbacks", async () => {
    const user = userEvent.setup();
    render(<AppSwitcher items={items} aria-label="Switch apps" />);

    await user.click(screen.getByRole("button", { name: "Switch apps" }));
    const menu = await screen.findByRole("menu", { name: "Switch apps" });
    expect(menu).toHaveClass("grid", "grid-cols-3", "overflow-y-auto", "shadow-none");
    for (const item of items) {
      const link = within(menu).getByRole("menuitem", {
        name: `${item.label} Opens in a new tab`,
      });
      expect(link.tagName).toBe("A");
      expect(link).toHaveAttribute("href", item.href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
    expect(screen.getByTestId("offers-icon").parentElement).toHaveAttribute("aria-hidden", "true");
    expect(within(menu).getByText("A")).toHaveAttribute("aria-hidden", "true");
  });

  it("opens by keyboard, navigates across the visual rows, and restores focus on Escape", async () => {
    const user = userEvent.setup();
    render(<AppSwitcher items={items} aria-label="Switch apps" />);
    const trigger = screen.getByRole("button", { name: "Switch apps" });
    await user.tab();
    expect(trigger).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    const menu = await screen.findByRole("menu");
    const links = within(menu).getAllByRole("menuitem");
    await waitFor(() => expect(links[0]).toHaveFocus());
    await user.keyboard("{End}");
    expect(links[3]).toHaveFocus();
    await user.keyboard("{ArrowUp}");
    expect(links[2]).toHaveFocus();
    await user.keyboard("a");
    await waitFor(() => expect(links[1]).toHaveFocus());
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("forwards trigger events", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<AppSwitcher items={items} aria-label="Switch apps" onClick={onClick} />);
    await user.click(screen.getByRole("button", { name: "Switch apps" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(await screen.findByRole("menu")).toBeInTheDocument();
  });

  it("closes when clicking outside", async () => {
    const user = userEvent.setup();
    render(
      <>
        <AppSwitcher items={items} aria-label="Switch apps" />
        <button>Outside</button>
      </>,
    );
    await user.click(screen.getByRole("button", { name: "Switch apps" }));
    expect(await screen.findByRole("menu")).toBeInTheDocument();
    fireEvent.pointerDown(screen.getByText("Outside"));
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
  });

  it("supports translated labels and a disabled trigger", async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <AppSwitcher items={items} aria-label="Apps wechseln" newTabLabel="In neuem Tab öffnen" disabled />,
    );
    const trigger = screen.getByRole("button", { name: "Apps wechseln" });
    expect(trigger).toBeDisabled();
    await user.click(trigger);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    rerender(
      <AppSwitcher items={items} aria-label="Apps wechseln" newTabLabel="In neuem Tab öffnen" />,
    );
    await user.click(trigger);
    expect(await screen.findByRole("menuitem", { name: "Offers In neuem Tab öffnen" })).toBeInTheDocument();
  });

  it("omits the switcher when no apps are available", () => {
    const { container } = render(<AppSwitcher items={[]} aria-label="Switch apps" />);
    expect(container).toBeEmptyDOMElement();
  });

  it("has no detectable accessibility violations when closed or open", async () => {
    const user = userEvent.setup();
    const { container } = render(<AppSwitcher items={items} aria-label="Switch apps" />);
    expect((await axe(container)).violations).toEqual([]);
    await user.click(screen.getByRole("button", { name: "Switch apps" }));
    expect((await axe(await screen.findByRole("menu"))).violations).toEqual([]);
  });
});
