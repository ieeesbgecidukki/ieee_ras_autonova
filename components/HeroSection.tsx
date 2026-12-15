"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#080D0A] flex flex-col items-center justify-between pt-16 pb-16 px-6 sm:px-10 lg:px-16"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 30%, rgba(46, 125, 50, 0.22), rgba(236, 29, 36, 0.08) 45%, #080D0A 80%)",
      }}
    >
      <div className="w-full max-w-6xl pt-16 flex justify-between items-center gap-4">
        <span className="text-[#8FA396] text-xs sm:text-sm lg:text-base tracking-[0.2em] uppercase font-motivate">
          Supported by IEEE RAS
        </span>
        <span className="bg-[#EC1D24] border border-[#EC1D24] text-[#EBF2EE] text-xs sm:text-sm lg:text-base font-bold tracking-[0.2em] uppercase font-motivate px-2.5 py-0.5 text-right">
          Chapter Initiative Grant
        </span>
      </div>

      <div className="flex flex-col items-center justify-center flex-1 w-full max-w-5xl text-center gap-0">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 mb-[-4vw] sm:mb-[-3vw]"
          style={{ width: "clamp(120px, 28vw, 320px)" }}
        >
          <Image
            src="/images/autonova3d.png"
            alt="AUTONOVA 3D Emblem"
            width={320}
            height={320}
            priority
            className="w-full h-auto object-contain"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 0.65 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative z-0 leading-none font-extralight text-[#EBF2EE] select-none font-robox"
          style={{
            fontSize: "clamp(64px, 18vw, 220px)",
            letterSpacing: "-0.01em",
            textShadow:
              "0 2px 24px rgba(140, 155, 165, 0.28), 0 0 42px rgba(56, 158, 68, 0.14)",
          }}
        >
          AUTONOVA
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="text-[#389E44] tracking-[0.28em] sm:tracking-[0.35em] uppercase mt-1 font-bold"
          style={{
            fontSize: "clamp(13px, 2.8vw, 28px)",
            textShadow: "0 0 20px rgba(56, 158, 68, 0.25)",
          }}
        >
          Autonomous Systems Conclave
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-[#EBF2EE] mt-2 flex items-center justify-center gap-2"
          style={{ fontSize: "clamp(11px, 2.2vw, 22px)", letterSpacing: "0.12em" }}
        >
          <span>By IEEE</span>
          <span
            className="border border-[#EC1D24]/45 bg-[#EC1D24]/12 text-[#EC1D24] font-bold px-1.5 py-0.5"
            style={{ fontSize: "inherit", lineHeight: 1 }}
          >
            RAS
          </span>
          <span>SBC GECI</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="mt-8 sm:mt-10 border border-[#389E44]/80 bg-[#111C15]/75 px-10 sm:px-14 py-3 sm:py-4 shadow-[0_0_24px_rgba(56,158,68,0.25)]"
        >
          <span
            className="text-[#389E44] font-bold tracking-[0.3em] uppercase"
            style={{ fontSize: "clamp(14px, 3vw, 28px)" }}
          >
            GEC Idukki • 2026
          </span>
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="-mt-6 sm:mt-0 text-[#8FA396] text-center tracking-wider"
        style={{ fontSize: "clamp(11px, 2vw, 20px)", letterSpacing: "0.1em" }}
      >
        Government Engineering College, Idukki
      </motion.p>
    </section>
  );
}
