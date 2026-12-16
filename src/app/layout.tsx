import type { Metadata } from "next";
import { displayFont, bodyFont, monoFont } from "@/styles/fonts";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cj Nnemeka, Product Designer & Developer",
  description: "I design, architect and build complete products alone. NoelX is live: a HIPAA-compliant patient recovery platform built solo in two months. Booking builds for Q1 2027.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}>
      <body>
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
