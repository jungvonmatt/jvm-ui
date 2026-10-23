"use client";

import * as RTooltip from "@radix-ui/react-tooltip";
import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/utils.js";

export const TooltipProvider = RTooltip.Provider;
export const Tooltip = RTooltip.Root;
export const TooltipTrigger = RTooltip.Trigger;

export type TooltipContentProps = ComponentPropsWithoutRef<
  typeof RTooltip.Content
>;

export const TooltipContent = forwardRef<HTMLDivElement, TooltipContentProps>(
  ({ className, sideOffset = 6, children, ...props }, ref) => (
    <RTooltip.Portal>
      <RTooltip.Content
        ref={ref}
        sideOffset={sideOffset}
        className={cn(
          "z-50 max-h-[var(--radix-tooltip-content-available-height)] max-w-[min(20rem,var(--radix-tooltip-content-available-width))] overflow-y-auto bg-ink px-2.5 py-1.5 text-xs text-canvas break-words",
          className,
        )}
        {...props}
      >
        {children}
        <RTooltip.Arrow className="fill-ink" />
      </RTooltip.Content>
    </RTooltip.Portal>
  ),
);
TooltipContent.displayName = "TooltipContent";
