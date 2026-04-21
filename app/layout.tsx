import type { Metadata } from "next";
import { Providers } from "@/app/providers";
import "./globals.css";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "TON Arb Simulator",
  description: "Locked-scope tsTON arbitrage dashboard for TON.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
