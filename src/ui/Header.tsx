import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cn } from "../lib/utils.js";
import { AppSwitcher, type AppSwitcherProps } from "./AppSwitcher.js";
import { Logo } from "./Logo.js";

export interface HeaderBrandLinkProps {
  href: string;
  "aria-label": string;
  className: string;
  children: ReactNode;
}

export interface HeaderProps extends Omit<
  ComponentPropsWithoutRef<"header">,
  "children"
> {
  productName: string;
  homeHref: string;
  brandLabel?: string;
  brand?: ReactNode;
  navigation?: ReactNode;
  appSwitcher?: AppSwitcherProps;
  userMenu?: ReactNode;
  renderBrandLink?: (props: HeaderBrandLinkProps) => ReactNode;
}

export const Header = forwardRef<HTMLElement, HeaderProps>(
  (
    {
      productName,
      homeHref,
      brand,
      brandLabel = brand === undefined
        ? `Jung von Matt — ${productName}`
        : productName,
      navigation,
      appSwitcher,
      userMenu,
      renderBrandLink,
      className,
      ...props
    },
    ref,
  ) => {
    const hasAppSwitcher = appSwitcher !== undefined && appSwitcher.items.length > 0;
    const brandLinkProps: HeaderBrandLinkProps = {
      href: homeHref,
      "aria-label": brandLabel,
      className: cn(
        "inline-flex min-h-11 max-w-full shrink-0 items-center gap-3",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
      ),
      children: (
        <>
          {brand !== null && (
            <>
              {brand === undefined
                ? <Logo aria-hidden className="h-5 w-auto shrink-0 fill-current" />
                : brand}
              <span aria-hidden className="h-5 w-px shrink-0 bg-hairline" />
            </>
          )}
          <span className="truncate text-body font-black">{productName}</span>
        </>
      ),
    };

    return (
      <header
        ref={ref}
        className={cn("border-b border-hairline bg-canvas text-ink", className)}
        {...props}
      >
        <div className={cn(
          "flex min-h-16 flex-wrap items-center gap-x-8 px-4",
          hasAppSwitcher && "gap-x-3 sm:gap-x-8",
        )}>
          {renderBrandLink
            ? renderBrandLink(brandLinkProps)
            : <a {...brandLinkProps} />}
          {navigation && (
            <div className="order-3 w-full sm:order-none sm:w-auto">
              {navigation}
            </div>
          )}
          {(hasAppSwitcher || userMenu) && (
            <div className="ml-auto flex h-16 items-center gap-2">
              {hasAppSwitcher && <AppSwitcher {...appSwitcher} />}
              {userMenu}
            </div>
          )}
        </div>
      </header>
    );
  },
);
Header.displayName = "Header";
