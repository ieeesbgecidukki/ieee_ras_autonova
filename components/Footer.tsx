"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, X } from "lucide-react";

const contacts = [
  { name: "Adithyan V", phone: "+91 8301962849", raw: "8301962849" },
  { name: "Sreehari M", phone: "+91 81298 87185", raw: "8129887185" },
  { name: "Manikandan", phone: "+91 97784 07195", raw: "9778407195" },
];

export default function Footer() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsContactOpen(true);
    window.addEventListener("open-contact", handleOpen);
    return () => window.removeEventListener("open-contact", handleOpen);
  }, []);

  useEffect(() => {
    if (isContactOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isContactOpen]);

  return (
    <>
      <footer className="bg-[#080D0A] border-t border-[#26382D] py-12 px-4 sm:px-6 lg:px-8 font-motivate relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4 font-robox">
              <h3 className="text-[#EBF2EE] font-bold text-lg uppercase tracking-widest">
                PRIM.E
              </h3>
              <p className="text-[#8FA396] text-sm font-sans">
                A robotics and automation conclave by IEEE RAS SBC GECT
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-[#EBF2EE] font-bold text-lg uppercase tracking-widest">
                Quick Links
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#home"
                    className="text-[#8FA396] hover:text-[#389E44] transition duration-300 text-sm uppercase tracking-wider"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="text-[#8FA396] hover:text-[#389E44] transition duration-300 text-sm uppercase tracking-wider"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#events"
                    className="text-[#8FA396] hover:text-[#389E44] transition duration-300 text-sm uppercase tracking-wider"
                  >
                    Events
                  </a>
                </li>
                <li>
                  <a
                    href="#registration"
                    className="text-[#8FA396] hover:text-[#389E44] transition duration-300 text-sm uppercase tracking-wider"
                  >
                    Registration
                  </a>
                </li>
                <li>
                  <button
                    onClick={() => setIsContactOpen(true)}
                    className="text-[#8FA396] hover:text-[#389E44] transition duration-300 text-sm uppercase tracking-wider cursor-pointer text-left"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-[#EBF2EE] font-bold text-lg uppercase tracking-widest">
                Partner
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://www.ieee.gectcr.ac.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8FA396] hover:text-[#389E44] transition duration-300 text-sm uppercase tracking-wider"
                  >
                    IEEE SB GECT
                  </a>
                </li>
                <li>
                  <a
                    href="https://ras.ieeekerala.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8FA396] hover:text-[#389E44] transition duration-300 text-sm uppercase tracking-wider"
                  >
                    IEEE RAS Kerala Chapter
                  </a>
                </li>
                <li>
                  <a
                    href="https://gectcr.ac.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8FA396] hover:text-[#389E44] transition duration-300 text-sm uppercase tracking-wider"
                  >
                    GEC Thrissur
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-[#EBF2EE] font-bold text-lg uppercase tracking-widest">
                Follow Us
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://chat.whatsapp.com/Cte9cjphGKy1qjmNchj631"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8FA396] hover:text-[#389E44] transition duration-300 text-sm uppercase tracking-wider"
                  >
                    Whatsapp
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/ieeerassbcgectcr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8FA396] hover:text-[#389E44] transition duration-300 text-sm uppercase tracking-wider"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/ieee-sb-gect/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8FA396] hover:text-[#389E44] transition duration-300 text-sm uppercase tracking-wider"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {isContactOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsContactOpen(false)}
              className="fixed inset-0 bg-[#080D0A]/85 backdrop-blur-sm cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative doom-armor-card p-8 sm:p-10 max-w-md w-full z-10 font-mono text-left text-[#EBF2EE] rounded-none shadow-[0_0_50px_rgba(56,158,68,0.18)]"
            >
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#8C9BA5]" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#8C9BA5]" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#8C9BA5]" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#8C9BA5]" />

              <button
                onClick={() => setIsContactOpen(false)}
                className="absolute top-4 right-4 text-[#8FA396] hover:text-[#389E44] transition-colors flex items-center gap-1 text-[9px] uppercase tracking-widest cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>[ CLOSE ]</span>
              </button>

              <div className="mb-8 mt-2">
                <span className="text-[9px] text-[#8C9BA5] tracking-[0.25em] uppercase border-b border-[#26382D] pb-4 mb-4 block">
                  COMMUNICATIONS LINK
                </span>
                <h3 className="font-robox text-3xl sm:text-4xl text-[#EBF2EE] uppercase tracking-widest leading-tight">
                  CONTACT <span className="font-motivate text-[#389E44]">US</span>
                </h3>
              </div>

              <div className="space-y-4">
                {contacts.map((contact, idx) => (
                  <a
                    key={idx}
                    href={`tel:+91${contact.raw}`}
                    className="flex items-center justify-between p-4 doom-armor-card hover:bg-[#1B2B21] hover:border-[#389E44] transition-all duration-300 group cursor-pointer"
                  >
                    <div>
                      <span className="block text-sm uppercase tracking-widest font-bold text-[#EBF2EE] mb-1">
                        {contact.name}
                      </span>
                      <span className="block text-[10px] uppercase tracking-widest text-[#8FA396]">
                        {contact.phone}
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-full border border-[#8C9BA5]/50 text-[#EBF2EE] flex items-center justify-center group-hover:bg-[#389E44] group-hover:border-[#389E44] group-hover:text-[#080D0A] transition-colors duration-300">
                      <Phone className="w-3.5 h-3.5" />
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
