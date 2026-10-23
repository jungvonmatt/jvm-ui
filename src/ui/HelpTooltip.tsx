"use client";

import { forwardRef, type ReactNode } from "react";
import { Info } from "lucide-react";
import { cn } from "../lib/utils.js";
import { IconButton, type IconButtonProps } from "./IconButton.js";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  type TooltipContentProps,
} from "./Tooltip.js";

export interface HelpTooltipProps extends Omit<
  IconButtonProps,
  "children" | "aria-label" | "type"
> {
  label: string;
  children: ReactNode;
  contentProps?: Omit<TooltipContentProps, "children">;
}

export const HelpTooltip = forwardRef<HTMLButtonElement, HelpTooltipProps>(
  ({ label, children, className, contentProps, ...props }, ref) => (
    <Tooltip>
      <TooltipTrigger asChild>
        <IconButton
          {...props}
          ref={ref}
          type="button"
          aria-label={label}
          className={cn(
            "shrink-0 opacity-40 hover:opacity-100 w-auto h-auto bg-transparent p-0",
            className,
          )}
        >
          <Info aria-hidden className="w-3.5 h-3.5" />
        </IconButton>
      </TooltipTrigger>
      <TooltipContent {...contentProps}>{children}</TooltipContent>
    </Tooltip>
  ),
);
HelpTooltip.displayName = "HelpTooltip";