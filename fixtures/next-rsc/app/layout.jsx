import Link from "next/link";
import { Header } from "@jungvonmatt/ui";
import { AppNavigation, AppUserMenu } from "./header-controls";
import "./globals.css";

export const metadata = {
  title: "Packed package consumer",
  icons: { icon: "data:," },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-canvas text-body">
        <Header
          productName="Offers"
          homeHref="/"
          renderBrandLink={(props) => <Link {...props} prefetch={false} />}
          navigation={<AppNavigation />}
          userMenu={
            <AppUserMenu
              displayName="Alexandra Morgan-Smith with a longer display name"
              email="alexandra.morgan-smith-with-a-long-email-address@example.com"
            />
          }
        />
        {children}
      </body>
    </html>
  );
}
