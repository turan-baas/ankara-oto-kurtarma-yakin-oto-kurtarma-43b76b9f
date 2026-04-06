"use client";

import { useState, useEffect } from "react";

const links = [
  { label: "Ana Sayfa", href: "#hero" },
  { label: "Hakkımızda", href: "#about" },
  { label: "Hizmetler", href: "#services" },
  { label: "Yorumlar", href: "#reviews" },
  { label: "İletişim", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#hero"
            className="font-[family-name:var(--font-playfair)] text-xl font-bold tracking-tight"
          >
            <span className={scrolled ? "text-primary" : "text-white"}>
              Ankara{" "}
            </span>
            <span className="text-accent">Oto Kurtarma</span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-10">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link text-[0.8rem] uppercase tracking-[0.15em] font-medium transition-colors duration-300 ${
                  scrolled
                    ? "text-primary hover:text-accent"
                    : "text-white/90 hover:text-accent"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+905304354834"
              className="bg-accent text-white text-[0.8rem] uppercase tracking-[0.15em] font-medium px-7 py-2.5 rounded-full hover:bg-accent-dark hover:scale-[1.03] hover:shadow-xl transition-all duration-300"
            >
              Hemen Ara
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5 z-[60]"
            aria-label="Menüyü aç"
          >
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${
                mobileOpen
                  ? "rotate-45 translate-y-[4px] bg-white"
                  : scrolled
                    ? "bg-primary"
                    : "bg-white"
              }`}
            />
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${
                mobileOpen
                  ? "-rotate-45 -translate-y-[4px] bg-white"
                  : scrolled
                    ? "bg-primary"
                    : "bg-white"
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-[55] bg-primary/98 backdrop-blur-lg transition-all duration-500 lg:hidden ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="menu-item-animate text-white text-2xl font-[family-name:var(--font-playfair)] font-semibold tracking-wide hover:text-accent transition-colors"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+905304354834"
            onClick={() => setMobileOpen(false)}
            className="menu-item-animate mt-4 bg-accent text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:bg-accent-dark transition-all"
            style={{ animationDelay: "500ms" }}
          >
            Hemen Ara
          </a>
        </div>
      </div>
    </>
  );
}
