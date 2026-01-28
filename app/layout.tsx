import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Layout from "@/components/Layout";
import MouseDebug from "@/components/MouseDebug";
import CircuitBackground from "@/components/CircuitBackground";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://binarypets.ai"),
  title: {
    default: "BinaryPets - AI Agent Boutique",
    template: "%s | BinaryPets",
  },
  description:
    "Deploy your first digital companion. BinaryPets crafts premium AI agents using FastAPI, LangGraph, and modern architectures. From Retrievers to Architects, we build intelligent automation that works.",
  keywords: [
    "AI agents",
    "AI automation",
    "LangGraph",
    "FastAPI",
    "AI boutique",
    "digital assistants",
    "machine learning",
    "AI development",
    "custom AI solutions",
  ],
  authors: [{ name: "BinaryPets", url: "https://binarypets.ai" }],
  creator: "BinaryPets",
  publisher: "BinaryPets",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://binarypets.ai",
    siteName: "BinaryPets",
    title: "BinaryPets - AI Agent Boutique",
    description:
      "Deploy your first digital companion. Premium AI agents crafted with FastAPI, LangGraph, and modern architectures.",
    // Uses Next.js dynamic OG image generation (app/opengraph-image.tsx)
  },
  twitter: {
    card: "summary_large_image",
    title: "BinaryPets - AI Agent Boutique",
    description:
      "Deploy your first digital companion. Premium AI agents crafted with FastAPI, LangGraph, and modern architectures.",
    // Uses Next.js dynamic Twitter image generation (app/twitter-image.tsx)
    creator: "@binarypets",
  },
  alternates: {
    canonical: "https://binarypets.ai",
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-space-blue text-white font-sans">
        <CircuitBackground />
        <Layout>{children}</Layout>
        <MouseDebug />
      </body>
    </html>
  );
}
