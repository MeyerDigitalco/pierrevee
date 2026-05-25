"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/photography-classes", label: "Photography Classes" },
  { href: "/weddings", label: "Weddings" },
  { href: "/about", label: "About Pierre Vee" },
  { href: "/price-list", label: "Pricelist" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="bg-white border-b border-mid-gray sticky top-0 z-50 shadow-sm">
      {/* Top contact bar */}
      <div className="border-b border-mid-gray py-3 px-6">
        <div className="max-w-7xl mx-auto flex justify-center items-center gap-8">
          <a
            href="tel:+27827312925"
            className="flex items-center gap-2 text-charcoal/70 hover:text-navy text-sm font-sans transition-colors duration-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            082 731 2925
          </a>
          <a
            href="mailto:pierrevee1@gmail.com"
            className="flex items-center gap-2 text-charcoal/70 hover:text-navy text-sm font-sans transition-colors duration-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
            Pierrevee1@gmail.com
          </a>
        </div>
      </div>

      {/* Logo */}
      <div className="flex justify-center py-5 px-6">
        <Link href="/">
          <Image
            src="https://static.wixstatic.com/media/5632b9_960da1ab88484fb9adc49a9cfa3b929d~mv2.png/v1/fill/w_310,h_139,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/New%20sig1s%20PNG.png"
            alt="Pierre Vee Photography"
            width={200}
            height={90}
            className="h-16 w-auto object-contain"
            priority
          />
        </Link>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:flex justify-center items-center border-t border-mid-gray py-3 px-6">
        <div className="flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-navy hover:text-navy-dark text-xs tracking-[0.15em] uppercase font-sans font-medium px-4 py-2 transition-colors duration-200 hover:bg-navy-50 rounded"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile hamburger row */}
      <div className="md:hidden flex justify-between items-center border-t border-mid-gray px-6 py-3">
        <span className="text-navy text-xs tracking-widest uppercase font-sans font-medium">Menu</span>
        <button
          className="flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-px bg-charcoal transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-px bg-charcoal transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-px bg-charcoal transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-screen" : "max-h-0"
        } bg-white border-t border-mid-gray`}
      >
        <nav className="flex flex-col px-6 pb-6 pt-2 gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-navy hover:text-navy-dark text-xs tracking-[0.15em] uppercase font-sans font-medium py-3 border-b border-mid-gray hover:bg-navy-50 px-2 transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://wa.me/27827312925"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill text-center mt-4"
          >
            Book Now
          </a>
        </nav>
      </div>
    </header>
  );
}
