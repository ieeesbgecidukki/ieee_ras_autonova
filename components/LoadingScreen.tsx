"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setProgress(100);
      setIsVisible(false);
      return;
    }

    let exitTimer: ReturnType<typeof setTimeout> | undefined;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const next = Math.min(prev + (Math.random() * 15 + 5), 100);
        if (next >= 100) {
          clearInterval(interval);
          exitTimer = setTimeout(() => {
            setIsVisible(false);
          }, 300);
        }
        return next;
      });
    }, 150);

    return () => {
      clearInterval(interval);
      if (exitTimer) clearTimeout(exitTimer);
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading AUTONOVA"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#080D0A] overflow-hidden select-none"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(38, 56, 45, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(38, 56, 45, 0.45) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 48%, rgba(46, 125, 50, 0.22), #080D0A 72%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center gap-7 px-6 w-full max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-3 text-center"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#26382D] bg-[#111C15]/85 px-3.5 py-1">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#EC1D24]"
                />
                <span className="font-motivate text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#8FA396]">
                  IEEE RAS SBC GECI
                </span>
              </div>

              <h2
                className="font-robox font-extralight text-[#EBF2EE] uppercase leading-none tracking-[-0.01em]"
                style={{
                  fontSize: "clamp(46px, 11vw, 104px)",
                  textShadow:
                    "0 2px 24px rgba(140, 155, 165, 0.28), 0 0 42px rgba(56, 158, 68, 0.16)",
                }}
              >
                AUTONOVA
              </h2>
            </motion.div>

            <div className="w-72 sm:w-96 md:w-[460px]">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-center mb-3.5 font-motivate text-[#389E44] text-xs sm:text-sm font-bold tracking-[0.25em] uppercase"
              >
                Loading... {Math.round(progress)}%
              </motion.div>

              <div className="relative h-2 bg-[#111C15]/90 rounded-full overflow-hidden border border-[#26382D] backdrop-blur-sm">
                <motion.div
                  className="absolute top-0 left-0 h-full rounded-full overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(90deg, #2E7D32 0%, #389E44 65%, #8FA396 100%)",
                  }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#EBF2EE]/35 to-transparent animate-loader-shimmer" />
                </motion.div>

                <motion.div
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-full bg-[#389E44]/50 blur-md rounded-full"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                />
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="text-center mt-3.5 font-motivate text-[#8FA396] text-[11px] sm:text-xs tracking-[0.22em] uppercase"
              >
                Initializing Autonomous Systems
              </motion.p>
            </div>

            <div aria-hidden="true" className="flex items-center gap-2.5 mt-1">
              {[0, 1, 2].map((index) => (
                <motion.div
                  key={index}
                  className="w-2 h-2 rounded-full bg-[#389E44]"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.45, 1, 0.45],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                />
              ))}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute top-4 left-4 sm:top-6 sm:left-6 w-16 h-16 sm:w-24 sm:h-24 border-l-2 border-t-2 border-[#389E44]/35 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-16 h-16 sm:w-24 sm:h-24 border-r-2 border-t-2 border-[#389E44]/35 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 w-16 h-16 sm:w-24 sm:h-24 border-l-2 border-b-2 border-[#389E44]/35 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 w-16 h-16 sm:w-24 sm:h-24 border-r-2 border-b-2 border-[#389E44]/35 pointer-events-none"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
