import type { Meta, StoryObj } from "@storybook/react-vite";
import { Info } from "lucide-react";
import { IconButton } from "./IconButton";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./Tooltip";

const meta = {
  title: "Primitives/Tooltip",
  component: TooltipContent,
  tags: ["autodocs"],
  args: { children: "Only assigned team members can view this project." },
  render: (args) => (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <IconButton aria-label="About visibility">
            <Info aria-hidden className="size-4" />
          </IconButton>
        </TooltipTrigger>
        <TooltipContent {...args} />
      </Tooltip>
    </TooltipProvider>
  ),
} satisfies Meta<typeof TooltipContent>;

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
        <div>
          <dt className="font-semibold">Public</dt>
          <dd>Anyone signed in can view via a link.</dd>
        </div>
      </dl>
    ),
  },
};
