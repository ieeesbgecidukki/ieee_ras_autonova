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
    <nav className="fixed top-0 w-full bg-[#080D0A]/82 backdrop-blur-md z-50 border-b border-[#26382D]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 w-full">
          <div className="hidden md:flex flex-shrink-0 items-center">
            <span className="text-[#EBF2EE] font-robox font-extralight text-lg lg:text-2xl tracking-widest whitespace-nowrap">
              AUTONOVA
            </span>
          </div>

          <div className="hidden md:flex flex-1 justify-evenly items-center">
            {desktopLogos.map((logo) => (
              <img
                key={logo.id}
                src={logo.src}
                alt={logo.alt}
                className={`${
                  logo.id === "sb" ? "h-8 lg:h-11" : "h-6 lg:h-9"
                } w-auto object-contain hover:opacity-75 transition-opacity cursor-pointer`}
              />
            ))}
          </div>

          <div className="flex md:hidden flex-1 items-center justify-between pr-4">
            {mobileLogos.map((logo) => (
              <img
                key={logo.id}
                src={logo.src}
                alt={logo.alt}
                className={`h-5 w-auto max-w-[20vw] object-contain flex-shrink hover:opacity-75 transition-opacity cursor-pointer${
                  logo.id === "sb" ? " scale-125" : ""
                }`}
              />
            ))}
          </div>

          <div className="flex-shrink-0 flex items-center justify-end">
            <div className="hidden md:flex items-center gap-3.5 lg:gap-6 xl:gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.label)}
                  className="text-[#EBF2EE] hover:text-[#389E44] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#389E44] transition-colors duration-200 text-[11px] lg:text-xs font-bold font-motivate tracking-[0.15em] lg:tracking-[0.18em] uppercase cursor-pointer whitespace-nowrap"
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

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-[#26382D]/60 pt-2">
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
      </div>
    </nav>
  );
});

export default Navbar;
