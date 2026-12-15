import Image from "next/image";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-black py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-t border-gray-800"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl sm:text-6xl font-robox font-extralight tracking-widest text-white uppercase text-center mb-16">
          ABOUT US
        </h2>

        <div className="flex flex-col lg:flex-row items-start gap-8 mb-20">
          <div className="flex-1 space-y-4">
            <h3 className="text-4xl font-bold font-motivate tracking-wider text-white uppercase">
              PRIM.E CHAPTER II
            </h3>
            <p className="text-gray-300 font-extralight text-2xl leading-relaxed font-motivate">
              PRIM.E is an event organized by IEEE RAS SBC GECT as part of
              receiving the Chapter Initiative Grant by IEEE RAS. It is an
              all-Kerala robotics and automation conclave that brings together
              students, professionals, and enthusiasts to explore the latest in
              technology and innovation. The event features a wide range of
              workshops on topics such as autonomous vehicles, embedded systems
              using microcontrollers, cybersecurity, and a hands-on session on
              building obstacle-avoiding robots. In addition to multiple expert
              talk sessions, PRIM.E also hosts a vibrant robotics expo, a laser
              maze, an ideathon, and various fun and interactive events, making
              it a dynamic platform for learning, networking, and showcasing
              talent.
            </p>
            <button className="mt-4 border border-white text-white px-6 py-2 font-bold font-motivate tracking-widest uppercase hover:bg-white hover:text-black transition cursor-pointer text-sm">
              Download PRIM.E Brochure
            </button>
          </div>

          <div className="w-full lg:w-auto flex-shrink-0 flex justify-center lg:justify-end items-start lg:pt-2">
            <div className="w-full max-w-[150px] sm:max-w-[180px] lg:max-w-[240px] border border-gray-700 bg-gray-900/50 rounded-xl p-4 flex items-center justify-center">
              <Image
                src="/images/prime3d.png"
                alt="PRIM.E Robot"
                width={240}
                height={240}
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-start gap-8">
          <div className="flex-1 space-y-4">
            <h3 className="text-2xl font-bold font-motivate tracking-wider text-white uppercase">
              IEEE SB GECT
            </h3>
            <p className="text-gray-300 leading-relaxed text-2xl font-extralight font-motivate">
              Being the very first technical society student branch of the
              institution, the SB has played a very vital and crucial role in the
              development of research and technology in the institution. The SB
              has evolved into being accommodative of all fields of interests
              apart from science and technology. As amazing as it&apos;s past,
              with 9 societies and 1 affinity group, 35 awards and 200+ events
              conducted, the SB continues to be one of the top tier SBs of the
              IEEE Kerala Section, courtesy to it&apos;s consistently top-notch
              activities.
            </p>
          </div>

          <div className="w-full lg:w-auto flex-shrink-0 flex justify-center lg:justify-end items-start lg:pt-2">
            <div className="w-full max-w-[150px] sm:max-w-[180px] lg:max-w-[240px] border border-gray-700 bg-gray-900/50 rounded-xl p-4 flex items-center justify-center">
              <Image
                src="/images/SB_LOGO.png"
                alt="IEEE SB GECT Logo"
                width={240}
                height={240}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
