import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "For Alina, Jon & Walnut | Merry Christmas",
  description: "A little Christmas card for Alina, Jon, and Walnut.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
