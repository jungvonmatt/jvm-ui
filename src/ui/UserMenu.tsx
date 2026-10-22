"use client";

import { ChevronDown, User } from "lucide-react";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "../lib/utils.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./DropdownMenu.js";

export interface UserMenuProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "type"
> {
  displayName: string;
  email: string;
  "aria-label": string;
  children: ReactNode;
}

export const UserMenu = forwardRef<HTMLButtonElement, UserMenuProps>(
  ({ displayName, email, children, className, disabled, ...props }, ref) => {
    const initials = displayName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => Array.from(part)[0] ?? "")
      .join("")
      .toUpperCase();

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild disabled={disabled}>
          <button
            ref={ref}
            type="button"
            disabled={disabled}
            className={cn(
              "flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 text-small",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
              "disabled:cursor-not-allowed disabled:opacity-50",
              className,
            )}
            {...props}
          >
            <span
              aria-hidden
              className="flex size-7 shrink-0 items-center justify-center rounded-full bg-ink text-[10px] font-semibold text-canvas"
            >
              {initials || <User aria-hidden className="size-4" />}
            </span>
            <span className="hidden items-center gap-1 md:inline-flex">
              <span className="max-w-48 truncate">{displayName}</span>
              <ChevronDown aria-hidden className="size-4" />
            </span>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          sideOffset={8}
          className="w-64 max-w-[calc(100vw-2rem)] max-h-[var(--radix-dropdown-menu-content-available-height)] overflow-y-auto shadow-none"
        >
          <DropdownMenuLabel className="opacity-100">
            <p className="break-words font-semibold">{displayName}</p>
            <p className="mt-1 break-all text-muted-foreground">{email}</p>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {children}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
);
UserMenu.displayName = "UserMenu";
