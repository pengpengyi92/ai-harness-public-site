import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Harness - The Execution System of Model Intelligence",
  description:
    "A public research-engineering site on AI Harness: how model intelligence becomes reliable task execution through tools, context, feedback, evaluation, and delivery.",
  keywords: [
    "AI Harness",
    "Agent Harness",
    "AI Agents",
    "Coding Agents",
    "Model Execution",
    "Claude Code",
    "Codex",
    "Tool Use",
    "AI Infrastructure",
    "Quant Systems",
    "Trading Systems"
  ],
  openGraph: {
    title: "AI Harness - The Execution System of Model Intelligence",
    description:
      "How model intelligence becomes reliable task execution through tools, context, feedback, evaluation, and delivery.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
