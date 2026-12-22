"use client";

import React, { memo, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Home, Info, Mail, Ticket } from "lucide-react";

const partnerLogos = [
  { id: "sb", src: "/images/SB_LOGO.png", alt: "SB Logo" },
  { id: "ras", src: "/images/IEEE RAS white.png", alt: "IEEE RAS Logo" },
  { id: "ieee", src: "/images/ieee mb white png.png", alt: "IEEE Logo" },
];

const navLinks = [
  { id: "home", label: "Home", href: "#home", Icon: Home },
  { id: "about", label: "About Us", href: "#about", Icon: Info },
  { id: "events", label: "Events", href: "#events", Icon: Cpu },
  { id: "registration", label: "Registration", href: "#registration", Icon: Ticket },
  { id: "contact", label: "Contact Us", href: "#", Icon: Mail },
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
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    const sectionIds = ["home", "about", "events", "registration"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    label: string
  ) => {
    if (label === "Contact Us") {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent("open-contact"));
      return;
    }
    setActiveId(id);
  };

  return (
    <>
      <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-7xl">
        <nav
          aria-label="Primary Navigation"
          style={liquidGlassStyle}
          className="hidden md:block w-full rounded-full px-5 sm:px-6 lg:px-8"
        >
          <div className="flex justify-between items-center h-14 w-full gap-4">
            <div className="flex items-center gap-3 lg:gap-4 xl:gap-7">
              <span className="text-[#EBF2EE] font-robox font-extralight text-xl lg:text-[28px] leading-none tracking-wider whitespace-nowrap translate-y-[2px] lg:translate-y-[3px]">
                AUTONOVA
              </span>

              <div className="flex items-center gap-3 lg:gap-4 xl:gap-7">
                {partnerLogos.map((logo) => (
                  <img
                    key={logo.id}
                    src={logo.src}
                    alt={logo.alt}
                    className="h-6 lg:h-8 w-auto object-contain hover:opacity-75 transition-opacity cursor-pointer"
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-shrink-0 items-center justify-end gap-3 lg:gap-4 xl:gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.id, link.label)}
                  className="text-[#EBF2EE] hover:text-[#389E44] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#389E44] transition-colors duration-200 text-[11px] lg:text-xs font-bold font-motivate tracking-[0.14em] lg:tracking-[0.18em] uppercase cursor-pointer whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </nav>

        <div className="flex md:hidden items-center justify-between gap-2 w-full">
          <a
            href="#home"
            aria-label="Go to home"
            onClick={() => setActiveId("home")}
            style={liquidGlassStyle}
            className="h-11 px-4 rounded-full flex items-center shrink-0 cursor-pointer active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389E44]"
          >
            <span className="text-[#EBF2EE] font-robox font-extralight text-sm sm:text-base leading-none tracking-wider whitespace-nowrap translate-y-[1px]">
              AUTONOVA
            </span>
          </a>

          <div
            style={liquidGlassStyle}
            className="h-11 px-3.5 rounded-full flex items-center gap-2.5 shrink-0"
          >
            {partnerLogos.map((logo) => (
              <img
                key={logo.id}
                src={logo.src}
                alt={logo.alt}
                className="h-[18px] w-auto max-w-[16vw] object-contain flex-shrink hover:opacity-75 transition-opacity cursor-pointer"
              />
            ))}
          </div>
        </div>
      </header>

      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-[360px]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#389E44]/10 blur-2xl -z-10 rounded-full pointer-events-none"
        />
        <div
          style={liquidGlassStyle}
          className="relative flex justify-around items-center py-2.5 px-3 rounded-full"
        >
          {navLinks.map(({ id, label, href, Icon }) => {
            const isActive = activeId === id;
            return (
              <a
                key={id}
                href={href}
                aria-label={label}
                aria-current={isActive ? "page" : undefined}
                onClick={(e) => handleLinkClick(e, id, label)}
                className="relative flex flex-col items-center justify-center p-2.5 rounded-full transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389E44]"
              >
                {isActive && (
                  <motion.div
                    layoutId="mobileActiveTabPill"
                    className="absolute inset-0 bg-[#389E44]/20 rounded-full border border-[#389E44]/40"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
                <motion.div
                  animate={{ scale: isActive ? 1.12 : 1, y: isActive ? -1 : 0 }}
                  whileTap={{ scale: 0.9 }}
                  className={`relative z-10 ${
                    isActive ? "text-[#389E44]" : "text-[#8FA396]"
                  }`}
                >
                  <Icon className="w-5 h-5 stroke-[2.2]" aria-hidden="true" />
                </motion.div>
                {isActive && (
                  <motion.span
                    layoutId="mobileActiveTabDot"
                    className="absolute -bottom-0.5 w-1 h-1 rounded-full bg-[#EC1D24] shadow-[0_0_6px_rgba(236,29,36,0.9)]"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
});

export default Navbar;
