"use client";

import { memo, useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

const passes = [
  { name: "IEEE RAS PASS", price: "₹300", tagline: "CONCLAVE ENTRY SLIP" },
  { name: "IEEE PASS", price: "₹350", tagline: "CONCLAVE ENTRY SLIP" },
  { name: "NON IEEE PASS", price: "₹400", tagline: "CONCLAVE ENTRY SLIP" },
];

const RegistrationSection = memo(function RegistrationSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(titleRef, { once: true, margin: "-50px" });

  return (
    <section
      id="registration"
      className="bg-black py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-t border-zinc-900"
    >
      <div className="max-w-4xl mx-auto flex flex-col justify-center">
        <motion.h2
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-white text-4xl sm:text-6xl md:text-8xl font-extralight tracking-tight font-robox text-center mb-20 uppercase"
        >
          REGISTRATION
        </motion.h2>

        <div className="space-y-6">
          {passes.map((pass, index) => (
            <motion.div
              key={pass.name}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{
                x: 8,
                borderColor: "#ffffff",
                backgroundColor: "rgba(255, 255, 255, 0.06)",
              }}
              className="w-full border border-gray-600 rounded-xl relative overflow-hidden flex flex-col md:flex-row justify-between items-stretch bg-white/5 transition-all duration-300 group cursor-pointer font-motivate"
            >
              <div className="absolute right-[28%] top-1/2 -translate-y-1/2 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-500 z-0 select-none pointer-events-none w-32 h-32">
                <Image
                  src="/images/PrimewhiteLogo.png"
                  alt="Watermark"
                  fill
                  className="object-contain"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-dashed border-white/20 relative z-10 flex-1">
                <div className="space-y-1">
                  <span className="text-[8px] tracking-[0.25em] text-neutral-500 uppercase block group-hover:text-white transition-colors">
                    {pass.tagline}
                  </span>
                  <h3 className="text-white font-robox text-2xl sm:text-3xl tracking-widest uppercase">
                    {pass.name}
                  </h3>
                </div>

                <div className="flex items-baseline gap-2 mt-8">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white">
                    {pass.price}
                  </span>
                  <span className="text-[9px] text-neutral-500 tracking-wider">
                    / TAX INCLUDED
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 bg-neutral-950/20 flex flex-col justify-between items-center md:items-end text-center md:text-right relative z-10 md:w-[28%] gap-6">
                <div className="hidden sm:flex flex-col items-end gap-2 opacity-20 group-hover:opacity-60 transition-opacity duration-300 w-full max-w-[140px]">
                  <div className="h-8 w-full flex items-stretch gap-[2px]">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div
                        key={i}
                        className="bg-white flex-1"
                        style={{
                          width: i % 3 === 0 ? "3px" : "1px",
                          opacity: i % 5 === 0 ? 0.3 : 1,
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-[8px] text-neutral-500 tracking-[0.3em]">
                    PASS-0{index + 1}-RAS
                  </span>
                </div>

                <button
                  onClick={() =>
                    window.open(
                      "https://org.makemypass.com/web/ieee-ras-sb-gect",
                      "_blank",
                      "noopener,noreferrer"
                    )
                  }
                  className="w-full bg-white text-black font-robox text-[10px] tracking-[0.2em] font-bold py-3 hover:bg-neutral-200 transition duration-300 uppercase cursor-pointer rounded-none"
                >
                  GET PASS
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
