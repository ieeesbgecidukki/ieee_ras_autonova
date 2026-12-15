"use client";

import { useRef } from "react";
import Image from "next/image";
import { IBM_Plex_Mono } from "next/font/google";
import { motion, useInView } from "framer-motion";

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
});

function HighlightText({ text }: { text: string }) {
  const parts = text.split(/(\[\[.*?\]\])/g);
  return (
    <span>
      {parts.map((part, i) => {
        const match = part.match(/^\[\[(.*?)\]\]$/);
        if (match) {
          return (
            <span
              key={i}
              className="inline-block border border-[#389E44]/70 text-[#080D0A] bg-[#389E44] px-1.5 mx-0.5 leading-tight font-bold shadow-[0_0_12px_rgba(56,158,68,0.25)]"
              style={{ verticalAlign: "middle" }}
            >
              {match[1]}
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
}

const badges = ["Grant-Backed", "GEC Idukki"];

const timelineItems = [
  { label: "GRANT-BACKED [[HARDWARE LABS]]", side: "right" as const },
  { label: "[[AUTONOMOUS]] ARENA & LIVE TRIALS", side: "left" as const },
  {
    label: "INDUSTRY & [[RESEARCH]]\nTECHNICAL [[MENTORSHIP]]",
    side: "right" as const,
  },
  {
    label: "IEEE GLOBAL NETWORK & [[CERTIFICATION]]",
    side: "left" as const,
  },
];

function TimelineItem({
  label,
  side,
  index,
}: {
  label: string;
  side: "left" | "right";
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, margin: "-80px" });
  const xOffset = side === "right" ? 60 : -60;

  return (
    <div
      ref={ref}
      className="relative flex items-center w-full"
      style={{ minHeight: 56 }}
    >
      {side === "left" && (
        <motion.div
          initial={{ opacity: 0, x: xOffset }}
          animate={
            isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: xOffset }
          }
          transition={{ duration: 0.55, delay: 0.05 * index, ease: "easeOut" }}
          className="w-[calc(50%-1px)] flex justify-end pr-6 sm:pr-10"
        >
          <span
            className="text-[#EBF2EE] text-right font-motivate"
            style={{
              fontSize: "clamp(14px, 3.5vw, 25px)",
              lineHeight: 1.35,
              whiteSpace: "pre-line",
            }}
          >
            <HighlightText text={label} />
          </span>
        </motion.div>
      )}
      {side === "right" && <div className="w-[calc(50%-1px)]" />}

      <div
        className="relative flex-shrink-0 flex items-center justify-center"
        style={{ width: 2 }}
      >
        {side === "left" ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.3, delay: 0.05 * index }}
            className="absolute w-2 h-2 rounded-full bg-[#389E44] shadow-[0_0_10px_rgba(56,158,68,0.6)]"
            style={{ left: -3 }}
          />
        ) : (
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={
              isInView ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }
            }
            transition={{ duration: 0.4, delay: 0.05 * index }}
            className="absolute flex items-center"
            style={{ left: 0, transformOrigin: "left" }}
          >
            <div className="bg-[#8C9BA5]" style={{ width: 28, height: 1 }} />
            <div
              style={{
                width: 0,
                height: 0,
                borderTop: "4px solid transparent",
                borderBottom: "4px solid transparent",
                borderLeft: "6px solid #389E44",
              }}
            />
          </motion.div>
        )}
      </div>

      {side === "right" && (
        <motion.div
          initial={{ opacity: 0, x: xOffset }}
          animate={
            isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: xOffset }
          }
          transition={{ duration: 0.55, delay: 0.05 * index, ease: "easeOut" }}
          className="w-[calc(50%-1px)] flex justify-start pl-10 sm:pl-14"
        >
          <span
            className="text-[#EBF2EE] text-left font-motivate"
            style={{
              fontSize: "clamp(14px, 3.5vw, 25px)",
              lineHeight: 1.35,
              whiteSpace: "pre-line",
            }}
          >
            <HighlightText text={label} />
          </span>
        </motion.div>
      )}
      {side === "left" && <div className="w-[calc(50%-1px)]" />}
    </div>
  );
}

export default function HighlightsSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(titleRef, { once: false, margin: "-60px" });

  return (
    <section
      id="highlights"
      className={`relative bg-[#080D0A] border-t border-[#26382D] min-h-screen py-24 sm:py-32 px-6 sm:px-10 lg:px-16 overflow-hidden ${ibmPlexMono.className}`}
    >
      <div className="relative max-w-6xl mx-auto">
        <motion.h2
          ref={titleRef}
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-[#EBF2EE] mb-6 leading-none font-robox font-extralight text-center "
          style={{
            fontSize: "clamp(20px, 11vw, 90px)",
            letterSpacing: "-0.01em",
          }}
        >
          HIGHLIGHTS
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-6 mb-16 sm:mb-24 justify-center"
        >
          {badges.map((badge) => (
            <span
              key={badge}
              className="border border-[#EC1D24]/45 bg-[#EC1D24]/12 text-[#EC1D24] px-4 py-1.5 font-motivate font-bold"
              style={{
                fontSize: "clamp(14px, 3vw, 25px)",
                letterSpacing: "0.05em",
              }}
            >
              {badge}
            </span>
          ))}
        </motion.div>

        <div className="relative">
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
            aria-hidden="true"
          >
            <Image
              src="/images/autonova-watermark.png"
              alt=""
              width={480}
              height={480}
              className="w-1/2 max-w-sm h-auto object-contain opacity-20"
            />
          </div>

          <div
            className="absolute top-0 bottom-0 bg-[#26382D] overflow-hidden"
            style={{
              left: "50%",
              width: 1,
              transform: "translateX(-50%)",
            }}
          >
            <motion.div
              animate={{ y: ["-100%", "300%"] }}
              transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
              className="w-full h-32 bg-gradient-to-b from-transparent via-[#389E44] to-transparent"
            />
          </div>

          <div
            className="absolute bg-[#389E44] rounded-full"
            style={{
              left: "50%",
              top: 0,
              width: 5,
              height: 5,
              transform: "translate(-50%, -50%)",
            }}
          />
          <div
            className="absolute bg-[#389E44] rounded-full"
            style={{
              left: "50%",
              bottom: 0,
              width: 5,
              height: 5,
              transform: "translate(-50%, 50%)",
            }}
          />

          <div className="flex flex-col gap-10 sm:gap-14 py-4">
            {timelineItems.map((item, idx) => (
              <TimelineItem
                key={idx}
                label={item.label}
                side={item.side}
                index={idx}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
