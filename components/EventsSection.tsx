"use client";

import { memo, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Clock, X } from "lucide-react";

interface EventItem {
  title: string;
  sub: string;
  time: string;
  image?: string;
  description: string;
  syllabus: string[];
  link?: string;
  isDisabled?: boolean;
}

interface EventCategory {
  title: string;
  items: EventItem[];
}

const eventCategories: EventCategory[] = [
  {
    title: "WORKSHOPS",
    items: [
      {
        title: "STM32 Embedded Control Lab",
        sub: "Workshop 01",
        time: "1 Day",
        image: "/images/Workshop1.jpg",
        description:
          "Engineer real-time firmware directly on ARM Cortex-M microcontrollers at AUTONOVA.\n\nFrom bare-metal peripheral configuration to hardware interrupt scheduling, teams of 5 will prototype and deploy a live sensor-triggered alert system within a single intensive lab day at Government Engineering College, Idukki.\n\n• Track Focus: STM32 Firmware & Interrupt Architecture\n• Format: Guided Team Prototyping (Teams of 5)\n• Capacity: 50 Seats | IEEE RAS Grant-Subsidized Kits",
        syllabus: [],
        link: "https://ieee-ras-sbc-geci.vercel.app/",
      },
      {
        title: "ROS & Autonomous Drone Simulation",
        sub: "Workshop 02",
        time: "1 Day",
        image: "/images/Workshop2.jpg",
        description:
          "Bridge control theory and aerial autonomy inside a full-stack Robot Operating System (ROS) simulation pipeline.\n\nHosted by IEEE RAS SBC GECI at AUTONOVA, participants build autonomous waypoint missions and flight-stack behaviors using Gazebo and PX4.\n\n• Stack: ROS, Gazebo Physics & PX4 Autopilot\n• Venue: Government Engineering College, Idukki\n• Pass Tiers: RAS ₹300 | IEEE ₹350 | Open ₹400\n• Capacity: 50 Seats",
        syllabus: [],
        link: "https://ieee-ras-sbc-geci.vercel.app/",
      },
      {
        title: "ESP32 Telemetry & Edge IoT",
        sub: "Workshop 03",
        time: "1 Day",
        image: "/images/Workshop3.jpeg",
        description:
          "Architect low-latency wireless sensor nodes and remote telemetry dashboards powered by ESP32 microcontrollers.\n\nWorking in squads of 5, builders wire environmental sensors to an embedded HTTP telemetry dashboard with automated messaging alerts.\n\n• Hardware: Dual-Core ESP32 & Telemetry Sensors\n• Venue: Government Engineering College, Idukki\n• Pass Tiers: RAS ₹300 | IEEE ₹350 | Open ₹400\n• Capacity: 50 Seats",
        syllabus: [],
        link: "https://ieee-ras-sbc-geci.vercel.app/",
      },
      {
        title: "Raspberry Pi Pico W Hardware Matrix",
        sub: "Workshop 04",
        time: "1 Day",
        image: "/images/Workshop4.jpeg",
        description:
          "Combine wireless networking with synchronized hardware actuation using the Raspberry Pi Pico W.\n\nDuring this AUTONOVA hands-on lab, teams assemble, multiplex, and wirelessly drive a custom programmable LED matrix from web-based controls.\n\n• Platform: Raspberry Pi Pico W & GPIO Multiplexing\n• Venue: Government Engineering College, Idukki\n• Pass Tiers: RAS ₹300 | IEEE ₹350 | Open ₹400\n• Capacity: 50 Seats",
        syllabus: [],
        link: "https://ieee-ras-sbc-geci.vercel.app/",
      },
      {
        title: "Computer Vision & Spatial Perception",
        sub: "Workshop 05",
        time: "1 Day",
        image: "/images/Workshop5.jpg",
        description:
          "Equip autonomous machines to interpret live visual streams through modern Python computer vision pipelines.\n\nFrom feature extraction to real-time object tracking, gain practical perception skills tailored for competition robots and autonomous navigation.\n\n• Stack: Python Vision Pipelines & Real-Time Tracking\n• Venue: Government Engineering College, Idukki\n• Pass Tiers: RAS ₹300 | IEEE ₹350 | Open ₹400\n• Capacity: 50 Seats",
        syllabus: [],
        link: "https://ieee-ras-sbc-geci.vercel.app/",
      },
      {
        title: "Rehabilitation & Assistive Robotics",
        sub: "Workshop 06",
        time: "1 Day",
        image: "/images/Workshop6.jpg",
        description:
          "Explore biomechatronics, wearable actuation, and human-centered robotic design for healthcare and rehabilitation.\n\nHosted at AUTONOVA under IEEE RAS SBC GECI, this session examines sensor feedback loops and safe actuator control for assistive robotics.\n\n• Focus: Biomechatronics, Sensing & Assistive Actuation\n• Venue: Government Engineering College, Idukki\n• Pass Tiers: RAS ₹300 | IEEE ₹350 | Open ₹400\n• Capacity: 50 Seats",
        syllabus: [],
        link: "https://ieee-ras-sbc-geci.vercel.app/",
      },
    ],
  },
  {
    title: "DISTINGUISHED LECTURE PROGRAM",
    items: [
      {
        title: "Space Robotics & Autonomy Keynote",
        sub: "Session 01",
        time: "1 Hour",
        image: "/images/DLP.jpg",
        description:
          "An IEEE RAS Distinguished Lecturer Program (DLP) keynote hosted by IEEE RAS SBC GECI as part of AUTONOVA.\n\n🎙️ Topic: Recent Advances in Space Robotics and Autonomous Systems\n👩‍🏫 Distinguished Speaker: Prof. Yang Gao (King's College London)\n🏛️ Venue: Government Engineering College, Idukki\n\nExplore planetary rovers, resilient autonomy in extreme terrain, and global robotics research directions. Complimentary entry for GECI IEEE members and AUTONOVA pass holders (₹100 Open Entry).",
        syllabus: [],
        link: "https://ieee-ras-sbc-geci.vercel.app/",
      },
    ],
  },
  {
    title: "COMPETITIONS",
    items: [
      {
        title: "Autonomous Line Follower",
        sub: "Race 01",
        time: "INR 25,000 Pool",
        image: "/images/LineFollower.jpg",
        description:
          "High-speed PID control meets razor-sharp optical sensing inside the AUTONOVA Autonomous Arena at GEC Idukki.\n\nBuild an autonomous bot capable of navigating tight hairpins, intersections, and rapid elevation shifts under timed qualification runs.\n\n• Prize Pool: ₹25,000\n• Team Size: Up to 5 Builders (30 Teams Max)\n• Registration Fee: ₹1,000 per Team\n• Arena Venue: Government Engineering College, Idukki",
        syllabus: [],
        link: "https://ieee-ras-sbc-geci.vercel.app/",
      },
      {
        title: "Autonomous Maze Solver",
        sub: "Race 02",
        time: "INR 25,000 Pool",
        image: "/images/MazeSolver.jpg",
        description:
          "No remote control. Pure onboard pathfinding, mapping memory, and algorithmic precision.\n\nDeploy flood-fill or wall-mapping autonomy to chart an unknown labyrinth on the first pass and sprint the shortest path in run two.\n\n• Prize Pool: ₹25,000\n• Team Size: Up to 5 Builders (30 Teams Max)\n• Registration Fee: ₹1,000 per Team\n• Arena Venue: Government Engineering College, Idukki",
        syllabus: [],
        link: "https://ieee-ras-sbc-geci.vercel.app/",
      },
      {
        title: "Microcontroller Hardware Sprint",
        sub: "Race 03",
        time: "INR 11,100 Pool",
        image: "/images/Microthon.jpg",
        description:
          "Five hours of intense embedded architecture, circuit debugging, and live hardware demonstration at AUTONOVA.\n\nCompete across dedicated STM32, Raspberry Pi, or ESP32 tracks to solve real-world automation challenges under clock pressure.\n\n• Hardware Prize Pool: ₹11,100 across 3 tracks\n• Track Capacity: 10 Teams per Platform (Up to 3 members/team)\n• Entry Fee: ₹1,200 per Team | 5-Hour Live Build\n• Venue: Government Engineering College, Idukki",
        syllabus: [],
        link: "https://ieee-ras-sbc-geci.vercel.app/",
      },
    ],
  },
  {
    title: "PRE EVENTS",
    items: [
      {
        title: "Alumni Robotics Roundtable",
        sub: "Pre-Event 01",
        time: "1 Hour",
        image: "/images/pre1.jpg",
        description:
          "Kick off the road to AUTONOVA with an interactive online mentoring session hosted by IEEE RAS SBC GECI & IEEE SB GEC Idukki.\n\nHear directly from GECI engineering alumni transitioning from student branch leadership into industry robotics, embedded software, and technology consulting.\n\n• Mode: Online Live Interactive Session\n• Entry: Complimentary for GECI Students | ₹20 External Attendees",
        syllabus: [],
        link: "https://ieee-ras-sbc-geci.vercel.app/",
      },
    ],
  },
];

const EventsSection = memo(function EventsSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [registerLabel, setRegisterLabel] = useState("REGISTER FOR THIS EVENT");
  const isInView = useInView(titleRef, { once: true, margin: "-50px" });
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  useEffect(() => {
    if (selectedEvent) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedEvent]);

  const formatTitle = (title: string) =>
    title.split(/(\d+)/).map((part, idx) =>
      /\d/.test(part) ? (
        <span key={idx} className="font-motivate tracking-widest">
          {part}
        </span>
      ) : (
        <span key={idx}>{part}</span>
      )
    );

  return (
    <section
      id="events"
      className="bg-[#080D0A] py-24 sm:py-32 px-6 sm:px-10 lg:px-16 min-h-screen border-t border-[#26382D]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-[#EBF2EE] text-4xl sm:text-6xl md:text-8xl font-extralight tracking-tight font-robox text-center mb-16 uppercase"
        >
          AUTONOVA TRACKS
        </motion.h2>

        {eventCategories.map((category) => (
          <div key={category.title} className="mb-20">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-[#EBF2EE] text-2xl sm:text-4xl font-robox text-center mb-8 uppercase tracking-widest"
            >
              {category.title}
            </motion.h3>

            <div
              className={`grid gap-6 w-full ${
                category.items.length === 1
                  ? "grid-cols-1 max-w-sm sm:max-w-md mx-auto"
                  : category.items.length === 2
                    ? "grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto"
                    : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
              }`}
            >
              {category.items.map((item) => {
                const isPrizePool = item.time.includes("Pool");
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    whileHover={
                      item.isDisabled
                        ? {}
                        : {
                            y: -6,
                            borderColor: "#389E44",
                            backgroundColor: "#1B2B21",
                            boxShadow: "0 12px 28px rgba(56, 158, 68, 0.16)",
                          }
                    }
                    transition={{ duration: 0.3 }}
                    onClick={() => !item.isDisabled && setSelectedEvent(item)}
                    className={`overflow-hidden doom-armor-card flex flex-col group w-full transition-colors duration-300 ${
                      item.isDisabled
                        ? "cursor-not-allowed opacity-50"
                        : "cursor-pointer"
                    }`}
                  >
                    <div className="relative h-72 sm:h-80 overflow-hidden bg-[#080D0A] border-b border-[#26382D] w-full">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className={`object-cover transition duration-500 ${
                            !item.isDisabled ? "group-hover:scale-105" : ""
                          }`}
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-[#080D0A] text-[#8FA396] text-[10px] tracking-widest font-mono uppercase">
                          [ NO IMAGE DATA ]
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111C15] via-[#080D0A]/35 to-transparent" />
                      <span
                        className={`absolute top-4 left-4 text-[9px] tracking-[0.25em] uppercase z-10 px-2 py-0.5 border ${
                          isPrizePool
                            ? "bg-[#EC1D24] text-[#EBF2EE] border-[#EC1D24] font-bold"
                            : "bg-[#080D0A]/80 text-[#8C9BA5] border-[#8C9BA5]/35"
                        }`}
                      >
                        {item.sub}
                      </span>
                    </div>

                    <div className="p-5 flex flex-col gap-3 flex-grow justify-end w-full">
                      <h4 className="font-robox text-xl uppercase tracking-wider text-[#EBF2EE]">
                        {formatTitle(item.title)}
                      </h4>
                      <div className="flex items-center justify-between text-xs tracking-widest uppercase">
                        <span
                          className={
                            isPrizePool
                              ? "px-2 py-0.5 bg-[#EC1D24]/12 border border-[#EC1D24]/45 text-[#EC1D24] font-bold"
                              : "text-[#8FA396]"
                          }
                        >
                          {item.time}
                        </span>
                        <span className="border border-[#8C9BA5] text-[#EBF2EE] px-3 py-1 group-hover:border-[#389E44] group-hover:text-[#389E44] transition-colors">
                          {item.isDisabled ? "[ TBA ]" : "View →"}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedEvent(null)}
              className="fixed inset-0 bg-[#080D0A]/85 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative doom-armor-card p-8 sm:p-10 max-w-xl w-full z-10 font-mono text-left text-[#EBF2EE] rounded-none shadow-[0_0_50px_rgba(56,158,68,0.18)] overflow-hidden mt-10 mb-10"
            >
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#8C9BA5]" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#8C9BA5]" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#8C9BA5]" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#8C9BA5]" />

              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 text-[#8FA396] hover:text-[#389E44] transition-colors flex items-center gap-1 text-[9px] uppercase tracking-widest cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>[ CLOSE ]</span>
              </button>

              <div className="flex items-center justify-between text-[9px] text-[#8C9BA5] tracking-[0.25em] uppercase border-b border-[#26382D] pb-4 mb-6 mt-4">
                <span>{selectedEvent.sub}</span>
                <span
                  className={`flex items-center gap-1 ${
                    selectedEvent.time.includes("Pool")
                      ? "px-2 py-0.5 bg-[#EC1D24]/12 border border-[#EC1D24]/45 text-[#EC1D24] font-bold"
                      : "text-[#EBF2EE]"
                  }`}
                >
                  <Clock className="w-3 h-3 text-[#8C9BA5]" />
                  {selectedEvent.time}
                </span>
              </div>

              <h3 className="font-robox text-2xl sm:text-4xl text-[#EBF2EE] uppercase tracking-widest leading-tight mb-6">
                {formatTitle(selectedEvent.title)}
              </h3>

              <p className="font-sans text-[#8FA396] text-xs sm:text-sm leading-relaxed mb-8 whitespace-pre-line">
                {selectedEvent.description}
              </p>

              <div className="space-y-6 text-[10px] sm:text-xs">
                {selectedEvent.syllabus && selectedEvent.syllabus.length > 0 && (
                  <div className="space-y-2.5">
                    <span className="text-[9px] text-[#8C9BA5] tracking-widest uppercase block font-bold">
                      WORKSHOP CURRICULUM
                    </span>
                    <ul className="space-y-2 border-l border-[#26382D] pl-4">
                      {selectedEvent.syllabus.map((item, idx) => (
                        <li
                          key={idx}
                          className="text-[#EBF2EE] flex items-center gap-2"
                        >
                          <span className="text-[#389E44]">→</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-10 pt-6 border-t border-[#26382D]">
                <button
                  onClick={() => {
                    if (selectedEvent.link) {
                      window.open(
                        selectedEvent.link,
                        "_blank",
                        "noopener,noreferrer"
                      );
                    } else {
                      setRegisterLabel("OPENS SOON // STANDBY");
                      setTimeout(
                        () => setRegisterLabel("REGISTER FOR THIS EVENT"),
                        2000
                      );
                    }
                  }}
                  className="w-full doom-cta font-mono text-[10px] tracking-[0.2em] font-bold py-3.5 uppercase cursor-pointer rounded-none text-center"
                >
                  {registerLabel}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
});

export default EventsSection;
