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
      className="bg-black py-24 sm:py-32 px-6 sm:px-10 lg:px-16 font-mono border-t border-zinc-900 overflow-hidden"
      style={{ perspective: 1200 }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <span className="text-xs font-mono tracking-[0.4em] text-neutral-500 uppercase block">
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
            borderColor: "#ffffff",
          }}
          className="relative w-full border border-white/40 bg-neutral-950 transition-all duration-300 flex flex-col md:flex-row items-stretch select-none"
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none opacity-[0.05] filter brightness-[0.3] z-0"
            style={{ backgroundImage: "url('/images/primeback.png')" }}
            aria-hidden="true"
          />

          <div className="hidden md:block absolute -top-3.5 right-[28%] w-7 h-7 bg-black border border-white/40 rounded-full z-20" />
          <div className="hidden md:block absolute -bottom-3.5 right-[28%] w-7 h-7 bg-black border border-white/40 rounded-full z-20" />

          <div className="flex-1 p-8 sm:p-10 flex flex-col justify-between relative z-10 border-b md:border-b-0 md:border-r border-dashed border-white/20">
            <div className="flex justify-between items-start gap-4 mb-8">
              <div className="space-y-1">
                <span className="text-[9px] sm:text-xs text-neutral-400 tracking-[0.3em] uppercase block font-bold">
                  IEEE RAS SBC GECT PRESENTS
                </span>
                <div className="h-[1px] w-12 bg-white/20 mt-1" />
              </div>
              <span className="text-[9px] tracking-widest text-white border border-white/40 px-2 py-0.5 uppercase">
                CHAPTER II
              </span>
            </div>

            <div className="mb-8">
              <h3 className="text-white font-robox text-5xl sm:text-7xl font-extralight tracking-widest leading-none">
                PRIM.E
              </h3>
              <p className="font-motivate text-neutral-300 text-sm sm:text-base tracking-[0.3em] uppercase mt-1">
                CHAPTER II CONCLAVE
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 text-[9px] sm:text-xs text-neutral-400 tracking-wider">
              <div className="space-y-1">
                <span className="text-neutral-500 block uppercase font-bold">
                  SCHEDULE DATE
                </span>
                <span className="text-white block font-bold uppercase flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                  11-12 JULY
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-neutral-500 block uppercase font-bold">
                  CONCLAVE VENUE
                </span>
                <span className="text-white block font-bold uppercase flex items-center gap-1 truncate">
                  <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                  GEC THRISSUR
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-neutral-500 block uppercase font-bold">
                  ADMISSION TYPE
                </span>
                <span className="text-white block font-bold uppercase flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-neutral-400 animate-pulse" />
                  ALL-ACCESS PASS
                </span>
              </div>
            </div>
          </div>

          <div className="w-full md:w-[28%] p-8 flex flex-col justify-between items-center text-center relative z-10 bg-neutral-950/40">
            <div className="space-y-1 mb-6">
              <span className="text-[8px] text-neutral-500 tracking-widest block uppercase font-bold">
                STUB IDENTIFIER
              </span>
              <span className="text-white text-[10px] font-bold tracking-widest block">
                TKT-RAS-0982-GECT
              </span>
            </div>

            <div className="w-full max-w-[150px] md:max-w-none px-4 flex flex-col items-center gap-2 mb-6">
              <div className="h-16 w-full flex items-stretch gap-[1.5px] bg-white/5 px-2 rounded-sm overflow-hidden border border-white/10">
                {Array.from({ length: 32 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-white flex-1"
                    style={{
                      width: i % 4 === 0 ? "3px" : i % 3 === 0 ? "1px" : "2px",
                      opacity: i % 5 === 0 ? 0.3 : i % 7 === 0 ? 0.5 : 0.9,
                    }}
                  />
                ))}
              </div>
              <span className="text-[8px] text-neutral-500 tracking-[0.3em] block uppercase">
                SECURE CONCLAVE PASS
              </span>
            </div>

            <div className="w-full">
              <button
                className="w-full bg-white text-black font-mono text-[10px] tracking-[0.2em] font-bold py-3 hover:bg-neutral-200 transition duration-300 uppercase rounded-none cursor-pointer"
                style={{
                  boxShadow:
                    "0 0 0 3px #000, 0 0 0 4px rgba(255,255,255,0.4)",
                }}
              >
                COMING SOON
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
