import type { Meta, StoryObj } from "@storybook/react-vite";
import { FilterChip } from "./FilterChip";

const meta = {
  title: "Primitives/FilterChip",
  component: FilterChip,
  tags: ["autodocs"],
  args: {
    label: "Client",
    value: "Example GmbH",
    onRemove: () => {},
  },
} satisfies Meta<typeof FilterChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LinkRemoval: Story = {
  args: {
    label: "Status",
    value: "Draft",
    onRemove: undefined,
    removeHref: "/offers?status=all",
    removeLabel: "Remove the Draft status filter",
  },
};
