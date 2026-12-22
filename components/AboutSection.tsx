import Image from "next/image";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#080D0A] py-24 sm:py-32 px-6 sm:px-10 lg:px-16 border-t border-[#26382D]"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[clamp(28px,9vw,60px)] font-robox font-extralight tracking-[0.06em] sm:tracking-widest text-[#EBF2EE] uppercase text-center mb-12 sm:mb-16 whitespace-nowrap">
          ABOUT US
        </h2>

        <div className="flex flex-col lg:flex-row items-start gap-8 mb-20">
          <div className="flex-1 space-y-4">
            <h3 className="text-4xl font-bold font-robox tracking-wider text-[#EBF2EE] uppercase">
              AUTONOVA CONCLAVE
            </h3>
            <p className="text-[#8FA396] font-extralight text-base sm:text-lg leading-relaxed font-motivate">
              Hosted in the high ranges of Idukki at Government Engineering
              College, Idukki, AUTONOVA is the flagship hands-on robotics,
              automation, and intelligent hardware conclave by IEEE RAS SBC
              GECI. Officially backed by the IEEE Robotics and Automation
              Society (RAS) Chapter Initiative Grant, the summit eliminates
              barriers to pro-grade prototyping through subsidized access,
              real hardware development kits, autonomous arena trials,
              distinguished technical lectures, and deep embedded-engineering
              immersion for aspiring roboticists.
            </p>
            <a
              href="#events"
              className="inline-block doom-cta mt-4 px-6 py-2.5 font-bold font-motivate tracking-widest uppercase cursor-pointer text-sm rounded-none"
            >
              Download Event Dossier
            </a>
          </div>

          <div className="w-full lg:w-auto flex-shrink-0 flex justify-center lg:justify-end items-start lg:pt-2">
            <div className="w-full max-w-[240px] sm:max-w-[260px] doom-armor-card rounded-xl px-6 py-7 overflow-hidden flex flex-col items-center justify-center text-center gap-3">
              <span className="inline-flex items-center gap-2 font-motivate text-[10px] tracking-[0.25em] uppercase text-[#8FA396]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#EC1D24]" />
                JAN 8–10 // 2027
              </span>
              <span
                className="font-robox font-extralight text-xl sm:text-2xl text-[#EBF2EE] tracking-wide leading-none whitespace-nowrap"
                style={{
                  textShadow:
                    "0 2px 16px rgba(140, 155, 165, 0.25), 0 0 24px rgba(56, 158, 68, 0.16)",
                }}
              >
                AUTONOVA
              </span>
              <div className="w-full h-px bg-[#26382D]" />
              <div className="flex flex-col gap-1 font-motivate text-[11px] tracking-[0.18em] uppercase text-[#389E44]">
                <span>Flagship Conclave</span>
                <span className="text-[#8FA396]">IEEE RAS • GEC Idukki</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-start gap-8">
          <div className="flex-1 space-y-4">
            <h3 className="text-2xl font-bold font-motivate tracking-wider text-[#EBF2EE] uppercase">
              IEEE SB GEC IDUKKI
            </h3>
            <p className="text-[#8FA396] leading-relaxed text-base sm:text-lg font-extralight font-motivate">
              Presented by IEEE RAS SBC GECI in collaboration with IEEE Student
              Branch GEC Idukki—active since December 2019 and recognized among
              Kerala&apos;s most dynamic student branches. Rooted in peer-led
              research, hardware fabrication, and community-driven mentorship,
              the branch unites specialized technical societies to cultivate
              practical engineering talent and cross-campus collaboration across
              autonomous systems and intelligent electronics.
            </p>
          </div>

          <div className="w-full lg:w-auto flex-shrink-0 flex justify-center lg:justify-end items-start lg:pt-2">
            <div className="w-full max-w-[150px] sm:max-w-[180px] lg:max-w-[240px] doom-armor-card rounded-xl p-4 flex items-center justify-center">
              <Image
                src="/images/SB_LOGO.png"
                alt="IEEE SB GEC Idukki Logo"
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
