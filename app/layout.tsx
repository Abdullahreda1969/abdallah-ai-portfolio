import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdullah Reda | AI Systems Engineer",
  description:
    "Senior Full-Stack & AI Engineer specializing in AI Agents, SaaS Platforms, Cloud Architecture, and Modern Web Applications.",
  keywords: [
    "AI Engineer",
    "AI Agents",
    "Full Stack Developer",
    "Next.js",
    "Node.js",
    "SaaS",
    "TypeScript",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}