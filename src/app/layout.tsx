import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KeyRouter — Bring Your Own AI Keys. Never Hit a Quota Wall Again.",
  description:
    "Route all your AI requests through a single endpoint. Automatic key failover across 7 providers with zero downtime. BYOK — no markup on API calls.",
  metadataBase: new URL("https://keyrouter.dev"),
  keywords: [
    "AI API gateway",
    "API key manager",
    "BYOK",
    "rate limit failover",
    "OpenAI proxy",
    "LLM router",
    "API key rotation",
    "multi-provider AI",
  ],
  authors: [{ name: "KeyRouter" }],
  openGraph: {
    title: "KeyRouter — BYOK AI Gateway",
    description:
      "Bring your own AI keys. Automatic failover across 7 providers. Single endpoint, zero downtime.",
    url: "https://keyrouter.dev",
    siteName: "KeyRouter",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KeyRouter — BYOK AI Gateway",
    description:
      "Bring your own AI keys. Automatic failover. Single endpoint for 7 providers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
