"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4">
      <nav
        className={`nav-pill flex items-center gap-8 px-7 py-3.5 transition-all duration-300 ${
          scrolled ? "shadow-2xl shadow-black/50" : ""
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1.5 shrink-0 group">
          <span
            className="font-signature text-[1.65rem] leading-none"
            style={{
              background: "linear-gradient(135deg, #e07b8a 0%, #D4C3A3 60%, #c4956a 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Bárbara Balduini
          </span>
          {/* Decorative swirl/butterfly element */}
          <svg
            className="w-6 h-6 opacity-80 group-hover:opacity-100 transition-opacity"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M12 4C8 4 4 7 4 11C4 13 5 14.5 6.5 15.5C7.5 16.2 9 16.5 10.5 16C9.5 14.5 9 12.5 9.5 10.5C10 8.5 11.5 7 12 7C12.5 7 14 8.5 14.5 10.5C15 12.5 14.5 14.5 13.5 16C15 16.5 16.5 16.2 17.5 15.5C19 14.5 20 13 20 11C20 7 16 4 12 4Z"
              fill="url(#swirl-grad)"
            />
            <path
              d="M12 16.5C11 18 10 19.5 10 21C10 22 10.8 22.5 12 22.5C13.2 22.5 14 22 14 21C14 19.5 13 18 12 16.5Z"
              fill="url(#swirl-grad)"
              opacity="0.7"
            />
            <defs>
              <linearGradient id="swirl-grad" x1="4" y1="4" x2="20" y2="22" gradientUnits="userSpaceOnUse">
                <stop stopColor="#e07b8a" />
                <stop offset="0.5" stopColor="#D4C3A3" />
                <stop offset="1" stopColor="#c4956a" />
              </linearGradient>
            </defs>
          </svg>
        </Link>

        {/* Divider */}
        <div className="h-4 w-px bg-black/10 dark:bg-white/10 hidden sm:block" />

        {/* Nav Links */}
        <div className="flex items-center gap-7">
          <Link href="/work" className="nav-link">
            Work
          </Link>
          <Link href="/about" className="nav-link">
            About
          </Link>
        </div>

        {/* CTA Button & Theme Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="w-9 h-9 rounded-full flex items-center justify-center border border-border-subtle text-text-secondary hover:text-accent hover:border-accent transition-colors"
            aria-label="Toggle theme"
          >
            {mounted && resolvedTheme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : mounted ? (
              <Moon className="w-4 h-4" />
            ) : (
              <div className="w-4 h-4" /> // placeholder to prevent layout shift
            )}
          </button>
          <Link href="/contact" className="btn-primary text-[0.72rem] hidden sm:block">
            Let&apos;s Talk
          </Link>
        </div>
      </nav>
    </header>
  );
}
