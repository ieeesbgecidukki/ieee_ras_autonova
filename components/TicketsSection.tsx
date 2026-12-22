"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, MapPin, Zap } from "lucide-react";

export default function TicketsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section
      id="tickets"
      className="bg-[#080D0A] py-24 sm:py-32 px-6 sm:px-10 lg:px-16 font-mono border-t border-[#26382D] overflow-hidden"
      style={{ perspective: 1200 }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <span className="text-xs font-mono tracking-[0.4em] text-[#8C9BA5] uppercase block">
            ADMISSION PORTAL
          </span>
        </div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          whileHover={{
            scale: 1.02,
            rotateY: 4,
            rotateX: -2,
            borderColor: "#389E44",
            boxShadow: "0 0 32px rgba(56, 158, 68, 0.22)",
          }}
          className="relative w-full doom-armor-card hover:bg-[#1B2B21] transition-all duration-300 flex flex-col md:flex-row items-stretch select-none overflow-hidden"
        >
          <div
            className="absolute inset-0 pointer-events-none opacity-25 z-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(38, 56, 45, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(38, 56, 45, 0.45) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
            aria-hidden="true"
          />

          <div className="hidden md:block absolute -top-3.5 right-[28%] w-7 h-7 bg-[#080D0A] border border-[#26382D] rounded-full z-20" />
          <div className="hidden md:block absolute -bottom-3.5 right-[28%] w-7 h-7 bg-[#080D0A] border border-[#26382D] rounded-full z-20" />

          <div className="flex-1 p-5 sm:p-10 flex flex-col justify-between relative z-10 border-b md:border-b-0 md:border-r border-dashed border-[#8C9BA5]/50">
            <div className="flex justify-between items-start gap-4 mb-8">
              <div className="space-y-1">
                <span className="text-[9px] sm:text-xs text-[#8FA396] tracking-[0.3em] uppercase block font-bold">
                  IEEE RAS SBC GECI PRESENTS
                </span>
                <div className="h-[1px] w-12 bg-[#8C9BA5]/40 mt-1" />
              </div>
              <span className="text-[9px] tracking-widest text-[#389E44] border border-[#389E44]/60 bg-[#080D0A]/60 px-2 py-0.5 uppercase font-bold">
                RAS INITIATIVE GRANT
              </span>
            </div>

            <div className="mb-8">
              <h3 className="text-[#EBF2EE] font-robox text-[clamp(22px,7.2vw,60px)] font-extralight tracking-[0.04em] sm:tracking-widest leading-none whitespace-nowrap">
                AUTONOVA
              </h3>
              <p className="font-motivate text-[#8FA396] text-xs sm:text-base tracking-[0.16em] sm:tracking-[0.25em] uppercase mt-1.5">
                ROBOTICS &amp; AUTONOMOUS SYSTEMS
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-6 border-t border-[#26382D] text-[9px] sm:text-xs text-[#8FA396] tracking-wider">
              <div className="space-y-1">
                <span className="text-[#8FA396] block uppercase font-bold">
                  EVENT DATES
                </span>
                <span className="text-[#EBF2EE] block font-bold uppercase flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 shrink-0 text-[#8C9BA5]" />
                  JAN 8–10, 2027
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-[#8FA396] block uppercase font-bold">
                  CONCLAVE VENUE
                </span>
                <span className="text-[#EBF2EE] block font-bold uppercase flex items-center gap-1 truncate">
                  <MapPin className="w-3.5 h-3.5 shrink-0 text-[#8C9BA5]" />
                  GEC IDUKKI
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-[#8FA396] block uppercase font-bold">
                  ADMISSION TYPE
                </span>
                <span className="text-[#EC1D24] block font-bold uppercase flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 shrink-0 text-[#EC1D24] animate-pulse" />
                  ALL-ACCESS PASS
                </span>
              </div>
            </div>
          </div>

          <div className="w-full md:w-[28%] p-6 sm:p-8 flex flex-col justify-between items-center text-center relative z-10 bg-[#080D0A]/45">
            <div className="space-y-1 mb-6">
              <span className="text-[8px] text-[#8FA396] tracking-widest block uppercase font-bold">
                STUB IDENTIFIER
              </span>
              <span className="text-[#EC1D24] text-[10px] font-bold tracking-widest block">
                TKT-ANV-2027-GECI
              </span>
            </div>

            <div className="w-full max-w-[190px] md:max-w-none px-4 flex flex-col items-center gap-2 mb-6">
              <div className="h-16 w-full flex items-stretch gap-[1.5px] bg-[#080D0A]/60 px-2 rounded-sm overflow-hidden border border-[#26382D]">
                {Array.from({ length: 32 }).map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 ${
                      i % 9 === 0 ? "bg-[#389E44]" : "bg-[#8C9BA5]"
                    }`}
                    style={{
                      width: i % 4 === 0 ? "3px" : i % 3 === 0 ? "1px" : "2px",
                      opacity: i % 5 === 0 ? 0.35 : i % 7 === 0 ? 0.55 : 0.9,
                    }}
                  />
                ))}
              </div>
              <span className="text-[8px] text-[#8FA396] tracking-[0.26em] sm:tracking-[0.3em] block uppercase whitespace-nowrap">
                AUTONOVA-RAS-GECI
              </span>
            </div>

            <div className="w-full">
              <a
                href="#registration"
                className="block w-full doom-cta font-mono text-[10px] tracking-[0.2em] font-bold py-3 uppercase rounded-none cursor-pointer text-center"
                style={{
                  boxShadow:
                    "0 0 0 3px #080D0A, 0 0 0 4px rgba(56, 158, 68, 0.45)",
                }}
              >
                CLAIM EVENT PASS
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
