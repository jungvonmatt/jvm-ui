"use client";

import * as RRadioGroup from "@radix-ui/react-radio-group";
import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/utils.js";

export type RadioGroupProps = ComponentPropsWithoutRef<typeof RRadioGroup.Root>;
export type RadioGroupItemProps = Omit<
  ComponentPropsWithoutRef<typeof RRadioGroup.Item>,
  "children" | "asChild"
>;

export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ className, ...props }, ref) => (
    <RRadioGroup.Root
      ref={ref}
      className={cn("grid gap-3", className)}
      {...props}
    />
  ),
);
RadioGroup.displayName = "RadioGroup";

export const RadioGroupItem = forwardRef<HTMLButtonElement, RadioGroupItemProps>(
  ({ className, ...props }, ref) => (
    <RRadioGroup.Item
      ref={ref}
      className={cn(
        "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border bg-surface-soft text-ink data-[state=checked]:border-ink data-[state=checked]:bg-accent focus-visible:outline-2 focus-visible:outline-focus outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    >
      <RRadioGroup.Indicator className="flex items-center justify-center">
        <span aria-hidden className="h-2 w-2 rounded-full bg-ink" />
      </RRadioGroup.Indicator>
    </RRadioGroup.Item>
  ),
);
RadioGroupItem.displayName = "RadioGroupItem";
