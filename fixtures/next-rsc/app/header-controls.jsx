"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
  Navigation,
  UserMenu,
} from "@jungvonmatt/ui";

export function AppNavigation() {
  const pathname = usePathname();

  return (
    <Navigation
      aria-label="Main navigation"
      pathname={pathname}
      items={[
        { href: "/dashboard", label: "Dashboard" },
        { href: "/ui", label: "UI" },
      ]}
      renderLink={(props) => <Link {...props} prefetch={false} />}
    />
  );
}

export function AppUserMenu({ displayName, email }) {
  const [signedOut, setSignedOut] = useState(false);

  return (
    <>
      <UserMenu
        displayName={displayName}
        email={email}
        aria-label="Account menu"
      >
        <DropdownMenuItem asChild className="min-h-11">
          <Link href="/profile" prefetch={false}>Profile</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => setSignedOut(true)} className="min-h-11">
          Sign out
        </DropdownMenuItem>
      </UserMenu>
      <span role="status" aria-label="Account action" className="sr-only">
        {signedOut ? "Signed out" : ""}
      </span>
    </>
  );
}
