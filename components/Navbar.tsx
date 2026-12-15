"use client";

import React, { memo, useCallback, useState } from "react";
import { Menu, X } from "lucide-react";

const desktopLogos = [
  { id: "sb", src: "/images/SB_LOGO.png", alt: "SB Logo" },
  { id: "ras", src: "/images/IEEE RAS white.png", alt: "IEEE RAS Logo" },
  { id: "ieee", src: "/images/ieee mb white png.png", alt: "IEEE Logo" },
];

const mobileLogos = [
  { id: "sb", src: "/images/SB_LOGO.png", alt: "SB Logo" },
  { id: "autonova", src: "/images/pwl.png", alt: "AUTONOVA Main Logo" },
  { id: "ras", src: "/images/IEEE RAS white.png", alt: "IEEE RAS Logo" },
  { id: "ieee", src: "/images/ieee mb white png.png", alt: "IEEE Logo" },
];

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Registration", href: "#registration" },
  { label: "Contact Us", href: "#" },
];

const liquidGlassStyle: React.CSSProperties = {
  background:
    "linear-gradient(180deg, rgba(235, 242, 238, 0.14) 0%, rgba(17, 28, 21, 0.42) 100%)",
  backdropFilter: "blur(22px) saturate(160%)",
  WebkitBackdropFilter: "blur(22px) saturate(160%)",
  border: "1px solid rgba(235, 242, 238, 0.22)",
  boxShadow:
    "inset 0 1px 0.5px rgba(255, 255, 255, 0.35), inset 0 -1px 1px rgba(0, 0, 0, 0.45), 0 12px 32px rgba(0, 0, 0, 0.55)",
};

const Navbar = memo(function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = useCallback(() => setIsOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    label: string
  ) => {
    if (label === "Contact Us") {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent("open-contact"));
    }
  };

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-7xl">
      <nav
        aria-label="Primary Navigation"
        style={liquidGlassStyle}
        className="w-full rounded-full px-5 sm:px-6 lg:px-8"
      >
        <div className="flex justify-between items-center h-14 w-full gap-4">
          <div className="hidden md:flex items-center gap-3 lg:gap-4 xl:gap-7">
            <span className="text-[#EBF2EE] font-robox font-extralight text-xl lg:text-[28px] leading-none tracking-wider whitespace-nowrap translate-y-[2px] lg:translate-y-[3px]">
              AUTONOVA
            </span>

            <div className="flex items-center gap-3 lg:gap-4 xl:gap-7">
              {desktopLogos.map((logo) => (
                <img
                  key={logo.id}
                  src={logo.src}
                  alt={logo.alt}
                  className="h-6 lg:h-8 w-auto object-contain hover:opacity-75 transition-opacity cursor-pointer"
                />
              ))}
            </div>
          </div>

          <div className="flex md:hidden flex-1 items-center justify-between pr-4">
            {mobileLogos.map((logo) => (
              <img
                key={logo.id}
                src={logo.src}
                alt={logo.alt}
                className="h-5 w-auto max-w-[20vw] object-contain flex-shrink hover:opacity-75 transition-opacity cursor-pointer"
              />
            ))}
          </div>

          <div className="flex-shrink-0 flex items-center justify-end">
            <div className="hidden md:flex items-center gap-3 lg:gap-4 xl:gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.label)}
                  className="text-[#EBF2EE] hover:text-[#389E44] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#389E44] transition-colors duration-200 text-[11px] lg:text-xs font-bold font-motivate tracking-[0.14em] lg:tracking-[0.18em] uppercase cursor-pointer whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <button
              onClick={toggleMenu}
              className="md:hidden text-[#EBF2EE] hover:text-[#389E44] focus-visible:outline-2 focus-visible:outline-[#389E44] transition-colors duration-200 p-1 cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {isOpen && (
        <div
          style={liquidGlassStyle}
          className="md:hidden mt-3 rounded-3xl px-5 py-3 space-y-1.5"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block text-[#EBF2EE] hover:text-[#389E44] focus-visible:outline-2 focus-visible:outline-[#389E44] transition-colors duration-200 py-2 text-xs font-bold font-motivate tracking-widest uppercase cursor-pointer"
              onClick={(e) => {
                handleLinkClick(e, link.label);
                closeMenu();
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
});

export default Navbar;
