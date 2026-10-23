"use client";

import * as RCheckbox from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { forwardRef, type AriaAttributes } from "react";
import { cn } from "../lib/utils.js";
import { useFieldControlProps } from "./Field.js";

export interface CheckboxProps extends AriaAttributes {
  id?: string;
  name?: string;
  value?: string;
  required?: boolean;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(
  (
    {
      className,
      ariaLabel,
      onCheckedChange,
      id,
      "aria-describedby": describedBy,
      "aria-invalid": invalid,
      ...props
    },
    ref,
  ) => {
    const fieldProps = useFieldControlProps({
      id,
      "aria-describedby": describedBy,
      "aria-invalid": invalid,
    });

    return (
      <RCheckbox.Root
        ref={ref}
        aria-label={ariaLabel}
        onCheckedChange={(v) => onCheckedChange?.(v === true)}
        className={cn(
          "inline-flex h-5 w-5 items-center justify-center bg-surface-soft data-[state=checked]:bg-accent focus:outline-2 focus:outline-focus outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
          className,
        )}
        {...fieldProps}
        {...props}
      >
        <RCheckbox.Indicator>
          <Check className="h-3.5 w-3.5 text-accent-foreground" strokeWidth={2.5} aria-hidden />
        </RCheckbox.Indicator>
      </RCheckbox.Root>
    );
  },
);
Checkbox.displayName = "Checkbox";
