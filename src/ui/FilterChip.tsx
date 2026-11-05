"use client";

import { forwardRef } from "react";
import { X } from "lucide-react";
import { cn } from "../lib/utils.js";

interface FilterChipBaseProps {
  label: string;
  value: string;
  removeLabel?: string;
  className?: string;
}

export type FilterChipProps =
  | (FilterChipBaseProps & {
      onRemove: () => void;
      removeHref?: never;
    })
  | (FilterChipBaseProps & {
      removeHref: string;
      onRemove?: never;
    });

const removeControlClassName =
  "inline-flex size-5 shrink-0 items-center justify-center text-muted-foreground hover:text-ink focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2";

export const FilterChip = forwardRef<HTMLSpanElement, FilterChipProps>(
  (props, ref) => {
    const { label, value, removeLabel, className } = props;
    const accessibleRemoveLabel =
      removeLabel ?? `Remove filter: ${label} ${value}`;

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex h-7 max-w-full items-center gap-1.5 bg-surface-soft px-2 text-xs leading-none text-ink",
          className,
        )}
      >
        <span className="shrink-0 text-muted-foreground">{label}</span>
        <span className="min-w-0 truncate font-medium" title={value}>
          {value}
        </span>
        {props.onRemove ? (
          <button
            type="button"
            aria-label={accessibleRemoveLabel}
            className={removeControlClassName}
            onClick={props.onRemove}
          >
            <X aria-hidden="true" size={14} strokeWidth={1.5} />
          </button>
        ) : (
          <a
            href={props.removeHref}
            aria-label={accessibleRemoveLabel}
            className={removeControlClassName}
          >
            <X aria-hidden="true" size={14} strokeWidth={1.5} />
          </a>
        )}
      </span>
    );
  },
);
FilterChip.displayName = "FilterChip";
