"use client";

import * as RPopover from "@radix-ui/react-popover";
import { defaultFilter } from "cmdk";
import { Check, ChevronDown } from "lucide-react";
import {
  forwardRef,
  useState,
  type AriaAttributes,
  type ReactNode,
} from "react";
import { cn } from "../lib/utils.js";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./Command.js";
import { useFieldControlProps } from "./Field.js";

export interface ComboboxOption {
  value: string;
  label: string;
  /** Section label; options sharing a group render under one heading. */
  group?: string;
  disabled?: boolean;
  /** Extra search terms matched in addition to `label`. */
  keywords?: string[];
}

export interface ComboboxProps extends AriaAttributes {
  options: ComboboxOption[];
  id?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  /** Accessible name of the popover and its search input. Defaults to `searchPlaceholder` or "Search". */
  searchLabel?: string;
  emptyMessage?: ReactNode;
  disabled?: boolean;
  className?: string;
  contentClassName?: string;
}

const filterByLabel = (_value: string, search: string, keywords?: string[]) =>
  defaultFilter((keywords ?? []).join(" "), search);

function groupOptions(options: ComboboxOption[]) {
  const groups = new Map<string | undefined, ComboboxOption[]>();
  for (const option of options) {
    const list = groups.get(option.group);
    if (list) list.push(option);
    else groups.set(option.group, [option]);
  }
  return [...groups];
}

export const Combobox = forwardRef<HTMLButtonElement, ComboboxProps>(
  (
    {
      options,
      id,
      name,
      value: valueProp,
      defaultValue,
      onValueChange,
      placeholder = "Select…",
      searchPlaceholder,
      searchLabel,
      emptyMessage = "No results found.",
      disabled,
      className,
      contentClassName,
      "aria-describedby": describedBy,
      "aria-invalid": invalid,
      ...triggerProps
    },
    ref,
  ) => {
    const [open, setOpen] = useState(false);
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
    const value = valueProp ?? uncontrolledValue;
    const selected = options.find((option) => option.value === value);
    const fieldProps = useFieldControlProps({
      id,
      "aria-describedby": describedBy,
      "aria-invalid": invalid,
    });

    const label = searchLabel ?? searchPlaceholder ?? "Search";

    const select = (next: string) => {
      if (valueProp === undefined) setUncontrolledValue(next);
      onValueChange?.(next);
      setOpen(false);
    };

    return (
      <RPopover.Root open={open} onOpenChange={setOpen}>
        <RPopover.Trigger
          ref={ref}
          type="button"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={cn(
            "select flex items-center justify-between gap-2 text-left",
            className,
          )}
          {...fieldProps}
          {...triggerProps}
        >
          <span className={cn("truncate", !selected && "text-muted-foreground")}>
            {selected?.label ?? placeholder}
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 opacity-60" aria-hidden />
        </RPopover.Trigger>
        {name !== undefined && (
          <input type="hidden" name={name} value={value ?? ""} />
        )}
        <RPopover.Portal>
          <RPopover.Content
            aria-label={label}
            align="start"
            sideOffset={4}
            className={cn(
              "z-50 w-(--radix-popover-trigger-width) min-w-50 border border-hairline bg-canvas shadow-lg",
              contentClassName,
            )}
          >
            <Command
              label={label}
              filter={filterByLabel}
              defaultValue={selected?.value}
              loop
            >
              <CommandInput placeholder={searchPlaceholder} />
              <CommandList>
                <CommandEmpty>{emptyMessage}</CommandEmpty>
                {groupOptions(options).map(([group, groupItems]) => (
                  <CommandGroup key={group ?? ""} heading={group}>
                    {groupItems.map((option) => (
                      <CommandItem
                        key={option.value}
                        value={option.value}
                        keywords={[option.label, ...(option.keywords ?? [])]}
                        disabled={option.disabled}
                        onSelect={select}
                        data-checked={option.value === value || undefined}
                      >
                        <span className="truncate">{option.label}</span>
                        <Check
                          className={cn(
                            "ml-auto h-4 w-4 shrink-0",
                            option.value !== value && "invisible",
                          )}
                          aria-hidden
                        />
                      </CommandItem>
                    ))}
                  </CommandGroup>
                ))}
              </CommandList>
            </Command>
          </RPopover.Content>
        </RPopover.Portal>
      </RPopover.Root>
    );
  },
);
Combobox.displayName = "Combobox";
