"use client";

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "../lib/utils.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./DropdownMenu.js";
import { IconButton } from "./IconButton.js";

export interface AppSwitcherItem {
  href: string;
  label: string;
  icon?: ReactNode;
}

export interface AppSwitcherProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "type"
> {
  items: readonly AppSwitcherItem[];
  "aria-label": string;
  newTabLabel?: string;
}

export const AppSwitcher = forwardRef<HTMLButtonElement, AppSwitcherProps>(
  (
    {
      items,
      newTabLabel = "Opens in a new tab",
      disabled,
      className,
      ...props
    },
    ref,
  ) => {
    if (items.length === 0) return null;

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild disabled={disabled}>
          <IconButton
            ref={ref}
            disabled={disabled}
            className={cn("min-h-11 min-w-11", className)}
            {...props}
          >
            <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-current">
              {[5, 12, 19].flatMap((cy) =>
                [5, 12, 19].map((cx) => (
                  <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={1.5} />
                )),
              )}
            </svg>
          </IconButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          aria-label={props["aria-label"]}
          align="end"
          sideOffset={8}
          className="grid w-80 min-w-0 max-w-[calc(100vw-2rem)] grid-cols-3 gap-1 p-3 max-h-[var(--radix-dropdown-menu-content-available-height)] overflow-y-auto shadow-none"
        >
          {items.map((item) => (
            <DropdownMenuItem
              key={item.href}
              asChild
              className="min-w-0 flex-col justify-start gap-2 px-2 py-3 text-center text-small focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus"
            >
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                <span
                  aria-hidden
                  className="flex size-10 shrink-0 items-center justify-center bg-surface-soft text-title [&_svg]:size-6 [&_img]:size-6 [&_img]:object-contain"
                >
                  {item.icon ?? Array.from(item.label)[0]}
                </span>
                <span className="w-full break-words">{item.label}</span>
                <span className="sr-only"> {newTabLabel}</span>
              </a>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
);
AppSwitcher.displayName = "AppSwitcher";
