import { createRef } from "react";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { DropdownMenuItem, DropdownMenuSeparator } from "./DropdownMenu";
import { UserMenu } from "./UserMenu";

describe("UserMenu", () => {
  it.each([
    ["  Alex   Morgan Smith  ", "AM"],
    ["Alex", "A"],
    ["Élodie Müller", "ÉM"],
  ])("derives initials from %j", (displayName, initials) => {
    render(
      <UserMenu displayName={displayName} email="alex@example.com" aria-label="Account menu">
        <DropdownMenuItem>Profile</DropdownMenuItem>
      </UserMenu>,
    );

    const trigger = screen.getByRole("button", { name: "Account menu" });
    expect(within(trigger).getByText(initials)).toHaveAttribute("aria-hidden");
    expect(trigger).toHaveAttribute("type", "button");
    expect(trigger).toHaveAttribute("aria-haspopup", "menu");
  });

  it("uses a decorative user icon when the display name is blank", () => {
    render(
      <UserMenu displayName="  " email="alex@example.com" aria-label="Account menu">
        <DropdownMenuItem>Profile</DropdownMenuItem>
      </UserMenu>,
    );

    expect(
      screen.getByRole("button", { name: "Account menu" }).querySelector("svg"),
    ).toHaveAttribute("aria-hidden", "true");
  });

  it("opens with the keyboard, navigates items, and restores focus on Escape", async () => {
    const user = userEvent.setup();
    render(
      <UserMenu displayName="Alex Morgan" email="alex@example.com" aria-label="Account menu">
        <DropdownMenuItem asChild>
          <a href="/profile">Profile</a>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Sign out</DropdownMenuItem>
      </UserMenu>,
    );

    const trigger = screen.getByRole("button", { name: "Account menu" });
    await user.tab();
    expect(trigger).toHaveFocus();
    await user.keyboard("{ArrowDown}");

    const menu = await screen.findByRole("menu");
    expect(within(menu).getByText("Alex Morgan")).toBeInTheDocument();
    expect(within(menu).getByText("alex@example.com")).toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const profile = within(menu).getByRole("menuitem", { name: "Profile" });
    expect(profile).toHaveAttribute("href", "/profile");
    await waitFor(() => expect(profile).toHaveFocus());

    await user.keyboard("{ArrowDown}");
    expect(within(menu).getByRole("menuitem", { name: "Sign out" })).toHaveFocus();
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it("invokes an app-supplied action and closes the menu", async () => {
    const user = userEvent.setup();
    const onSignOut = vi.fn();
    render(
      <UserMenu displayName="Alex Morgan" email="alex@example.com" aria-label="Account menu">
        <DropdownMenuItem onSelect={onSignOut}>Sign out</DropdownMenuItem>
      </UserMenu>,
    );

    await user.click(screen.getByRole("button", { name: "Account menu" }));
    await user.click(await screen.findByRole("menuitem", { name: "Sign out" }));
    expect(onSignOut).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());
  });

  it("forwards trigger props and ref and respects disabled state", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLButtonElement>();
    render(
      <UserMenu
        ref={ref}
        id="account"
        className="custom-trigger"
        displayName="Alex Morgan"
        email="alex@example.com"
        aria-label="Kontomenü"
        disabled
      >
        <DropdownMenuItem>Profil</DropdownMenuItem>
      </UserMenu>,
    );

    const trigger = screen.getByRole("button", { name: "Kontomenü" });
    expect(ref.current).toBe(trigger);
    expect(trigger).toHaveAttribute("id", "account");
    expect(trigger).toHaveClass("custom-trigger");
    expect(trigger).toBeDisabled();
    await user.click(trigger);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("has no detectable accessibility violations when closed or open", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <UserMenu displayName="Alex Morgan" email="alex@example.com" aria-label="Account menu">
        <DropdownMenuItem>Profile</DropdownMenuItem>
      </UserMenu>,
    );

    expect((await axe(container)).violations).toEqual([]);
    await user.click(screen.getByRole("button", { name: "Account menu" }));
    expect((await axe(await screen.findByRole("menu"))).violations).toEqual([]);
  });
});
