"use client";

import { useState } from "react";

interface LayoutProps {
  children: React.ReactNode;
}

const navLinks = [
  { name: "Hero", href: "#hero" },
  { name: "Services", href: "#services" },
  { name: "Case Studies", href: "#case-studies" },
  { name: "Demo", href: "#demo" },
  { name: "Contact", href: "#contact" },
];

export default function Layout({ children }: LayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-transparent relative z-10">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-space-blue/90 backdrop-blur-sm border-b border-electric-cyan/20">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="#hero" className="flex items-center gap-2">
              <span className="text-2xl font-mono font-bold text-electric-cyan">
                BinaryPets
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-mono text-sm text-gray-300 hover:text-electric-cyan transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="md:hidden p-2 text-gray-300 hover:text-electric-cyan"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-electric-cyan/20">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="font-mono text-sm text-gray-300 hover:text-electric-cyan transition-colors py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Main Content - with padding for fixed header */}
      <main className="flex-1 pt-16">{children}</main>

      {/* Footer */}
      <footer className="bg-space-blue-200 border-t border-electric-cyan/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Footer Logo */}
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-electric-cyan">
                BinaryPets
              </span>
              <span className="text-gray-500 text-sm">|</span>
              <span className="text-gray-400 text-sm font-sans">
                AI Agent Boutique
              </span>
            </div>

            {/* Footer Links */}
            <div className="flex gap-6">
              {navLinks.slice(1).map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-gray-400 hover:text-electric-cyan transition-colors font-sans"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <p className="text-gray-500 text-sm font-sans">
              © {new Date().getFullYear()} BinaryPets. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
