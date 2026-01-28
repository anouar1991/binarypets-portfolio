"use client";

import { useState, useEffect, useCallback } from "react";

interface LayoutProps {
  children: React.ReactNode;
}

const navLinks = [
  { name: "Hero", href: "#hero", id: "hero" },
  { name: "Services", href: "#services", id: "services" },
  { name: "Case Studies", href: "#case-studies", id: "case-studies" },
  { name: "Demo", href: "#demo", id: "demo" },
  { name: "Contact", href: "#contact", id: "contact" },
];

export default function Layout({ children }: LayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");

  // Smooth scroll handler
  const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);

    if (element) {
      const headerOffset = 64; // Height of fixed header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }

    // Close mobile menu after navigation
    setIsMobileMenuOpen(false);
  }, []);

  // Scroll spy to detect active section
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-50% 0px -50% 0px", // Trigger when section is in middle of viewport
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections
    navLinks.forEach((link) => {
      const element = document.getElementById(link.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-transparent relative z-10">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-space-blue/90 backdrop-blur-sm border-b border-electric-cyan/20">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, "#hero")}
              className="flex items-center gap-2"
            >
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
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`font-mono text-sm transition-colors ${
                    activeSection === link.id
                      ? "text-electric-cyan"
                      : "text-gray-300 hover:text-electric-cyan"
                  }`}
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
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`font-mono text-sm transition-colors py-2 ${
                      activeSection === link.id
                        ? "text-electric-cyan"
                        : "text-gray-300 hover:text-electric-cyan"
                    }`}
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

            {/* Footer Links - wrap on mobile */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              {navLinks.slice(1).map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-xs md:text-sm text-gray-400 hover:text-electric-cyan transition-colors font-sans"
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
