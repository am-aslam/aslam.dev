import "@fontsource/orbitron/400.css";
import "@fontsource/orbitron/600.css";
import "@fontsource/orbitron/700.css";
import "@fontsource/orbitron/900.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammed Aslam | AI Engineer",
  description:
    "Premium futuristic portfolio for Muhammed Aslam, AI/ML Engineer focused on Generative AI, RAG pipelines, agentic workflows, and LLM systems.",
  authors: [{ name: "Muhammed Aslam" }],
  openGraph: {
    title: "Muhammed Aslam | AI Engineer",
    description:
      "Building agentic AI systems, production RAG pipelines, and scalable future tech.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
