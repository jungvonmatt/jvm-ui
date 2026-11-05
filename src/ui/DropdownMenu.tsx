"use client";

import * as RDropdown from "@radix-ui/react-dropdown-menu";
import { Check, ChevronRight } from "lucide-react";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cn } from "../lib/utils.js";

export const DropdownMenu = RDropdown.Root;
export const DropdownMenuTrigger = RDropdown.Trigger;
export const DropdownMenuPortal = RDropdown.Portal;
export const DropdownMenuGroup = RDropdown.Group;
export const DropdownMenuRadioGroup = RDropdown.RadioGroup;
export const DropdownMenuSub = RDropdown.Sub;

const contentClassName =
  "z-50 min-w-50 bg-canvas text-ink border border-hairline py-1 text-sm shadow-lg";

const itemClassName = cn(
  "relative flex items-center gap-2 px-3 py-2 cursor-pointer outline-none select-none",
  "data-highlighted:bg-surface-soft data-disabled:opacity-50 data-disabled:cursor-not-allowed",
);

// Selection items reserve a left column for the check so labels align with `inset` items.
const insetClassName = "pl-8";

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
      className={cn(contentClassName, className)}
      {...props}
    />
  </RDropdown.Portal>
));
DropdownMenuContent.displayName = "DropdownMenuContent";

export interface DropdownMenuItemProps extends ComponentPropsWithoutRef<
  typeof RDropdown.Item
> {
  /** Indent the label to align with checkbox and radio items. */
  inset?: boolean;
}

export const DropdownMenuItem = forwardRef<
  HTMLDivElement,
  DropdownMenuItemProps
>(({ className, inset, ...props }, ref) => (
  <RDropdown.Item
    ref={ref}
    className={cn(itemClassName, inset && insetClassName, className)}
    {...props}
  />
));
DropdownMenuItem.displayName = "DropdownMenuItem";

const SelectionIndicator = () => (
  <span
    className="absolute left-3 flex h-4 w-4 items-center justify-center"
    aria-hidden
  >
    <RDropdown.ItemIndicator>
      <Check className="h-4 w-4" />
    </RDropdown.ItemIndicator>
  </span>
);

export const DropdownMenuCheckboxItem = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof RDropdown.CheckboxItem>
>(({ className, children, ...props }, ref) => (
  <RDropdown.CheckboxItem
    ref={ref}
    className={cn(itemClassName, insetClassName, className)}
    {...props}
  >
    <SelectionIndicator />
    {children}
  </RDropdown.CheckboxItem>
));
DropdownMenuCheckboxItem.displayName = "DropdownMenuCheckboxItem";

export const DropdownMenuRadioItem = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof RDropdown.RadioItem>
>(({ className, children, ...props }, ref) => (
  <RDropdown.RadioItem
    ref={ref}
    className={cn(itemClassName, insetClassName, className)}
    {...props}
  >
    <SelectionIndicator />
    {children}
  </RDropdown.RadioItem>
));
DropdownMenuRadioItem.displayName = "DropdownMenuRadioItem";

export interface DropdownMenuSubTriggerProps extends ComponentPropsWithoutRef<
  typeof RDropdown.SubTrigger
> {
  /** Indent the label to align with checkbox and radio items. */
  inset?: boolean;
}

export const DropdownMenuSubTrigger = forwardRef<
  HTMLDivElement,
  DropdownMenuSubTriggerProps
>(({ className, inset, children, ...props }, ref) => (
  <RDropdown.SubTrigger
    ref={ref}
    className={cn(
      itemClassName,
      "data-[state=open]:bg-surface-soft",
      inset && insetClassName,
      className,
    )}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto h-4 w-4" aria-hidden />
  </RDropdown.SubTrigger>
));
DropdownMenuSubTrigger.displayName = "DropdownMenuSubTrigger";

export const DropdownMenuSubContent = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof RDropdown.SubContent>
>(({ className, sideOffset = 4, alignOffset = -5, ...props }, ref) => (
  <RDropdown.Portal>
    <RDropdown.SubContent
      ref={ref}
      sideOffset={sideOffset}
      alignOffset={alignOffset}
      className={cn(contentClassName, className)}
      {...props}
    />
  </RDropdown.Portal>
));
DropdownMenuSubContent.displayName = "DropdownMenuSubContent";

export interface DropdownMenuLabelProps extends ComponentPropsWithoutRef<
  typeof RDropdown.Label
> {
  /** Indent the label to align with checkbox and radio items. */
  inset?: boolean;
}

export const DropdownMenuLabel = forwardRef<
  HTMLDivElement,
  DropdownMenuLabelProps
>(({ className, inset, ...props }, ref) => (
  <RDropdown.Label
    ref={ref}
    className={cn(
      "px-3 py-2 text-xs opacity-60",
      inset && insetClassName,
      className,
    )}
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
