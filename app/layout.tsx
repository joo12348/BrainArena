import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BrainArena - Quiz Battle Platform",
  description: "Real-time quiz arena for students and teachers",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-zinc-50 text-zinc-900">
        {children}
      </body>
    </html>
  );
}
