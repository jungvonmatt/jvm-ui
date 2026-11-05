import { useState } from "react";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./DropdownMenu";

function SortMenu({ onChange }: { onChange?: (value: string) => void }) {
  const [sort, setSort] = useState("newest");
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>Sort</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel inset>Sort by</DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={sort}
          onValueChange={(value) => {
            setSort(value);
            onChange?.(value);
          }}
        >
          <DropdownMenuRadioItem value="newest">Newest</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="oldest">Oldest</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>Reset</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

describe("DropdownMenu selection items", () => {
  it("exposes radio state and updates the controlled value", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SortMenu onChange={onChange} />);

    await user.click(screen.getByRole("button", { name: "Sort" }));
    const menu = await screen.findByRole("menu");
    const newest = within(menu).getByRole("menuitemradio", { name: "Newest" });
    const oldest = within(menu).getByRole("menuitemradio", { name: "Oldest" });
    expect(newest).toHaveAttribute("aria-checked", "true");
    expect(oldest).toHaveAttribute("aria-checked", "false");
    expect(newest.querySelector("svg")).not.toBeNull();
    expect(oldest.querySelector("svg")).toBeNull();

    await user.click(oldest);
    expect(onChange).toHaveBeenCalledWith("oldest");
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument());

    await user.click(screen.getByRole("button", { name: "Sort" }));
    expect(
      await screen.findByRole("menuitemradio", { name: "Oldest" }),
    ).toHaveAttribute("aria-checked", "true");
  });

  it("aligns inset items and labels with selection items", async () => {
    const user = userEvent.setup();
    render(<SortMenu />);

    await user.click(screen.getByRole("button", { name: "Sort" }));
    const menu = await screen.findByRole("menu");
    expect(within(menu).getByRole("menuitemradio", { name: "Newest" })).toHaveClass("pl-8");
    expect(within(menu).getByRole("menuitem", { name: "Reset" })).toHaveClass("pl-8");
    expect(within(menu).getByText("Sort by")).toHaveClass("pl-8");
  });

  it("toggles checkbox items", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Columns</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuCheckboxItem checked onCheckedChange={onCheckedChange}>
            Status
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem checked={false}>Owner</DropdownMenuCheckboxItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    await user.click(screen.getByRole("button", { name: "Columns" }));
    const status = await screen.findByRole("menuitemcheckbox", { name: "Status" });
    expect(status).toHaveAttribute("aria-checked", "true");
    expect(
      screen.getByRole("menuitemcheckbox", { name: "Owner" }),
    ).toHaveAttribute("aria-checked", "false");

    await user.click(status);
    expect(onCheckedChange).toHaveBeenCalledWith(false);
  });

  it("opens a submenu with the keyboard", async () => {
    const user = userEvent.setup();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Filter</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Client</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuRadioGroup value="acme">
                <DropdownMenuRadioItem value="acme">Acme</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="globex">Globex</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    await user.tab();
    await user.keyboard("{ArrowDown}");
    const subTrigger = await screen.findByRole("menuitem", { name: "Client" });
    expect(subTrigger).toHaveAttribute("aria-haspopup", "menu");
    expect(subTrigger.querySelector("svg")).toHaveAttribute("aria-hidden", "true");

    await waitFor(() => expect(subTrigger).toHaveFocus());
    await user.keyboard("{ArrowRight}");
    const acme = await screen.findByRole("menuitemradio", { name: "Acme" });
    await waitFor(() => expect(acme).toHaveFocus());
    expect(acme).toHaveAttribute("aria-checked", "true");

    await user.keyboard("{ArrowLeft}");
    await waitFor(() =>
      expect(screen.queryByRole("menuitemradio", { name: "Acme" })).not.toBeInTheDocument(),
    );
    expect(subTrigger).toHaveFocus();
  });

  it("has no detectable accessibility violations when open", async () => {
    const user = userEvent.setup();
    render(<SortMenu />);

    await user.click(screen.getByRole("button", { name: "Sort" }));
    expect((await axe(await screen.findByRole("menu"))).violations).toEqual([]);
  });
});
