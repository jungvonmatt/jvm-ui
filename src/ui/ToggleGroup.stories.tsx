import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { List, LayoutGrid } from "lucide-react";
import { ToggleGroup } from "./ToggleGroup";

const meta = {
  title: "Primitives/ToggleGroup",
  component: ToggleGroup,
  tags: ["autodocs"],
  args: {
    items: [],
    value: "",
    onValueChange: () => {},
  },
} satisfies Meta<typeof ToggleGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Text: Story = {
  render: () => {
    const [value, setValue] = useState("day");
    return (
      <ToggleGroup
        aria-label="Range"
        value={value}
        onValueChange={setValue}
        items={[
          { value: "day", label: "Day" },
          { value: "week", label: "Week" },
          { value: "month", label: "Month" },
        ]}
      />
    );
  },
};

export const Icons: Story = {
  render: () => {
    const [value, setValue] = useState("list");
    return (
      <ToggleGroup
        aria-label="View"
        value={value}
        onValueChange={setValue}
        items={[
          { value: "list", label: "List", icon: <List className="h-4 w-4" /> },
          {
            value: "grid",
            label: "Grid",
            icon: <LayoutGrid className="h-4 w-4" />,
          },
        ]}
      />
    );
  },
};
