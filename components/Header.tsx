"use client";

import { useState, useEffect } from "react";
import { Menu, X, Mountain } from "lucide-react";

interface HeaderProps {
  onBookNow: () => void;
}

export default function Header({ onBookNow }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Tours", href: "#tours" },
    { label: "Why Us", href: "#why-us" },
    { label: "Reviews", href: "#reviews" },
  ];

  return (
    <>
      <header
        id="header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
          scrolled
            ? "bg-dark/95 backdrop-blur-2xl shadow-2xl shadow-dark/20 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="relative">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 ${scrolled ? "shadow-lg shadow-primary/20" : ""}`}>
                  <Mountain className="w-5 h-5 text-white" />
                </div>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary to-primary-light opacity-0 group-hover:opacity-40 blur-xl transition-opacity duration-500" />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg tracking-tight leading-none">
                  NORA TOUR
                </span>
                <span className="text-primary-light text-[10px] tracking-[0.3em] uppercase font-medium">
                  Mongolia
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="relative px-5 py-2.5 text-sm font-medium text-white/70 hover:text-white transition-all duration-400 group"
                >
                  {link.label}
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary-light to-accent rounded-full group-hover:w-2/3 transition-all duration-500" />
                </a>
              ))}
              <div className="w-px h-6 bg-white/10 mx-3" />
              <button
                onClick={onBookNow}
                className="ml-2 group relative px-7 py-2.5 overflow-hidden bg-gradient-to-r from-primary to-primary-light text-white text-sm font-semibold rounded-full transition-all duration-500 cursor-pointer hover:shadow-xl hover:shadow-primary/30"
              >
                <span className="relative z-10">Book Now</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-light to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </button>
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden relative w-11 h-11 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-all cursor-pointer"
              aria-label="Toggle menu"
            >
              <div className="relative w-5 h-5">
                <Menu className={`absolute inset-0 w-5 h-5 transition-all duration-300 ${mobileMenuOpen ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100"}`} />
                <X className={`absolute inset-0 w-5 h-5 transition-all duration-300 ${mobileMenuOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0"}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden absolute top-full left-0 right-0 transition-all duration-500 ${
            mobileMenuOpen
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          <div className="mx-4 mt-3 rounded-2xl overflow-hidden glass-dark">
            <div className="p-2">
              {navLinks.map((link, i) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-5 py-3.5 text-white/80 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300"
                  style={{ transitionDelay: `${i * 50}ms` }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-light/50" />
                  {link.label}
                </a>
              ))}
            </div>
            <div className="p-3 pt-0">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookNow();
                }}
                className="w-full py-3.5 bg-gradient-to-r from-primary to-primary-light text-white font-semibold rounded-xl cursor-pointer shadow-lg shadow-primary/20"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Back to top button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-xl shadow-primary/30 transition-all duration-500 cursor-pointer hover:bg-primary-light hover:scale-110 ${
          scrolled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        aria-label="Back to top"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </>
  );
}
