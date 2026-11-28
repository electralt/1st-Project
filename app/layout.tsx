import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Edge A/B Testing Benchmark",
  description: "Next.js App Router A/B testing benchmark with Edge Config",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
