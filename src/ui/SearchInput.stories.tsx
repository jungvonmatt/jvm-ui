import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { SearchInput } from "./SearchInput";

const meta = {
  title: "Primitives/SearchInput",
  component: SearchInput,
  tags: ["autodocs"],
  args: {
    "aria-label": "Search offers",
    placeholder: "PSP number, Project, Client",
    value: "",
    onValueChange: () => {},
    shortcut: "/",
    clearable: true,
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 420 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SearchInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value ?? "");
    return <SearchInput {...args} value={value} onValueChange={setValue} />;
  },
};

export const WithInitialValue: Story = {
  args: { value: "Brand launch" },
  render: (args) => {
    const [value, setValue] = useState(args.value ?? "");
    return <SearchInput {...args} value={value} onValueChange={setValue} />;
  },
};

export const WithoutShortcut: Story = {
  args: { shortcut: undefined },
  render: (args) => {
    const [value, setValue] = useState(args.value ?? "");
    return <SearchInput {...args} value={value} onValueChange={setValue} />;
  },
};
