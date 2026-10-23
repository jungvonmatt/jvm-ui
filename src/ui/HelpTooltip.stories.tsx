import type { Meta, StoryObj } from "@storybook/react-vite";
import { HelpTooltip } from "./HelpTooltip";
import { TooltipProvider } from "./Tooltip";

const meta = {
  title: "Primitives/HelpTooltip",
  component: HelpTooltip,
  tags: ["autodocs"],
  args: {
    label: "About visibility",
    children: "Only assigned team members can view this project.",
  },
  decorators: [
    (Story) => (
      <TooltipProvider delayDuration={200}>
        <Story />
      </TooltipProvider>
    ),
  ],
} satisfies Meta<typeof HelpTooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const RichContent: Story = {
  args: {
    children: (
      <dl className="space-y-2">
        <div>
          <dt className="font-semibold">Private</dt>
          <dd>Only you can view.</dd>
        </div>
        <div>
          <dt className="font-semibold">Restricted</dt>
          <dd>Assigned team members can view.</dd>
        </div>
      </dl>
    ),
  },
};