"use client";

import type { ReactNode } from "react";
import * as RToggleGroup from "@radix-ui/react-toggle-group";
import { cn } from "../lib/utils.js";

export interface ToggleGroupItem {
  value: string;
  label: string;
  /**
   * Optional icon rendered instead of the text label. When set, `label` is used
   * as the accessible name (aria-label) so the control stays screen-reader
   * friendly while presenting icon-only.
   */
  icon?: ReactNode;
}

export interface ToggleGroupProps {
  items: ToggleGroupItem[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
  "aria-label"?: string;
}

export function ToggleGroup({
  items,
  value,
  onValueChange,
  className,
  "aria-label": ariaLabel,
}: ToggleGroupProps) {
  return (
    <RToggleGroup.Root
      type="single"
      value={value}
      aria-label={ariaLabel}
      onValueChange={(v) => {
        // Radix emits "" when user clicks the active item — ignore to keep one item always active.
        if (v) onValueChange(v);
      }}
      className={cn(
        // Soft track holds the segments. Sharp corners, no border — depth comes
        // from surface contrast, matching inputs/cards. The uniform gap doubles
        // as the segment divider so no hairlines are needed.
        "inline-flex items-center gap-0.5 bg-surface-soft p-0.5",
        className,
      )}
    >
      {items.map((item) => (
        <RToggleGroup.Item
          key={item.value}
          value={item.value}
          aria-label={item.icon ? item.label : undefined}
          className={cn(
            "text-sm font-semibold leading-none transition-colors cursor-pointer select-none",
            // Icon items are square (equal padding); text items get horizontal room.
            item.icon
              ? "flex items-center justify-center p-1.5"
              : "px-3.5 py-1.5",
            "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus",
            // Selected: ink fill + canvas text — the system's strongest contrast,
            // matching SelectableCard. Off: transparent (shows track), mute on hover.
            "data-[state=on]:bg-ink data-[state=on]:text-canvas",
            "data-[state=off]:text-muted-foreground data-[state=off]:font-normal data-[state=off]:hover:bg-surface-mute",
          )}
        >
          {item.icon ?? item.label}
        </RToggleGroup.Item>
      ))}
    </RToggleGroup.Root>
  );
}
