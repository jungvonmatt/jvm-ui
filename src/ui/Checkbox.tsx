"use client";

import * as RCheckbox from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { forwardRef } from "react";
import { cn } from "../lib/utils";

export interface CheckboxProps {
  id?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(
  ({ className, ariaLabel, onCheckedChange, ...props }, ref) => (
    <RCheckbox.Root
      ref={ref}
      aria-label={ariaLabel}
      onCheckedChange={(v) => onCheckedChange?.(v === true)}
      className={cn(
        "inline-flex h-5 w-5 items-center justify-center bg-surface-soft data-[state=checked]:bg-accent focus:outline-2 focus:outline-accent-strong outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    >
      <RCheckbox.Indicator>
        <Check className="h-3.5 w-3.5 text-ink" strokeWidth={2.5} aria-hidden />
      </RCheckbox.Indicator>
    </RCheckbox.Root>
  ),
);
Checkbox.displayName = "Checkbox";
