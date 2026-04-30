"use client";

import Link from "next/link";

const footerLinks = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Behance",
    href: "https://behance.net",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029H23.7zM15.998 13c-.753-2.736 3.745-3.625 4.001-.626h-4V13zM9.999 11.5c1.381 0 2.5-1.119 2.5-2.5S11.38 6.5 9.999 6.5 7.5 7.619 7.5 9s1.119 2.5 2.499 2.5zm0-4c.827 0 1.5.673 1.5 1.5S10.826 10.5 9.999 10.5 8.5 9.827 8.5 9s.672-1.5 1.499-1.5zm.002 8.499H6.5V9.001c0-.275-.225-.5-.5-.5s-.5.225-.5.5V16H3.5V5.5h2v.875c.609-.756 1.516-1.375 2.5-1.375 1.381 0 2.5 1.119 2.5 2.5v8z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
];

const marqueeText = [
  "Let's create something",
  "·",
  "Fale comigo",
  "·",
  "Design with purpose",
  "·",
  "Let's create something",
  "·",
  "Fale comigo",
  "·",
  "Design with purpose",
  "·",
  "Let's create something",
  "·",
  "Fale comigo",
  "·",
  "Design with purpose",
  "·",
];

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg-primary">
      {/* Big CTA Section */}
      <div className="section-container py-24 lg:py-32 text-center">
        <p className="label-accent mb-6">Project in mind?</p>
        <h2 className="heading-section text-text-primary mb-4">
          Let&apos;s make your
          <br />
          <span className="text-gradient-accent">Product shine</span>
        </h2>
        <p className="text-body max-w-md mx-auto mb-10">
          Creative services to help your business and brand stand out.
        </p>
        <Link href="/contact" className="btn-primary inline-block text-sm">
          Get in touch
        </Link>
      </div>

      {/* Marquee Strip */}
      <div className="border-y border-border-subtle py-4 overflow-hidden bg-bg-secondary">
        <div className="marquee-track gap-8">
          {marqueeText.map((text, i) => (
            <span
              key={i}
              className={`font-sans text-sm font-medium whitespace-nowrap px-4 ${
                text === "·" ? "text-accent" : "text-text-secondary opacity-50"
              }`}
            >
              {text}
            </span>
          ))}
          {/* Duplicate for seamless loop */}
          {marqueeText.map((text, i) => (
            <span
              key={`dup-${i}`}
              className={`font-sans text-sm font-medium whitespace-nowrap px-4 ${
                text === "·" ? "text-accent" : "text-text-secondary opacity-50"
              }`}
            >
              {text}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="section-container py-7">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="font-signature text-xl text-accent/80 hover:text-accent transition-colors">
            Bárbara Balduini
          </Link>

          {/* Links */}
          <nav className="flex items-center gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-sans text-xs font-medium uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-8 h-8 rounded-full border border-border-subtle flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-text-primary transition-all duration-200"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border-subtle mt-6 pt-5 text-center">
          <p className="font-sans text-xs text-text-secondary opacity-50">
            © {new Date().getFullYear()} Bárbara Balduini. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
