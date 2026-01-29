import React from "react";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "City Hospital - Hospital Management System",
  description:
    "Hospital Management System - Book appointments, manage prescriptions, and access healthcare services",
  generator: "v0.app",
  keywords: [
    "hospital",
    "healthcare",
    "appointments",
    "e-card",
    "prescriptions",
    "HMS",
  ],
};

export const viewport: Viewport = {
  themeColor: "#0d47a1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
