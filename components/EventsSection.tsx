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
        title: "STM - 32 Workshop",
        sub: "Workshop 01",
        time: "1 Day",
        image: "/images/Workshop1.jpg",
        description:
          "Not just theory. Pure hands-on.\n\nMaster STM32 with a full-day immersive workshop \nPRIM.E Chapter II\nFrom basics to building a real-time alarm system — all in one day. [Will be conducted as a team of 5]\n\n📅 July 11\n⚠️ Only 50 seats available",
        syllabus: [],
        link: "https://makemypass.com/event/stm-32",
      },
      {
        title: "ROS Hands-On",
        sub: "Workshop 02",
        time: "1 Day",
        image: "/images/Workshop2.jpg",
        description:
          "PRIM.E Chapter II by IEEE RAS SBC GECT presents\nFull Day ROS Hands-On Workshop\n\n🛠️ Project on: From Theory to Drone Simulation\n💻 Tools/Technologies: Simulation using Gazebo & PX4\n🎙️ Session Handled By: Aelvynor\n\n📅 Date: July 12th 2026\n⏰ Time: 9 am to 5 pm\n📍 Venue: Government Engineering College Thrissur \n\n🎟️ Registration Fee:\n• RAS Members – ₹ 300\n• IEEE Members – ₹ 350\n• Non-IEEE – ₹ 400\n\n👥 Limited to 50 Seats",
        syllabus: [],
        link: "https://makemypass.com/event/ros",
      },
      {
        title: "ESP32 Hands-On",
        sub: "Workshop 03",
        time: "1 Day",
        image: "/images/Workshop3.jpeg",
        description:
          "PRIM.E Chapter II by IEEE RAS SBC GECT presents\nFull Day ESP32 Hands-On Workshop\n\n🛠️ Project on: IOT Weather System with Live Web Dashboard and Telegram bot [Will be conducted as a team of 5]\n💻 Tools/Technologies: ESP32\n🎙️ Session Handled By: Aelvynor\n\n📅 Date: July 11th 2026\n⏰ Time: 9 am to 5 pm\n📍 Venue: Government Engineering College Thrissur \n\n🎟️ Registration Fee:\n• RAS Members – ₹ 300\n• IEEE Members – ₹ 350\n• Non-IEEE – ₹ 400\n\n👥 Limited to 50 Seats",
        syllabus: [],
        link: "https://makemypass.com/event/esp-32",
      },
      {
        title: "Raspberry Pi Hands-On",
        sub: "Workshop 04",
        time: "1 Day",
        image: "/images/Workshop4.jpeg",
        description:
          "PRIM.E Chapter II by IEEE RAS SBC GECT presents\nFull Day Raspberry Pi Hands-On Workshop\n\n🛠️ Project on: Wi-Fi Controlled LED cube [Will be conducted as a team of 5]\n💻 Tools/Technologies: Raspberry Pi Pico W\n🎙️ Session Handled By: Aelvynor\n\n📅 Date: July 11th 2026\n⏰ Time: 9 am to 5 pm\n📍 Venue: Government Engineering College Thrissur \n\n🎟️ Registration Fee:\n• RAS Members – ₹ 300\n• IEEE Members – ₹ 350\n• Non-IEEE – ₹ 400\n\n👥 Limited to 50 Seats",
        syllabus: [],
        link: "https://makemypass.com/event/raspberry-pi",
      },
      {
        title: "Computer Vision Modelling Hands-On",
        sub: "Workshop 05",
        time: "1 Day",
        image: "/images/Workshop5.jpg",
        description:
          "PRIM.E Chapter II by IEEE RAS SBC GECT presents\nFull Day Computer Vision Modelling Hands-On Workshop\n\n🛠️ Project on: Visual Intelligence with Python\n🎙️ Session Handled By: IEEE Computer Science Society  and Women in Engineering\n\n📅 Date: July 12th 2026\n⏰ Time: 9 am to 5 pm\n📍 Venue: Government Engineering College Thrissur \n\n🎟️ Registration Fee:\n• RAS Members – ₹ 300\n• IEEE Members – ₹ 350\n• Non-IEEE – ₹ 400\n\n👥 Limited to 50 Seats",
        syllabus: [],
        link: "https://makemypass.com/event/computer-vision",
      },
      {
        title: "Rehabilitation Robotics Hands-On",
        sub: "Workshop 06",
        time: "1 Day",
        image: "/images/Workshop6.jpg",
        description:
          "PRIM.E Chapter II by IEEE RAS SBC GECT presents\nFull Day Rehabilitation Robotics Hands-On Workshop\n\n🎙️ Session Handled By: IEEE Power and Energy Society\n\n📅 Date: July 12th 2026\n⏰ Time: 9 am to 5 pm\n📍 Venue: Government Engineering College Thrissur \n\n🎟️ Registration Fee:\n• RAS Members – ₹ 300\n• IEEE Members – ₹ 350\n• Non-IEEE – ₹ 400\n\n👥 Limited to 50 Seats",
        syllabus: [],
        link: "https://makemypass.com/event/rehab-robotics",
      },
    ],
  },
  {
    title: "DISTINGUISHED LECTURE PROGRAM",
    items: [
      {
        title: "DISTINGUISHED LECTURE ",
        sub: "Session 01",
        time: "1 Hour",
        image: "/images/DLP.jpg",
        description:
          "PRIM.E Chapter II by IEEE RAS SBC GECT presents\nDistinguished Lecturer Program\n\n🎙️ Talk on: Recent Advances in Space Robotics and Automation Systems\n\n👩‍🏫 Speaker: Yang Gao\n🏛️ King's College London\n🏆 IEEE RAS SBC GECT is proud to have secured the IEEE RAS Distinguished Lecturer Program (DLP) Grant for 2026, bringing a globally renowned expert in space robotics to our campus.\n\n📅 Date: July 12th 2026\n⏰ Time: 1pm Onwards\n📍 Venue: Government Engineering College Thrissur \n\n🎟️ Registration Fee: ₹100\n✨ Free for IEEE Members of GECT & PRIM.E Delegates\n",
        syllabus: [],
        link: "https://forms.gle/q8bUM4AC6k8uraLx5",
      },
    ],
  },
  {
    title: "COMPETITIONS",
    items: [
      {
        title: "Line Follower",
        sub: "Race 01",
        time: "INR 25,000 Pool",
        image: "/images/LineFollower.jpg",
        description:
          "THE TRACK REMEMBERS. DO YOU?\n\nLast year, they came. They built. They conquered.\nLast year's champions set the bar.\nThink you can beat it?\nIEEE RAS SBC GECT proudly presents, as part of PRIM.E\n🏁 LINE FOLLOWER COMPETITION 2026\n\nA battle of circuits, code, and precision.\nWhere your robot doesn't just move, it thinks.\nOne line. One shot. One champion.\n\n📅 Month: July 2026\n💰 Registration Fee: ₹ 1,000 per team\n🏆 Prize Pool: ₹ 25,000\n👥 Team Size: Up to 5 members\n🔒 Limited to 30 Teams Only\n⏳ Registration Deadline: June 30, 2026\n\n📋 Guidelines: https://tinyurl.com/LineFollowerGuidelines\n\nSpots fill fast, last year's edition was a full house.\nClock's ticking. Lock your spot now.",
        syllabus: [],
        link: "https://forms.gle/2n7pAet2d7yZZSwb7",
      },
      {
        title: "Maze Solver",
        sub: "Race 02",
        time: "INR 25,000 Pool",
        image: "/images/MazeSolver.jpg",
        description:
          "One wrong movement and it is over. Only the sharpest builds survive the maze. 🤖\n\nThis is not just speed, it is control and precision under pressure. Every move is a risk, every second counts, and there is no room for error.\n\nPRIM.E 2.0 presents the Maze Solver Robot Competition.\n\nFind the path. Finish first.\n\n🏆 Prize Pool: ₹ 25,000\n💸 Reg. Fee: ₹ 1000 per team\n👥 Team Size: Up to 5 members\n🚩 Slots: Limited to 30 teams\n📅 Month: July 2026\n\n📄 Guidelines: https://tinyurl.com/MazeSolGuidelines",
        syllabus: [],
        link: "https://forms.gle/7d46bH5a2g4TbTBX6",
      },
      {
        title: "Micro controller Hackathon",
        sub: "Race 03",
        time: "INR 11,100 Pool",
        image: "/images/Microthon.jpg",
        description:
          "PRIM.E Chapter 2 by IEEE RAS SBC GECT presents\n⚡ Microcontroller Hackathon 2026.\n\n 🛠️ Ready to build, code, and compete? Join the ultimate embedded systems challenge where innovation meets real-time problem solving. Work across STM32, Raspberry Pi, or ESP32 platforms and develop practical hardware solutions under time pressure.\n\n🏆 Prizes:\n1st Place (STM32 Track): ₹2,000 board for each team member (₹6,000 total)\n1st Place (Raspberry Pi Track): ₹1,000 board for each team member (₹3,000 total)\n1st Place (ESP32 Track): ₹700 board for each team member (₹2,100 total)\n2nd & 3rd Place (All Tracks): 1 STM32 Bluepill Plus Board per team\n🎓 Certificates will be provided to all participants.\n\n📅 Date: July 12, 2026\n ⏰ Time: 9:00 AM (5 Hours)\n📍 Venue: Government Engineering College Thrissur\n🎟️ Registration Fee: ₹1,200 per team\n👥 Team Size: Up to 3 members\nConducted by Aelvynor LLP\n\n👨‍💻 Limited Slots:\nSTM32 Track – 10 Teams\nRaspberry Pi Track – 10 Teams\nESP32 Track – 10 Teams\n\n📘 Guidelines: https://tinyurl.com/prime-thon \n🔗 STM32 Track Registration:\n https://makemypass.com/event/stm-comp \n🔗 Raspberry Pi Track Registration:\n https://makemypass.com/event/raspberry-comp \n🔗 ESP32 Track Registration:\n https://makemypass.com/event/esp-comp \n 📲 Visit our website: https://www.primeras.live \n\n💡 Build. Compete. Win.Take home powerful hardware and real-world experience.",
        syllabus: [],
        link: "https://tinyurl.com/prime-thon",
      },
    ],
  },
  {
    title: "PRE EVENTS",
    items: [
      {
        title: "Meet Your Alumni",
        sub: "Pre-Event 01",
        time: "1 Hour",
        image: "/images/pre1.jpg",
        description:
          "PRIM.E Chapter II by IEEE RAS SBC GECT presents\nMeet Your Alumni\n\n🎙️ Taking the spotlight: Akhil Naseem ,From serving in execom of both IEEE and ISTE to Senior Associate at Bull\n\n📅 Date: June 22nd 2026\n⏰ Time: 8 pm to 9 pm\n📍 Mode: Online \n\n🎟️ Registration Fee:\n• GECTians – ₹ 00\n• Others – ₹ 20\n",
        syllabus: [],
        link: "https://forms.gle/yh3nsbFEGDjcV7rSA",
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
          PRIM.E EVENTS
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
                        className={`absolute top-4 left-4 text-[9px] tracking-[0.25em] uppercase z-10 px-2 py-0.5 bg-[#080D0A]/80 border ${
                          isPrizePool
                            ? "text-[#C8B88A] border-[#C8B88A]/45"
                            : "text-[#8C9BA5] border-[#8C9BA5]/35"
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
                              ? "text-[#C8B88A] font-bold"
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
                      ? "text-[#C8B88A] font-bold"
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
