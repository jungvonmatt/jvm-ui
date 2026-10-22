import "./globals.css";

export const metadata = {
  title: "Packed package consumer",
  icons: { icon: "data:," },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-canvas text-body">{children}</body>
    </html>
  );
}
