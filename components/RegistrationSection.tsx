"use client";

import { memo, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Coffee } from "lucide-react";

const passes = [
  {
    name: "IEEE RAS MEMBER PASS",
    earlyBirdPrice: "₹349",
    originalPrice: "₹449",
    badge: "EARLY BIRD • SAVE ₹100",
    tagline: "JAN 8–10, 2027 • GEC IDUKKI",
    benefits: "Full access to hands-on workshops, sessions, activities & certification",
    serial: "ANV-GECI-0001",
  },
  {
    name: "IEEE MEMBER PASS",
    earlyBirdPrice: "₹599",
    originalPrice: "₹699",
    badge: "EARLY BIRD • SAVE ₹100",
    tagline: "JAN 8–10, 2027 • GEC IDUKKI",
    benefits: "Full access to hands-on workshops, sessions, activities & certification",
    serial: "ANV-GECI-0002",
  },
  {
    name: "OPEN / NON-IEEE PASS",
    earlyBirdPrice: "₹699",
    originalPrice: "₹799",
    badge: "EARLY BIRD • SAVE ₹100",
    tagline: "JAN 8–10, 2027 • GEC IDUKKI",
    benefits: "Full access to hands-on workshops, sessions, activities & certification",
    serial: "ANV-GECI-0003",
  },
];

const RegistrationSection = memo(function RegistrationSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(titleRef, { once: true, margin: "-50px" });

  return (
    <section
      id="registration"
      className="bg-[#080D0A] py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-t border-[#26382D]"
    >
      <div className="max-w-4xl mx-auto flex flex-col justify-center">
        <motion.h2
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-[#EBF2EE] text-[clamp(20px,8vw,96px)] font-extralight tracking-[-0.02em] sm:tracking-tight font-robox text-center mb-6 uppercase whitespace-nowrap"
        >
          REGISTRATION
        </motion.h2>

        <div className="flex justify-center mb-14">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#26382D] bg-[#111C15] px-4 py-1.5 font-motivate">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#EC1D24] animate-pulse shadow-[0_0_8px_rgba(236,29,36,0.85)]"
            />
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#EBF2EE]">
              Early Bird Registration Live
            </span>
            <span className="text-[#8C9BA5] hidden sm:inline">•</span>
            <span className="text-[11px] tracking-[0.16em] uppercase text-[#389E44] hidden sm:inline">
              Discounted Rate Active
            </span>
          </div>
        </div>

        <div className="space-y-6">
          {passes.map((pass, index) => (
            <motion.div
              key={pass.name}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{
                x: 8,
                borderColor: "#389E44",
                backgroundColor: "#1B2B21",
                boxShadow: "0 0 26px rgba(56, 158, 68, 0.2)",
              }}
              className="w-full doom-armor-card rounded-xl relative overflow-hidden flex flex-col md:flex-row justify-between items-stretch transition-all duration-300 group cursor-pointer font-motivate"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 flex justify-center md:inset-x-auto md:right-[28%] top-1/2 -translate-y-1/2 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity duration-500 z-0 select-none pointer-events-none md:pr-6"
              >
                <span className="font-robox font-extralight text-[#EBF2EE] text-[clamp(22px,7.5vw,48px)] tracking-[0.04em] sm:tracking-widest uppercase whitespace-nowrap">
                  AUTONOVA
                </span>
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-dashed border-[#8C9BA5]/50 relative z-10 flex-1">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-2 text-[8px] tracking-[0.25em] text-[#8FA396] uppercase group-hover:text-[#EBF2EE] transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#EC1D24] animate-pulse shadow-[0_0_8px_rgba(236,29,36,0.85)]" />
                      {pass.tagline}
                    </span>
                    <span
                      className={`text-[8px] tracking-[0.2em] uppercase font-bold px-1.5 py-0.5 ${
                        index === 0
                          ? "bg-[#EC1D24] text-[#EBF2EE]"
                          : "bg-[#EC1D24]/12 border border-[#EC1D24]/45 text-[#EC1D24]"
                      }`}
                    >
                      {pass.badge}
                    </span>
                  </div>
                  <h3 className="text-[#EBF2EE] font-robox text-2xl sm:text-3xl tracking-widest uppercase">
                    {pass.name}
                  </h3>
                  <p className="text-xs text-[#8FA396] tracking-wide pt-1">
                    {pass.benefits}
                  </p>
                </div>

                <div className="flex flex-wrap items-end justify-between gap-4 mt-8">
                  <div className="flex flex-wrap items-baseline gap-3 leading-none">
                    <span
                      className="text-xl sm:text-2xl font-bold leading-none text-[#8FA396]/75 line-through decoration-[#EC1D24]/85 decoration-2"
                      aria-label={`Original main registration price ${pass.originalPrice}`}
                    >
                      {pass.originalPrice}
                    </span>
                    <span className="text-4xl sm:text-5xl font-extrabold leading-none text-[#EBF2EE]">
                      {pass.earlyBirdPrice}
                    </span>
                    <span className="text-[10px] leading-none text-[#389E44] font-bold tracking-[0.18em] uppercase">
                      / EARLY BIRD
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#26382D] bg-[#080D0A]/75 px-2.5 py-1.5 text-[10px] leading-none tracking-[0.16em] uppercase text-[#8FA396]">
                    <Coffee
                      size={12}
                      className="text-[#389E44] shrink-0 -translate-y-[0.5px]"
                      aria-hidden="true"
                    />
                    <span className="translate-y-[1px]">Refreshments Provided</span>
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 bg-[#080D0A]/35 flex flex-col justify-between items-center md:items-end text-center md:text-right relative z-10 md:w-[28%] gap-6">
                <div className="hidden sm:flex flex-col items-end gap-2 opacity-40 group-hover:opacity-85 transition-opacity duration-300 w-full max-w-[140px]">
                  <div className="h-8 w-full flex items-stretch gap-[2px]">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div
                        key={i}
                        className={`flex-1 ${
                          i % 8 === 0 ? "bg-[#389E44]" : "bg-[#8C9BA5]"
                        }`}
                        style={{
                          width: i % 3 === 0 ? "3px" : "1px",
                          opacity: i % 5 === 0 ? 0.35 : 1,
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-[8px] text-[#EC1D24] font-bold tracking-[0.3em]">
                    {pass.serial}
                  </span>
                </div>

                <button
                  onClick={() =>
                    window.open(
                      "https://ieee-ras-sbc-geci.vercel.app/",
                      "_blank",
                      "noopener,noreferrer"
                    )
                  }
                  className="w-full doom-cta font-robox text-[10px] tracking-[0.2em] font-bold py-3 uppercase cursor-pointer rounded-none"
                >
                  CLAIM EVENT PASS
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default RegistrationSection;
