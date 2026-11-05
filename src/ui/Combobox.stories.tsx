import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "./Button";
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

const clients: ComboboxOption[] = [
  { value: "acme", label: "Acme GmbH", group: "Recent" },
  { value: "example", label: "Example AG", group: "Recent" },
  ...[
    "Globex",
    "Hooli",
    "Initech",
    "Massive Dynamic",
    "Stark Industries",
    "Umbrella",
    "Vandelay Industries",
    "Wayne Enterprises",
  ].map((label) => ({
    value: label.toLowerCase().replace(/\s+/g, "-"),
    label,
    group: "All clients",
  })),
];

const meta = {
  title: "Primitives/Combobox",
  component: Combobox,
  tags: ["autodocs"],
  args: {
    options: clients,
    "aria-label": "Client",
    placeholder: "Choose client",
    searchPlaceholder: "Search clients",
    emptyMessage: "No clients found.",
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 280 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = useState("globex");
    return <Combobox {...args} value={value} onValueChange={setValue} />;
  },
};

export const InField: Story = {
  args: { "aria-label": undefined },
  render: (args) => (
    <Field label="Client" hint="Type to filter the list.">
      <Combobox {...args} />
    </Field>
  ),
};

export const LargeList: Story = {
  args: {
    options: Array.from({ length: 2000 }, (_, i) => ({
      value: `client-${i + 1}`,
      label: `Client ${i + 1}`,
    })),
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "acme" },
};

export const InsideDropdownMenu: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    const [client, setClient] = useState<string>();
    return (
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary">
            {client ? `Client: ${client}` : "Filter"}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="py-0">
          <Command label="Filter by client">
            <CommandInput placeholder="Client…" autoFocus />
            <CommandList>
              <CommandEmpty>No clients found.</CommandEmpty>
              {["Recent", "All clients"].map((group) => (
                <CommandGroup key={group} heading={group}>
                  {clients
                    .filter((c) => c.group === group)
                    .map((c) => (
                      <CommandItem
                        key={c.value}
                        value={c.label}
                        onSelect={(label) => {
                          setClient(label);
                          setOpen(false);
                        }}
                      >
                        {c.label}
                      </CommandItem>
                    ))}
                </CommandGroup>
              ))}
            </CommandList>
          </Command>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
};
