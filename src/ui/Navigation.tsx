"use client";

import {
  Fragment,
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cn } from "../lib/utils.js";

export interface NavigationItem {
  href: string;
  label: ReactNode;
}

export interface NavigationLinkProps {
  href: string;
  children: ReactNode;
  className: string;
  "aria-current"?: "page";
}

export interface NavigationProps extends Omit<
  ComponentPropsWithoutRef<"nav">,
  "children"
> {
  items: readonly NavigationItem[];
  pathname: string;
  "aria-label": string;
  renderLink?: (props: NavigationLinkProps) => ReactNode;
}

export const Navigation = forwardRef<HTMLElement, NavigationProps>(
  ({ items, pathname, renderLink, className, ...props }, ref) => (
    <nav
      ref={ref}
      className={cn("flex items-center gap-6 text-small", className)}
      {...props}
    >
      {items.map(({ href, label }) => {
        const isCurrent =
          pathname === href || pathname.startsWith(`${href}/`);
        const linkProps: NavigationLinkProps = {
          href,
          children: label,
          "aria-current": isCurrent ? "page" : undefined,
          className: cn(
            "inline-flex min-h-11 items-center transition-opacity",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
            isCurrent
              ? "underline opacity-100"
              : "opacity-70 hover:opacity-100",
          ),
        };

        return (
          <Fragment key={href}>
            {renderLink ? renderLink(linkProps) : <a {...linkProps} />}
          </Fragment>
        );
      })}
    </nav>
  ),
);
Navigation.displayName = "Navigation";
