"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#080D0A] flex flex-col items-center justify-between pt-22 sm:pt-24 pb-6 px-6 sm:px-10 lg:px-16"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 45%, rgba(46, 125, 50, 0.22), #080D0A 75%)",
      }}
    >
      <div className="w-full max-w-7xl flex justify-between items-center gap-4">
        <span className="text-[#8FA396] text-[11px] sm:text-xs tracking-[0.22em] uppercase font-motivate">
          Supported by IEEE RAS
        </span>
        <span className="bg-[#EC1D24] border border-[#EC1D24] text-[#EBF2EE] text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase font-motivate px-3 py-1 rounded-sm text-right whitespace-nowrap">
          Chapter Initiative Grant
        </span>
      </div>

      <div className="flex flex-col items-center justify-center flex-1 w-full max-w-5xl text-center py-2 sm:py-4">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="-mb-2 sm:-mb-3"
          style={{ width: "clamp(140px, 19vw, 250px)" }}
        >
          <Image
            src="/images/autonova3d.png"
            alt="AUTONOVA 3D Emblem"
            width={250}
            height={250}
            priority
            className="w-full h-auto object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="leading-none font-extralight text-[#EBF2EE] select-none font-robox tracking-[-0.01em]"
          style={{
            fontSize: "clamp(58px, 12.5vw, 156px)",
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
          className="mt-2 sm:mt-3 flex items-center justify-center gap-3 sm:gap-5 w-full max-w-2xl"
        >
          <span aria-hidden="true" className="hidden sm:block h-px flex-1 bg-[#26382D]" />
          <h2
            className="text-[#389E44] font-motivate font-bold uppercase tracking-[0.26em] sm:tracking-[0.34em] text-xs sm:text-sm md:text-base whitespace-nowrap"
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
          className="mt-3 inline-flex items-center gap-2.5 rounded-full border border-[#26382D] bg-[#111C15]/85 px-4 py-1.5 backdrop-blur-sm"
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#EC1D24]" />
          <p className="font-motivate text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#EBF2EE]">
            By <span className="font-bold">IEEE RAS SBC GECI</span>
            <span className="mx-2 text-[#8C9BA5]">•</span>
            <span className="text-[#8FA396]">GEC Idukki</span>
          </p>
        </motion.div>
      </div>

      <div className="w-full max-w-7xl flex justify-between items-center gap-4 border-t border-[#26382D]/60 pt-4">
        <span className="text-[#8FA396] text-[10px] sm:text-xs tracking-[0.2em] uppercase font-motivate">
          Government Engineering College, Idukki
        </span>
        <a
          href="#highlights"
          className="inline-flex items-center gap-1.5 text-[#8FA396] hover:text-[#389E44] transition-colors duration-200 text-[10px] sm:text-xs tracking-[0.2em] uppercase font-motivate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389E44]"
        >
          <span>Scroll</span>
          <ChevronDown size={14} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
