import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Psychology & Outer Beauty Quiz",
  description: "Discover how you perceive beauty through psychological analysis",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
