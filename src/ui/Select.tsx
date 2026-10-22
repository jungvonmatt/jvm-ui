"use client";

import * as RSelect from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { forwardRef, type AriaAttributes, type ReactNode } from "react";
import { cn } from "../lib/utils.js";
import { useFieldControlProps } from "./Field.js";

export interface SelectProps extends AriaAttributes {
  id?: string;
  name?: string;
  required?: boolean;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
  contentClassName?: string;
  children: ReactNode;
  disabled?: boolean;
  /** @deprecated Use the standard `aria-label` prop instead. */
  ariaLabel?: string;
}

export const Select = forwardRef<HTMLButtonElement, SelectProps>(
  (
    {
      value,
      defaultValue,
      onValueChange,
      placeholder,
      className,
      contentClassName,
      children,
      disabled,
      ariaLabel,
      id,
      name,
      required,
      "aria-describedby": describedBy,
      "aria-invalid": invalid,
      ...triggerProps
    },
    ref,
  ) => {
    const fieldProps = useFieldControlProps({
      id,
      "aria-describedby": describedBy,
      "aria-invalid": invalid,
    });

    return (
      <RSelect.Root
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        disabled={disabled}
        name={name}
        required={required}
      >
        <RSelect.Trigger
          ref={ref}
          aria-label={triggerProps["aria-label"] ?? ariaLabel}
          className={cn(
            "select flex items-center justify-between gap-2 text-left",
            className,
          )}
          {...fieldProps}
          {...triggerProps}
        >
          <RSelect.Value placeholder={placeholder} />
          <RSelect.Icon>
            <ChevronDown className="h-4 w-4 opacity-60" aria-hidden />
          </RSelect.Icon>
        </RSelect.Trigger>
        <RSelect.Portal>
          <RSelect.Content
            position="popper"
            sideOffset={4}
            className={cn(
              "z-50 w-(--radix-select-trigger-width) max-h-64 overflow-y-auto bg-canvas border border-hairline shadow-lg",
              contentClassName,
            )}
          >
            <RSelect.Viewport>{children}</RSelect.Viewport>
          </RSelect.Content>
        </RSelect.Portal>
      </RSelect.Root>
    );
  },
);
Select.displayName = "Select";

export interface SelectItemProps {
  value: string;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
}

export const SelectItem = forwardRef<HTMLDivElement, SelectItemProps>(
  ({ value, disabled, children, className }, ref) => (
    <RSelect.Item
      ref={ref}
      value={value}
      disabled={disabled}
      className={cn(
        "relative flex items-center gap-2 px-3 py-2 text-sm cursor-pointer select-none outline-none data-highlighted:bg-surface-soft data-[state=checked]:font-semibold data-disabled:opacity-50 data-disabled:cursor-not-allowed",
        className,
      )}
    >
      <RSelect.ItemText>{children}</RSelect.ItemText>
      <RSelect.ItemIndicator className="ml-auto">
        <Check className="h-4 w-4" aria-hidden />
      </RSelect.ItemIndicator>
    </RSelect.Item>
  ),
);
SelectItem.displayName = "SelectItem";
