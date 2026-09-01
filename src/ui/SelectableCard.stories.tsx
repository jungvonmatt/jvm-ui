import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Anchor } from "lucide-react";
import { SelectableCard } from "./SelectableCard";

const meta = {
  title: "Primitives/SelectableCard",
  component: SelectableCard,
  tags: ["autodocs"],
  args: {
    label: "Navigator",
    description: "Plots the course and keeps the crew on track.",
    selected: false,
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SelectableCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unselected: Story = { args: { selected: false } };
export const Selected: Story = { args: { selected: true } };
export const WithIcon: Story = {
  args: { selected: false, icon: <Anchor className="h-5 w-5" aria-hidden /> },
};

export const Compact: Story = {
  args: {
    density: "compact",
    selected: true,
    icon: <Anchor className="h-4 w-4" aria-hidden />,
  },
};

export const Interactive: Story = {
  render: () => {
    const options = ["Captain", "Navigator", "Engineer"];
    const [picked, setPicked] = useState("Navigator");
    return (
      <div style={{ display: "grid", gap: "0.75rem", maxWidth: 360 }}>
        {options.map((o) => (
          <SelectableCard
            key={o}
            label={o}
            selected={picked === o}
            onClick={() => setPicked(o)}
          />
        ))}
      </div>
    );
  },
};
