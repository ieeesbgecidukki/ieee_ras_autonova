"use client";

import { memo, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, ChevronDown, MapPin, X } from "lucide-react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    id: "what-is-autonova",
    question: "What is AUTONOVA?",
    answer:
      "AUTONOVA is a hands-on robotics, automation, and autonomous systems conclave organized by IEEE RAS SBC GECI in collaboration with IEEE SB GEC Idukki, supported by the IEEE RAS Chapter Initiative Grant.",
  },
  {
    id: "pass-tiers",
    question: "What are the pass tiers and pricing?",
    answer:
      "Early Bird registration is live: IEEE RAS Member Pass ₹349 (regular ₹449), IEEE Member Pass ₹599 (regular ₹699), and Open / Non-IEEE Pass ₹699 (regular ₹799). All passes grant the same event access and include refreshments.",
  },
  {
    id: "who-can-attend",
    question: "Can non-IEEE students participate?",
    answer:
      "Yes. Both IEEE members and non-IEEE students can join via the Open / Non-IEEE Pass, with grant-subsidized hardware kits provided during workshop sessions.",
  },
  {
    id: "workshops",
    question: "What technical workshops are included?",
    answer:
      "Tracks cover STM32 Embedded Control, ROS & Autonomous Drone Simulation, ESP32 Telemetry & Edge IoT, Raspberry Pi Pico W Hardware Matrix, Computer Vision, and Assistive Robotics.",
  },
  {
    id: "venue-contact",
    question: "When and where is AUTONOVA held?",
    answer:
      "AUTONOVA takes place on January 8, 9 & 10, 2027 at Government Engineering College, Idukki (Painavu, Kerala). Email ieeesb@gecidukki.ac.in or click Contact & Directions below for campus map directions.",
  },
];

const FaqBot = memo(function FaqBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string>(faqs[0].id);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleOpenContact = () => {
    setIsOpen(false);
    window.dispatchEvent(new CustomEvent("open-contact"));
  };

  return (
    <div
      ref={containerRef}
      className="fixed bottom-[calc(6rem+env(safe-area-inset-bottom))] right-5 md:bottom-6 md:right-6 z-[60] flex flex-col items-end gap-3"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.section
            id="autonova-faq-panel"
            aria-label="AUTONOVA Quick FAQ"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-[calc(100vw-2.5rem)] max-w-sm rounded-2xl doom-armor-card overflow-hidden text-[#EBF2EE] shadow-[0_18px_42px_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#26382D] bg-[#111C15]/70">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#EC1D24] animate-pulse shadow-[0_0_8px_rgba(236,29,36,0.75)]"
                />
                <span className="font-robox text-sm tracking-wider uppercase text-[#EBF2EE]">
                  AUTONOVA
                </span>
                <span className="font-motivate text-[10px] tracking-[0.2em] uppercase text-[#389E44] font-bold">
                  // FAQ BOT
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close FAQ assistant"
                className="p-1 text-[#8FA396] hover:text-[#EBF2EE] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#389E44] rounded"
              >
                <X size={16} />
              </button>
            </div>

            <div className="max-h-[52vh] overflow-y-auto divide-y divide-[#26382D]/70">
              {faqs.map((item) => {
                const expanded = openFaqId === item.id;
                return (
                  <div key={item.id} className="bg-transparent">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() =>
                        setOpenFaqId((prev) =>
                          prev === item.id ? "" : item.id
                        )
                      }
                      className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#1B2B21]/65 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#389E44]"
                    >
                      <span
                        className={`font-motivate text-xs sm:text-[13px] font-bold tracking-wider uppercase transition-colors ${
                          expanded ? "text-[#389E44]" : "text-[#EBF2EE]"
                        }`}
                      >
                        {item.question}
                      </span>
                      <ChevronDown
                        size={15}
                        aria-hidden="true"
                        className={`flex-shrink-0 text-[#8C9BA5] transition-transform duration-200 ${
                          expanded ? "rotate-180 text-[#389E44]" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.2,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="px-4 pb-3.5 text-xs sm:text-[13px] leading-relaxed font-sans text-[#8FA396]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="px-4 py-2.5 border-t border-[#26382D] bg-[#080D0A]/80 flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] tracking-wider uppercase text-[#8C9BA5]">
                Need more help?
              </span>
              <button
                type="button"
                onClick={handleOpenContact}
                className="inline-flex items-center gap-1.5 font-motivate text-[11px] font-bold tracking-[0.16em] uppercase text-[#389E44] hover:text-[#EBF2EE] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#389E44] rounded px-1.5 py-0.5"
              >
                <MapPin size={12} aria-hidden="true" />
                <span>Contact &amp; Directions</span>
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="relative group">
        {!isOpen && (
          <div
            aria-hidden="true"
            className="hidden sm:block absolute bottom-14 right-0 bg-[#111C15] border border-[#26382D] text-[#EBF2EE] text-[10px] font-motivate tracking-[0.2em] uppercase px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-lg"
          >
            Quick FAQ
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="autonova-faq-panel"
          aria-label={isOpen ? "Close FAQ assistant" : "Open AUTONOVA FAQ assistant"}
          className="relative flex items-center justify-center w-12 h-12 rounded-full bg-[#111C15] border border-[#26382D] text-[#EBF2EE] shadow-[0_8px_24px_rgba(0,0,0,0.65)] hover:bg-[#1B2B21] hover:border-[#389E44] hover:text-[#389E44] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#389E44]"
        >
          {isOpen ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Bot size={21} aria-hidden="true" />
          )}
          <span
            aria-hidden="true"
            className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#EC1D24] animate-ping"
          />
          <span
            aria-hidden="true"
            className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#EC1D24]"
          />
        </button>
      </div>
    </div>
  );
});

export default FaqBot;
