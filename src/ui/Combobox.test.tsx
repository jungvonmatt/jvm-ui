import { createRef, useState } from "react";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { Combobox, type ComboboxOption } from "./Combobox";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./Command";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "./DropdownMenu";
import { Field } from "./Field";

const options: ComboboxOption[] = [
  { value: "c1", label: "Acme GmbH", group: "Recent" },
  { value: "c2", label: "Example AG", group: "Recent", keywords: ["EX"] },
  { value: "c3", label: "Globex", group: "All clients" },
  { value: "c4", label: "Initech", group: "All clients", disabled: true },
];

describe("Combobox", () => {
  it("renders a combobox trigger with placeholder and forwards ref", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Combobox
        ref={ref}
        options={options}
        aria-label="Client"
        placeholder="Choose client"
      />,
    );

    const trigger = screen.getByRole("combobox", { name: "Client" });
    expect(ref.current).toBe(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveTextContent("Choose client");
  });

  it("filters by label and keywords, groups options and shows the empty message", async () => {
    const user = userEvent.setup();
    render(
      <Combobox
        options={options}
        aria-label="Client"
        searchPlaceholder="Search clients"
        emptyMessage="No clients"
      />,
    );

    await user.click(screen.getByRole("combobox", { name: "Client" }));
    const search = await screen.findByRole("combobox", {
      name: "Search clients",
    });
    expect(search).toHaveFocus();
    expect(screen.getByText("Recent")).toBeInTheDocument();
    expect(screen.getByText("All clients")).toBeInTheDocument();
    expect(screen.getAllByRole("option")).toHaveLength(4);

    await user.type(search, "glo");
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual([
      "Globex",
    ]);

    await user.clear(search);
    await user.type(search, "ex");
    expect(screen.getByRole("option", { name: "Example AG" })).toBeVisible();

    await user.clear(search);
    await user.type(search, "c1");
    expect(screen.queryByRole("option")).not.toBeInTheDocument();
    expect(screen.getByText("No clients")).toBeInTheDocument();
  });

  it("selects with arrow keys and Enter, then closes and restores focus", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Combobox
        options={options}
        aria-label="Client"
        onValueChange={onValueChange}
      />,
    );

    const trigger = screen.getByRole("combobox", { name: "Client" });
    await user.click(trigger);
    await screen.findByRole("listbox");
    await user.keyboard("{ArrowDown}{Enter}");

    expect(onValueChange).toHaveBeenCalledWith("c2");
    await waitFor(() =>
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument(),
    );
    expect(trigger).toHaveTextContent("Example AG");
    expect(trigger).toHaveFocus();
  });

  it("skips disabled options and marks the selected option", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Combobox
        options={options}
        defaultValue="c3"
        aria-label="Client"
        onValueChange={onValueChange}
      />,
    );

    await user.click(screen.getByRole("combobox", { name: "Client" }));
    const selected = await screen.findByRole("option", { name: "Globex" });
    expect(selected).toHaveAttribute("data-checked", "true");
    expect(selected).toHaveAttribute("aria-selected", "true");

    const disabled = screen.getByRole("option", { name: "Initech" });
    expect(disabled).toHaveAttribute("aria-disabled", "true");
    await user.click(disabled);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("supports controlled values", async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [value, setValue] = useState("c1");
      return (
        <>
          <Combobox
            options={options}
            value={value}
            onValueChange={setValue}
            aria-label="Client"
          />
          <output>{value}</output>
        </>
      );
    }
    render(<Controlled />);

    const trigger = screen.getByRole("combobox", { name: "Client" });
    expect(trigger).toHaveTextContent("Acme GmbH");
    await user.click(trigger);
    await user.click(await screen.findByRole("option", { name: "Globex" }));
    expect(screen.getByRole("status")).toHaveTextContent("c3");
    expect(trigger).toHaveTextContent("Globex");
  });

  it("submits the value through a named hidden input", async () => {
    render(
      <form aria-label="Filters">
        <Combobox
          options={options}
          name="client"
          defaultValue="c2"
          aria-label="Client"
        />
      </form>,
    );

    const form = screen.getByRole<HTMLFormElement>("form", { name: "Filters" });
    expect([...new FormData(form).entries()]).toEqual([["client", "c2"]]);
  });

  it("can be disabled", () => {
    render(<Combobox options={options} aria-label="Client" disabled />);
    expect(screen.getByRole("combobox", { name: "Client" })).toBeDisabled();
  });

  it("connects to Field label, hint and error", async () => {
    const { container } = render(
      <Field label="Client" hint="Pick one" error="Required">
        <Combobox options={options} />
      </Field>,
    );

    const trigger = screen.getByRole("combobox", { name: "Client" });
    expect(trigger).toHaveAttribute("aria-invalid", "true");
    expect(trigger).toHaveAccessibleDescription(/Pick one/);
    expect((await axe(container)).violations).toEqual([]);

    await userEvent.setup().click(trigger);
    expect(
      (await axe(await screen.findByRole("dialog"))).violations,
    ).toEqual([]);
  });
});

describe("Command", () => {
  it("filters, navigates and selects inside a dropdown menu", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Filter</DropdownMenuTrigger>
        <DropdownMenuContent>
          <Command label="Filter clients">
            <CommandInput autoFocus />
            <CommandList>
              <CommandEmpty>No clients</CommandEmpty>
              <CommandGroup heading="Clients">
                <CommandItem onSelect={onSelect}>Acme GmbH</CommandItem>
                <CommandItem onSelect={onSelect}>Globex</CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    await user.click(screen.getByRole("button", { name: "Filter" }));
    const menu = await screen.findByRole("menu");
    const input = within(menu).getByRole("combobox", {
      name: "Filter clients",
    });
    expect(input).toHaveFocus();
    await user.keyboard("{ArrowDown}{Enter}");
    expect(onSelect).toHaveBeenLastCalledWith("Globex");
    expect(input).toHaveFocus();

    await user.type(input, "acm");
    expect(input).toHaveValue("acm");
    expect(within(menu).getAllByRole("option")).toHaveLength(1);

    await user.keyboard("{Enter}");
    expect(onSelect).toHaveBeenLastCalledWith("Acme GmbH");

    await user.clear(input);
    await user.type(input, "zzz");
    expect(within(menu).getByText("No clients")).toBeInTheDocument();
  });
});
