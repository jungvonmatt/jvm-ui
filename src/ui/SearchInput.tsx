"use client";

import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  type InputHTMLAttributes,
} from "react";
import type { KeyboardEvent } from "react";
import { Search, X } from "lucide-react";
import { cn } from "../lib/utils.js";
import { useFieldControlProps } from "./Field.js";
import { IconButton } from "./IconButton.js";

export interface SearchInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "value" | "defaultValue" | "onChange" | "aria-label"
> {
  value: string;
  onValueChange: (value: string) => void;
  onDebouncedChange?: (value: string) => void;
  debounceMs?: number;
  shortcut?: string;
  clearable?: boolean;
  clearLabel?: string;
  label?: string;
  "aria-label"?: string;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  (
    {
      value,
      onValueChange,
      onDebouncedChange,
      debounceMs = 250,
      shortcut,
      clearable = false,
      clearLabel = "Clear search",
      label,
      className,
      id,
      disabled,
      onKeyDown,
      "aria-label": ariaLabel,
      "aria-describedby": describedBy,
      "aria-invalid": invalid,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputRef = useRef<HTMLInputElement | null>(null);
    const previousValue = useRef(value);
    const fieldProps = useFieldControlProps({
      id: id ?? (label ? generatedId : undefined),
      "aria-describedby": describedBy,
      "aria-invalid": invalid,
    });

    useEffect(() => {
      if (previousValue.current === value) return;
      previousValue.current = value;
      if (!onDebouncedChange) return;

      const timeout = window.setTimeout(
        () => onDebouncedChange(value),
        debounceMs,
      );
      return () => window.clearTimeout(timeout);
    }, [value, onDebouncedChange, debounceMs]);

    useEffect(() => {
      if (!shortcut || disabled) return;

      const handleShortcut = (event: globalThis.KeyboardEvent) => {
        if (
          event.defaultPrevented ||
          event.key !== shortcut ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey
        ) {
          return;
        }

        const target = event.target;
        if (
          target instanceof HTMLElement &&
          target.closest(
            'input, textarea, select, [contenteditable]:not([contenteditable="false"])',
          )
        ) {
          return;
        }

        event.preventDefault();
        inputRef.current?.focus();
      };

      window.addEventListener("keydown", handleShortcut);
      return () => window.removeEventListener("keydown", handleShortcut);
    }, [shortcut, disabled]);

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(event);
      if (!event.defaultPrevented && event.key === "Escape" && value) {
        event.preventDefault();
        onValueChange("");
      }
    };

    const clear = () => {
      onValueChange("");
      inputRef.current?.focus();
    };

    return (
      <div className="relative flex w-full items-center">
        {label ? (
          <label className="sr-only" htmlFor={fieldProps.id}>
            {label}
          </label>
        ) : null}
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3 size-4 text-muted-foreground"
          strokeWidth={1.5}
        />
        <input
          {...props}
          {...fieldProps}
          ref={(node) => {
            inputRef.current = node;
            if (typeof ref === "function") ref(node);
            else if (ref) ref.current = node;
          }}
          type="search"
          value={value}
          disabled={disabled}
          aria-label={ariaLabel}
          onChange={(event) => onValueChange(event.currentTarget.value)}
          onKeyDown={handleKeyDown}
          className={cn(
            "input search-input h-9.5 pl-9",
            shortcut && clearable ? "pr-16" : "pr-10",
            className,
          )}
        />
        {shortcut || (clearable && value) ? (
          <span className="absolute right-1 flex items-center gap-1">
            {shortcut ? (
              <kbd
                aria-hidden="true"
                className="border border-hairline bg-canvas px-1.5 py-0.5 text-xs text-muted-foreground"
              >
                {shortcut}
              </kbd>
            ) : null}
            {clearable && value ? (
              <IconButton
                type="button"
                aria-label={clearLabel}
                variant="ghost"
                disabled={disabled}
                onClick={clear}
                className="h-7 w-7 p-1"
              >
                <X aria-hidden="true" size={16} strokeWidth={1.5} />
              </IconButton>
            ) : null}
          </span>
        ) : null}
      </div>
    );
  },
);
SearchInput.displayName = "SearchInput";
