import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harsha Vardhan Badithaboina — Applied ML Engineer",
  description:
    "Research-to-production ML engineer building RAG, streaming anomaly detection, and LLM infrastructure.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="grain">{children}</body>
    </html>
  );
}