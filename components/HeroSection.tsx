"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-[100svh] bg-[#080D0A] flex flex-col items-center justify-between pt-[calc(5.25rem+env(safe-area-inset-top))] sm:pt-24 pb-[calc(6.25rem+env(safe-area-inset-bottom))] md:pb-6 px-5 sm:px-10 lg:px-16"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 45%, rgba(46, 125, 50, 0.22), #080D0A 75%)",
      }}
    >
      <div className="w-full max-w-7xl flex flex-wrap justify-between items-center gap-2">
        <span className="text-[#8FA396] text-[clamp(8.5px,2.4vw,12px)] tracking-[0.12em] sm:tracking-[0.22em] uppercase font-motivate whitespace-nowrap">
          Supported by IEEE RAS
        </span>
        <span className="bg-[#EC1D24] border border-[#EC1D24] text-[#EBF2EE] text-[clamp(8.5px,2.4vw,12px)] font-bold tracking-[0.12em] sm:tracking-[0.2em] uppercase font-motivate px-2.5 sm:px-3 py-1 rounded-sm text-right whitespace-nowrap">
          Chapter Initiative Grant
        </span>
      </div>

      <div className="flex flex-col items-center justify-center flex-1 w-full max-w-5xl text-center gap-[clamp(0.75rem,2.2svh,1.5rem)] py-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 font-motivate text-[clamp(9.5px,2.5vw,12px)] uppercase tracking-[clamp(0.18em,0.6vw,0.3em)] text-[#8C9BA5]"
        >
          <span aria-hidden="true" className="h-px w-5 sm:w-6 bg-[#26382D]" />
          <span>JAN 8, 9 &amp; 10, 2027</span>
          <span aria-hidden="true" className="h-px w-5 sm:w-6 bg-[#26382D]" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="leading-none font-extralight text-[#EBF2EE] select-none font-robox tracking-[-0.01em]"
          style={{
            fontSize: "clamp(24px, 10.5vw, 160px)",
            textShadow:
              "0 2px 24px rgba(140, 155, 165, 0.28), 0 0 42px rgba(56, 158, 68, 0.14)",
          }}
        >
          AUTONOVA
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-3 sm:gap-5 w-full max-w-2xl"
        >
          <span aria-hidden="true" className="hidden sm:block h-px flex-1 bg-[#26382D]" />
          <h2
            className="text-[#389E44] font-motivate font-bold uppercase tracking-[clamp(0.12em,0.6vw,0.34em)] text-[clamp(9.5px,2.8vw,16px)] whitespace-nowrap"
            style={{
              textShadow: "0 0 20px rgba(56, 158, 68, 0.25)",
            }}
          >
            Autonomous Systems Conclave
          </h2>
          <span aria-hidden="true" className="hidden sm:block h-px flex-1 bg-[#26382D]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 sm:gap-2.5 rounded-full border border-[#26382D] bg-[#111C15]/85 px-3.5 sm:px-4 py-1.5 backdrop-blur-sm"
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#EC1D24]" />
          <p className="font-motivate text-[clamp(9px,2.5vw,12px)] uppercase tracking-[clamp(0.1em,0.4vw,0.18em)] text-[#EBF2EE] whitespace-nowrap">
            By <span className="font-bold">IEEE RAS SBC GECI</span>
            <span className="mx-1.5 sm:mx-2 text-[#8C9BA5]">•</span>
            <span className="text-[#8FA396]">GEC Idukki</span>
          </p>
        </motion.div>
      </div>

      <div className="w-full max-w-7xl flex flex-wrap justify-between items-center gap-x-4 gap-y-1 border-t border-[#26382D]/60 pt-3.5 sm:pt-4">
        <span className="text-[#8FA396] text-[clamp(8.5px,2.4vw,12px)] tracking-[0.1em] sm:tracking-[0.2em] uppercase font-motivate">
          Government Engineering College, Idukki
        </span>
        <a
          href="#highlights"
          className="inline-flex items-center gap-1.5 text-[#8FA396] hover:text-[#389E44] transition-colors duration-200 text-[clamp(8.5px,2.4vw,12px)] tracking-[0.1em] sm:tracking-[0.2em] uppercase font-motivate whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389E44]"
        >
          <span>Scroll</span>
          <ChevronDown size={14} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
