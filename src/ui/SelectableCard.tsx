"use client";

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "../lib/utils.js";

export interface SelectableCardProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "type"
> {
  selected: boolean;
  icon?: ReactNode;
  label: string;
  description?: string;
  density?: "default" | "compact";
  /**
   * When true, hides the trailing check mark on selected state.
   * Useful for cards that already convey selection through surface change alone.
   */
  hideCheck?: boolean;
}

/**
 * Tap-to-select card. Surface-contrast based — never bordered.
 *
 *  - Unselected: surface-soft on canvas page, surface-mute on hover.
 *  - Selected:   ink fill, canvas text. The strongest contrast in the system,
 *                appropriate for a single picked option.
 *
 * Sharp corners, no shadow, no borders. Replaces the inline `OptionCard` /
 * `ToggleCard` patterns previously duplicated across the wizards and dialog.
 */
export const SelectableCard = forwardRef<
  HTMLButtonElement,
  SelectableCardProps
>(
  (
    {
      selected,
      icon,
      label,
      description,
      density = "default",
      hideCheck,
      className,
      ...props
    },
    ref,
  ) => {
    const isCompact = density === "compact";

    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={selected}
        className={cn(
          "flex w-full text-left transition-colors cursor-pointer disabled:cursor-not-allowed",
          isCompact
            ? "h-[4.5rem] items-center gap-2 p-2"
            : "items-start gap-4 p-5",
          selected
            ? "bg-ink text-canvas"
            : "bg-surface-soft text-ink hover:bg-surface-mute",
          className,
        )}
        {...props}
      >
        {icon ? (
          <div
            className={cn(
              "flex items-center justify-center shrink-0 rounded-full transition-colors bg-canvas text-ink",
              isCompact ? "size-8" : "w-10 h-10",
            )}
          >
            {icon}
          </div>
        ) : null}
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-sm">{label}</p>
          {description ? (
            <p
              className={cn(
                "mt-0.5",
                isCompact ? "text-xs leading-4" : "text-sm",
                selected ? "opacity-80" : "opacity-60",
              )}
            >
              {description}
            </p>
          ) : null}
        </div>
        {selected && !hideCheck ? (
          <div className={cn("ml-auto shrink-0", !isCompact && "mt-0.5")}>
            <Check className="w-4 h-4" strokeWidth={2.5} />
          </div>
        ) : null}
      </button>
    );
  },
);
SelectableCard.displayName = "SelectableCard";
