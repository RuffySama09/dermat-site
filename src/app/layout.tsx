import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ClientShell } from "@/components/animations/client-shell";
import { FloatingAppointment } from "@/components/layout/floating-appointment";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { createMetadata } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = createMetadata();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f2e9" },
    { media: "(prefers-color-scheme: dark)", color: "#11100f" }
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body>
        <ClientShell />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <FloatingAppointment />
      </body>
    </html>
  );
}
