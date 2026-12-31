import React from "react";
import { SparkleIcon } from "./Icons";
import { GridCrossStar } from "./GridCrossStar";

interface ExperienceCard {
  id: string;
  brand: string;
  brandSuffix: string;
  role: string;
  period: string;
  description: string;
  logo: string;
  logoAlt: string;
}

const experiences: ExperienceCard[] = [
  {
    id: "fiverr-1",
    brand: "Fiverr",
    brandSuffix: "Marketplace",
    role: "UI UX Designer",
    period: "2020 - 2025",
    description:
      "Worked as a freelance UI/UX Designer on Fiverr, completing 400+ projects for clients across various industries. Specialized in designing SaaS websites, web applications, dashboards, and mobile app interfaces.",
    logo: "/images/experience/fiverr.png",
    logoAlt: "Fiverr logo",
  },
  {
    id: "upwork-1",
    brand: "Upwork",
    brandSuffix: "Marketplace",
    role: "UI UX Designer",
    period: "2020 - 2025",
    description:
      "Worked as a freelance UI/UX Designer on Upwork, completing 400+ projects for clients across various industries. Specialized in designing SaaS websites, web applications, dashboards, and mobile app interfaces.",
    logo: "/images/experience/upwork.png",
    logoAlt: "Upwork logo",
  },
  {
    id: "fiverr-2",
    brand: "Fiverr",
    brandSuffix: "Marketplace",
    role: "UI UX Designer",
    period: "2020 - 2025",
    description:
      "Worked as a freelance UI/UX Designer on Fiverr, completing 400+ projects for clients across various industries. Specialized in designing SaaS websites, web applications, dashboards, and mobile app interfaces.",
    logo: "/images/experience/fiverr.png",
    logoAlt: "Fiverr logo",
  },
  {
    id: "upwork-2",
    brand: "Upwork",
    brandSuffix: "Marketplace",
    role: "UI UX Designer",
    period: "2020 - 2025",
    description:
      "Worked as a freelance UI/UX Designer on Upwork, completing 400+ projects for clients across various industries. Specialized in designing SaaS websites, web applications, dashboards, and mobile app interfaces.",
    logo: "/images/experience/upwork.png",
    logoAlt: "Upwork logo",
  },
];

export function Experiences() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#0b0018] pb-24 pt-20 sm:pb-28 sm:pt-24 lg:pb-32 lg:pt-28"
    >
      {/* Exact Figma Tiles Background on left & right sides (soft masks, ZERO hard border!) */}
      <img
        src="/images/services/tiles-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-[60px] top-[-40px] h-[720px] w-auto max-w-none select-none opacity-90 mix-blend-lighten sm:-left-[20px]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 82% at 38% 48%, black 42%, transparent 90%)",
          maskImage:
            "radial-gradient(ellipse 80% 82% at 38% 48%, black 42%, transparent 90%)",
        }}
      />
      <img
        src="/images/services/tiles-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-[60px] top-[0px] h-[720px] w-auto max-w-none -scale-x-100 select-none opacity-90 mix-blend-lighten sm:-right-[20px]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 82% at 38% 48%, black 42%, transparent 90%)",
          maskImage:
            "radial-gradient(ellipse 80% 82% at 38% 48%, black 42%, transparent 90%)",
        }}
      />
      <GridCrossStar
        size="md"
        delay="1.4s"
        duration="6.8s"
        className="left-[7%] top-[26%] hidden lg:block"
      />
      <GridCrossStar
        size="sm"
        delay="4.2s"
        duration="7.2s"
        variant="white"
        className="right-[8%] top-[32%] hidden lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1140px] px-5 sm:px-8 xl:px-0 2xl:max-w-[1320px]">
        {/* Centered Header matching Figma 6281:8227 & 6281:8231 */}
        <div className="mx-auto max-w-[780px] text-center">
          <div className="inline-flex items-center gap-2 rounded-[10px] border border-[#9c4fff33] bg-gradient-to-l from-[#110522] to-[#381960] px-4 py-2 font-inter text-[14px] font-normal text-[#e5d1ff] shadow-[inset_1px_-2px_3px_0px_#9c4fff40]">
            <SparkleIcon className="h-3.5 w-3.5 text-[#d7b9fc]" />
            <span>My Experiences</span>
          </div>

          <h2 className="mt-6 bg-gradient-to-b from-white via-[#ebdcfe] to-[#d7b9fc] bg-clip-text text-[36px] font-semibold leading-[1.1] tracking-[-0.03em] text-transparent sm:text-[52px] lg:text-[62px]">
            Take a look at
            <br />
            <span className="font-semibold">my past</span>{" "}
            <span className="font-normal">experience.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[534px] font-inter text-[16px] leading-[1.6] text-[#dec4ff]/85 sm:text-[18px]">
            From wireframes to launch, we blend AI tools with strategy to
            deliver faster, sharper, and data-led design results.
          </p>
        </div>

        {/* 2x2 Experience Cards Grid matching Figma 6281:8115, 6281:7983, 6282:8542, 6282:8653 */}
        <div className="mt-20 grid grid-cols-1 gap-7 sm:mt-28 md:grid-cols-2 lg:mt-[140px] lg:gap-8">
          {experiences.map((exp) => (
            <article
              key={exp.id}
              className="relative overflow-hidden rounded-[25px] border border-[#9c4fff38] bg-[#0d031c] px-7 pt-8 pb-9 shadow-[inset_0px_0px_18px_0px_#9c4fff38] sm:px-9 sm:pt-9 sm:pb-11"
            >
              {/* Exact Figma top-center/right purple glow radiating downward behind title */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 68% 72% at 68% 0%, rgba(132, 46, 238, 0.65) 0%, rgba(92, 22, 184, 0.28) 42%, transparent 78%)",
                }}
              />
              {/* Soft bottom-half deep-violet depth so lower paragraph area never looks pitch-black */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 88% 66% at 50% 96%, rgba(92, 24, 180, 0.30) 0%, rgba(54, 12, 112, 0.16) 50%, transparent 80%)",
                }}
              />

              {/* Exact Figma organic dot-pattern.png inverted to delicate white-lavender dots */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(ellipse 76% 84% at 66% 12%, black 18%, rgba(0,0,0,0.42) 55%, transparent 88%)",
                  maskImage:
                    "radial-gradient(ellipse 76% 84% at 66% 12%, black 18%, rgba(0,0,0,0.42) 55%, transparent 88%)",
                }}
              >
                <img
                  src="/images/dot-pattern.png"
                  alt=""
                  className="absolute left-[-1px] top-[-1px] h-[950px] w-[800px] max-w-none rotate-180 object-cover opacity-[0.42]"
                  style={{ filter: "invert(1)" }}
                />
              </div>

              {/* Subtle fine sparkles in upper glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-[150px] w-[260px] opacity-65"
              >
                <span className="absolute right-[24%] top-[18%] h-[2px] w-[2px] rounded-full bg-white/80" />
                <span className="absolute right-[42%] top-[34%] h-[1.5px] w-[1.5px] rounded-full bg-[#e9d5ff]/85" />
                <span className="absolute right-[16%] top-[44%] h-[1.5px] w-[1.5px] rounded-full bg-white/60" />
                <span className="absolute right-[56%] top-[22%] h-[1.5px] w-[1.5px] rounded-full bg-[#c084fc]/80" />
              </div>

              {/* Card Header: Logo + Title + Role/Date */}
              <div className="relative z-10 flex items-center gap-4 sm:gap-5">
                <div className="relative h-[64px] w-[64px] shrink-0 overflow-hidden rounded-[18px] sm:h-[72px] sm:w-[72px] sm:rounded-[20px]">
                  <img
                    src={exp.logo}
                    alt={exp.logoAlt}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="text-[22px] leading-[1.18] tracking-[-0.03em] text-white sm:text-[28px]">
                    <span className="font-semibold">{exp.brand}</span>{" "}
                    <span className="font-normal text-white/95">
                      {exp.brandSuffix}
                    </span>
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-0.5 text-[14px] text-white/85 sm:text-[15px]">
                    <span>{exp.role}</span>
                    <span className="text-white/75">{exp.period}</span>
                  </div>
                </div>
              </div>

              {/* Card Description */}
              <p className="relative z-10 mt-6 text-[15px] font-normal leading-[1.65] text-white/88 sm:text-[15.5px]">
                {exp.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
