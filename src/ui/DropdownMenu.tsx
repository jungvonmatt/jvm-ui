"use client";

import * as RDropdown from "@radix-ui/react-dropdown-menu";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cn } from "../lib/utils.js";

export const DropdownMenu = RDropdown.Root;
export const DropdownMenuTrigger = RDropdown.Trigger;
export const DropdownMenuPortal = RDropdown.Portal;

export interface DropdownMenuContentProps extends ComponentPropsWithoutRef<
  typeof RDropdown.Content
> {
  children: ReactNode;
}

export const DropdownMenuContent = forwardRef<
  HTMLDivElement,
  DropdownMenuContentProps
>(({ className, sideOffset = 6, align = "start", ...props }, ref) => (
  <RDropdown.Portal>
    <RDropdown.Content
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      className={cn(
        "z-50 min-w-50 bg-canvas text-ink border border-hairline py-1 text-sm shadow-lg",
        className,
      )}
      {...props}
    />
  </RDropdown.Portal>
));
DropdownMenuContent.displayName = "DropdownMenuContent";

export const DropdownMenuItem = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof RDropdown.Item>
>(({ className, ...props }, ref) => (
  <RDropdown.Item
    ref={ref}
    className={cn(
      "flex items-center gap-2 px-3 py-2 cursor-pointer outline-none select-none",
      "data-highlighted:bg-surface-soft data-disabled:opacity-50 data-disabled:cursor-not-allowed",
      className,
    )}
    {...props}
  />
));
DropdownMenuItem.displayName = "DropdownMenuItem";

export const DropdownMenuLabel = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof RDropdown.Label>
>(({ className, ...props }, ref) => (
  <RDropdown.Label
    ref={ref}
    className={cn("px-3 py-2 text-xs opacity-60", className)}
    {...props}
  />
));
DropdownMenuLabel.displayName = "DropdownMenuLabel";

export const DropdownMenuSeparator = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof RDropdown.Separator>
>(({ className, ...props }, ref) => (
  <RDropdown.Separator
    ref={ref}
    className={cn("h-px bg-hairline my-1", className)}
    {...props}
  />
));
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";
