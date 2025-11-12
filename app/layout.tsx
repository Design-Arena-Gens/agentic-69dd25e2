import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Agentic Code Creator",
  description:
    "Unified online code creator with multi-provider LLM integration and live React preview."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-slate-950 text-white">
      <body className={`${inter.className} h-full antialiased`}>{children}</body>
    </html>
  );
}
