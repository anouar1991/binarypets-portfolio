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
  title: "BinaryPets - AI Agent Boutique",
  description: "Premium AI agents for your business needs",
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
