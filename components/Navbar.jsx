"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon, Github } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const [isMounted, setIsMounted] = useState(false);

  // Initialize theme after component mounts to avoid hydration mismatch
  useEffect(() => {
    setIsMounted(true);
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);

  const toggleTheme = useCallback(() => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("theme", newTheme);
  }, [theme]);

  const closeMobileMenu = useCallback(() => {
    setIsMobileOpen(false);
  }, []);

  const links = [
    { href: "/", label: "Home" },
    { href: "/interview", label: "Topics" },
    { href: "/resources", label: "Resources" },
    { href: "/about", label: "About" },
  ];

  // Don't render theme-dependent icons during SSR to avoid hydration mismatch
  const ThemeIcon = theme === "light" ? Moon : Sun;

  // Helper function to check if link is active
  const isActiveLink = (href) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  // Don't render anything until mounted to avoid hydration issues
  if (!isMounted) {
    return (
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur border-b">
        <div className="container mx-auto flex items-center justify-between px-4 h-14">
          {/* Logo skeleton */}
          <div className="font-bold text-xl tracking-tight flex items-center gap-1">
            <span className="text-primary">Dev</span>Friend
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur border-b supports-backdrop-blur:bg-background/60">
      <div className="container mx-auto flex items-center justify-between px-4 h-14">
        {/* Logo */}
        <Link 
          href="/" 
          className="font-bold text-xl tracking-tight flex items-center gap-1 hover:opacity-80 transition-opacity"
          aria-label="DevFriend Home"
        >
          <span className="text-primary">Dev</span>Friend
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors duration-200 px-2 py-1 rounded-md ${
                isActiveLink(link.href)
                  ? "text-primary font-medium bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              }`}
              aria-current={isActiveLink(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}

          {/* GitHub Link */}
          <a
            href="https://github.com/suraj-savle/devfriend"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-md hover:bg-accent"
            title="View on GitHub"
            aria-label="View source code on GitHub"
          >
            <Github className="w-5 h-5" />
          </a>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-md hover:bg-accent"
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            aria-label={`Toggle ${theme === "light" ? "dark" : "light"} mode`}
          >
            <ThemeIcon className="w-5 h-5" />
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden text-muted-foreground hover:text-foreground transition-colors p-2 rounded-md hover:bg-accent"
          aria-label={isMobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileOpen}
          aria-controls="mobile-menu"
        >
          {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div 
          id="mobile-menu"
          className="md:hidden bg-background border-t animate-in slide-in-from-top duration-300"
        >
          <nav className="flex flex-col px-4 py-3 space-y-3" aria-label="Mobile navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors duration-200 px-3 py-2 rounded-md ${
                  isActiveLink(link.href)
                    ? "text-primary font-medium bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
                onClick={closeMobileMenu}
                aria-current={isActiveLink(link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 pt-2 mt-2 border-t">
              <a
                href="https://github.com/suraj-savle/devfriend"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-md hover:bg-accent flex-1 flex justify-center"
                title="View on GitHub"
                aria-label="View source code on GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <button
                onClick={toggleTheme}
                className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-md hover:bg-accent flex-1 flex justify-center"
                title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                aria-label={`Toggle ${theme === "light" ? "dark" : "light"} mode`}
              >
                <ThemeIcon className="w-5 h-5" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}