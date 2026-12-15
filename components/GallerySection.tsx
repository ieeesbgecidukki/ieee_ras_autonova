"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

interface GalleryPhoto {
  id: string;
  name: string;
  src: string;
  alt: string;
}

const fallbackPhotos: GalleryPhoto[] = [
  {
    id: "unsplash-1",
    name: "Robotic Arm Assembly",
    src: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1000",
    alt: "High-tech robotic arm system assembling microcircuits",
  },
  {
    id: "unsplash-2",
    name: "Holographic Circuitry",
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000",
    alt: "Microprocessor motherboard illuminated with blue testing lasers",
  },
  {
    id: "unsplash-3",
    name: "Drone Avionics",
    src: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=1000",
    alt: "Autonomous drone propeller mechanics and sensor calibration",
  },
  {
    id: "unsplash-4",
    name: "AI Neural Net",
    src: "https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&q=80&w=1000",
    alt: "Digital terminal screen scanning robotic movement calculations",
  },
  {
    id: "unsplash-5",
    name: "Humanoid Hand",
    src: "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&q=80&w=1000",
    alt: "Humanoid robot hand gesturing collaboration with soft lighting",
  },
];

const logos = [
  { src: "/images/SB_LOGO.png", alt: "IEEE SB GEC Idukki" },
  { src: "/images/RAS KERALA WHITE 1.png", alt: "IEEE RAS Kerala Chapter" },
  {
    src: "/images/IEEE RAS white.png",
    alt: "IEEE Robotics & Automation Society",
  },
  { src: "/images/ieee mb white png.png", alt: "IEEE" },
];

const GallerySection = memo(function GallerySection() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useInView(titleRef, { once: true, margin: "-50px" });

  const [photos, setPhotos] = useState<GalleryPhoto[]>(fallbackPhotos);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const loadDriveAssets = useCallback(async () => {
    try {
      const res = await fetch(
        "/api/drive?folderId=12kFsMiMSy2Q3gpRlsVHQ6QKEZ_l7TnxB"
      );
      const data = await res.json();
      if (res.ok && data.files && data.files.length > 0) {
        setPhotos(data.files);
        setActiveIndex(0);
      }
    } catch (err) {
      console.error("Failed to load Google Drive folder assets:", err);
    }
  }, []);

  useEffect(() => {
    loadDriveAssets();
  }, [loadDriveAssets]);

  useEffect(() => {
    if (photos.length <= 1 || isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % photos.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [photos, isHovered]);

  const getSlide = (offset: number) => {
    const len = photos.length;
    if (len === 0) return null;
    const index = (activeIndex + offset + len) % len;
    return { photo: photos[index], index };
  };

  return (
    <section
      id="gallery"
      className="bg-[#080D0A] py-24 sm:py-32 px-6 sm:px-10 lg:px-16 min-h-screen border-t border-[#26382D] overflow-hidden flex flex-col justify-center"
    >
      <div className="max-w-6xl mx-auto w-full text-center">
        <div className="mb-16">
          <h2
            ref={titleRef}
            className="text-[#EBF2EE] text-4xl sm:text-6xl md:text-8xl font-extralight tracking-tight font-robox uppercase"
          >
            AUTONOVA GALLERY
          </h2>
        </div>

        <style>{`
          @keyframes scanline {
            0% { background-position: 0 0; }
            100% { background-position: 0 1000px; }
          }
          .animate-scanline {
            animation: scanline 25s linear infinite;
          }
        `}</style>

        <div className="mb-24">
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#EBF2EE] text-2xl sm:text-4xl font-robox tracking-widest uppercase mb-12"
          >
            LOGOS
          </motion.h3>
          <div className="flex flex-wrap justify-center items-center gap-10 sm:gap-16">
            {logos.map((logo, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx, duration: 0.5 }}
                className="relative w-32 h-16 sm:w-44 sm:h-20 opacity-60 hover:opacity-100 transition-opacity duration-300"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  className="object-contain"
                />
              </motion.div>
            ))}
          </div>
        </div>

        <div
          className="relative w-full h-[220px] sm:h-[380px] overflow-visible flex items-center justify-center"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {[-2, -1, 0, 1, 2].map((offset) => {
            const slide = getSlide(offset);
            if (!slide) return null;
            const { photo } = slide;
            const isCenter = offset === 0;
            const isAdjacent = offset === -1 || offset === 1;
            const stepX = isMobile ? 165 : 400;

            return (
              <motion.div
                key={`{${photo.id}-${offset}`}
                initial={{
                  opacity: 0,
                  scale: 0.7,
                  x: `calc(-50% + ${offset * stepX}px)`,
                  y: "-50%",
                }}
                animate={{
                  x: `calc(-50% + ${offset * stepX}px)`,
                  y: "-50%",
                  scale: isCenter ? 1.08 : isAdjacent ? 0.85 : 0.7,
                  opacity: isCenter ? 1 : isAdjacent ? 0.45 : 0.12,
                  filter: isCenter
                    ? "blur(0px)"
                    : isAdjacent
                      ? "blur(4px)"
                      : "blur(8px)",
                  zIndex: isCenter ? 30 : isAdjacent ? 20 : 10,
                }}
                transition={{ type: "spring", stiffness: 140, damping: 22 }}
                style={{ willChange: "transform, opacity, filter" }}
                className={`absolute left-1/2 top-1/2 w-[240px] sm:w-[540px] h-[150px] sm:h-[320px] rounded-none overflow-hidden select-none ${
                  isCenter
                    ? "border-2 border-[#389E44] shadow-[0_20px_50px_rgba(56,158,68,0.22)] cursor-pointer"
                    : "border border-[#26382D] pointer-events-none"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  unoptimized={photo.src.includes("googleusercontent.com")}
                  className="object-cover pointer-events-none filter contrast-[1.04] brightness-[0.92]"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                {isCenter && (
                  <>
                    <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#C8B88A]/85 z-20 pointer-events-none" />
                    <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#C8B88A]/85 z-20 pointer-events-none" />
                    <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#C8B88A]/85 z-20 pointer-events-none" />
                    <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#C8B88A]/85 z-20 pointer-events-none" />
                    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(56,158,68,0)_95%,rgba(56,158,68,0.1)_98%,rgba(56,158,68,0)_100%)] bg-[length:100%_20px] pointer-events-none animate-scanline" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080D0A]/75 via-transparent to-transparent pointer-events-none" />
                  </>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
});

export default GallerySection;
