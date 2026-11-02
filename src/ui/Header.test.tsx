import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { DropdownMenuItem } from "./DropdownMenu";
import { Header } from "./Header";
import { Navigation } from "./Navigation";
import { UserMenu } from "./UserMenu";

describe("Header", () => {
  it("renders branding and forwards native props, className, and its ref", () => {
    const ref = createRef<HTMLElement>();

    render(
      <Header
        ref={ref}
        productName="Offers"
        homeHref="/dashboard"
        id="app-header"
        className="custom-header"
        aria-label="Application"
      />,
    );

    const header = screen.getByRole("banner", { name: "Application" });
    expect(header.tagName).toBe("HEADER");
    expect(header).toHaveAttribute("id", "app-header");
    expect(header).toHaveClass("custom-header", "border-b", "bg-canvas");
    expect(ref.current).toBe(header);

    const brand = screen.getByRole("link", { name: "Jung von Matt — Offers" });
    expect(brand).toHaveAttribute("href", "/dashboard");
    expect(brand).toHaveTextContent("Offers");
    expect(brand).toHaveClass("min-h-11", "focus-visible:outline-focus");
    expect(brand.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("renders navigation and user menu slots with working account actions", async () => {
    const user = userEvent.setup();
    render(
      <Header
        productName="Offers"
        homeHref="/dashboard"
        navigation={
          <Navigation
            items={[{ href: "/dashboard", label: "Dashboard" }]}
            pathname="/dashboard/settings"
            aria-label="Main navigation"
          />
        }
        userMenu={
          <UserMenu
            displayName="Alex Morgan"
            email="alex@example.com"
            aria-label="Account menu"
          >
            <DropdownMenuItem>Sign out</DropdownMenuItem>
          </UserMenu>
        }
      />,
    );

    expect(screen.getByRole("navigation", { name: "Main navigation" }))
      .toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Dashboard" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await user.click(screen.getByRole("button", { name: "Account menu" }));
    expect(await screen.findByRole("menuitem", { name: "Sign out" }))
      .toBeInTheDocument();
  });

  it("supports custom brand labels and link renderers", () => {
    render(
      <Header
        productName="Offers"
        homeHref="/dashboard"
        brandLabel="Zur Startseite"
        renderBrandLink={(props) => <a {...props} data-router-link />}
      />,
    );

    const brand = screen.getByRole("link", { name: "Zur Startseite" });
    expect(brand).toHaveAttribute("href", "/dashboard");
    expect(brand).toHaveAttribute("data-router-link");
    expect(brand).toHaveClass("min-h-11");
    expect(brand).toHaveTextContent("Offers");
    expect(brand.querySelector("svg")).toBeInTheDocument();
  });

  it.each([false, true])("renders a working app switcher with user menu present: %s", async (withUserMenu) => {
    const user = userEvent.setup();
    render(
      <Header
        productName="Offers"
        homeHref="/"
        appSwitcher={{
          "aria-label": "Switch apps",
          items: [{ href: "https://assets.example.com", label: "Assets" }],
        }}
        userMenu={withUserMenu ? <button>Account menu</button> : undefined}
      />,
    );
    const trigger = screen.getByRole("button", { name: "Switch apps" });
    expect(trigger.parentElement).toHaveClass("ml-auto");
    if (withUserMenu) {
      expect(trigger.nextElementSibling).toBe(screen.getByRole("button", { name: "Account menu" }));
    }
    await user.click(trigger);
    expect(await screen.findByRole("menuitem", { name: /Assets/ }))
      .toHaveAttribute("target", "_blank");
  });

  it("omits the action wrapper and stray text for an empty app list", () => {
    render(
      <Header productName="Offers" homeHref="/" appSwitcher={{ items: [], "aria-label": "Switch apps" }} />,
    );
    const header = screen.getByRole("banner");
    expect(header.firstElementChild?.children).toHaveLength(1);
    expect(header).toHaveTextContent(/^Offers$/);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("omits empty slot wrappers", () => {
    render(<Header productName="Offers" homeHref="/dashboard" />);

    const header = screen.getByRole("banner");
    expect(header.firstElementChild?.children).toHaveLength(1);
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("supports custom branding without the JvM logo or accessible name", () => {
    render(
      <Header
        productName="Workspace"
        homeHref="/"
        brand={<span aria-hidden data-testid="custom-brand">Acme</span>}
        renderBrandLink={(props) => <a {...props} data-router-link />}
      />,
    );

    const brand = screen.getByRole("link", { name: "Workspace" });
    expect(brand).toHaveAttribute("data-router-link");
    expect(brand).toContainElement(screen.getByTestId("custom-brand"));
    expect(brand.querySelector("svg")).not.toBeInTheDocument();
    expect(brand).not.toHaveAttribute("brand");
  });

  it("supports product-only branding without a logo or divider", async () => {
    const { container } = render(
      <Header productName="Workspace" homeHref="/" brand={null} />,
    );

    const brand = screen.getByRole("link", { name: "Workspace" });
    expect(brand).toHaveTextContent("Workspace");
    expect(brand.children).toHaveLength(1);
    expect(brand.querySelector("svg")).not.toBeInTheDocument();
    expect((await axe(container)).violations).toEqual([]);
  });

  it("allows an explicit accessible name with custom branding", () => {
    render(
      <Header
        productName="Workspace"
        homeHref="/"
        brand={null}
        brandLabel="Acme home"
      />,
    );

    expect(screen.getByRole("link", { name: "Acme home" }))
      .toHaveTextContent("Workspace");
  });

  it("has no detectable accessibility violations", async () => {
    const { container } = render(
      <Header
        productName="Offers"
        homeHref="/dashboard"
        navigation={
          <Navigation
            items={[{ href: "/dashboard", label: "Dashboard" }]}
            pathname="/dashboard"
            aria-label="Main navigation"
          />
        }
      />,
    );

    expect((await axe(container)).violations).toEqual([]);
  });
});
