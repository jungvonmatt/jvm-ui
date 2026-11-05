import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import { FilterBar } from "./FilterBar";
import { FilterChip } from "./FilterChip";
import { SearchInput } from "./SearchInput";

const meta = {
  title: "Layout/FilterBar",
  component: FilterBar,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: {
    start: (
      <>
        <div className="w-64">
          <SearchInput
            aria-label="Search offers"
            placeholder="Search offers"
            value=""
            onValueChange={() => {}}
          />
        </div>
        <Button variant="secondary">Status</Button>
      </>
    ),
    end: (
      <>
        <Button variant="secondary">Sort</Button>
        <Button>Add offer</Button>
      </>
    ),
    filters: (
      <>
        <FilterChip label="Client" value="Example GmbH" onRemove={() => {}} />
        <FilterChip label="Status" value="Draft" onRemove={() => {}} />
        <Button variant="ghost">Clear filters</Button>
      </>
    ),
  },
} satisfies Meta<typeof FilterBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutActiveFilters: Story = {
  args: { filters: undefined },
};
