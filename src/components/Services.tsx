"use client";

import React, { useState } from "react";
import { SparkleIcon } from "./Icons";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  previewImage: string;
  previewAlt: string;
}

const serviceItems: ServiceItem[] = [
  {
    id: "branding",
    title: "Branding Design",
    description:
      "Strategic brand identities that help businesses establish credibility, differentiate themselves, and create lasting impressions.",
    tags: [
      "Brand Strategy",
      "Visual Identity",
      "Logo Design",
      "Creative Direction",
      "Strategy",
    ],
    previewImage: "/images/services/service-preview.png",
    previewAlt: "Branding and expense platform design preview",
  },
  {
    id: "product",
    title: "Product Design",
    description:
      "End-to-end SaaS and mobile product experiences built from research, clean user flows, and scalable component libraries.",
    tags: ["UX Strategy", "User Flows", "SaaS UI", "Prototyping", "Design Systems"],
    previewImage: "/images/showcase/work-3.png",
    previewAlt: "Product design analytics dashboard preview",
  },
  {
    id: "web-app",
    title: "Website & App Development",
    description:
      "Blazing-fast Next.js websites and responsive web applications engineered to match every pixel of your design.",
    tags: ["Next.js", "TypeScript", "Responsive Web", "Performance", "SEO"],
    previewImage: "/images/showcase/work-2.png",
    previewAlt: "Website and app development preview",
  },
  {
    id: "ux-audit",
    title: "UX Audit Report",
    description:
      "Actionable heuristic teardown identifying friction points, usability gaps, and high-impact conversion opportunities.",
    tags: ["Heuristic Review", "CRO", "Wireframe Fixes", "Loom Review"],
    previewImage: "/images/showcase/work-4.png",
    previewAlt: "UX audit fintech app review preview",
  },
  {
    id: "ai-mvp",
    title: "AI MVP Cleanup",
    description:
      "Transform rough AI-generated prototypes into polished, production-ready products users trust and love to use.",
    tags: ["AI UI Polish", "UX Refactor", "Design Tokens", "Launch Ready"],
    previewImage: "/images/showcase/work-1.png",
    previewAlt: "AI MVP cleanup mobile app preview",
  },
  {
    id: "framer",
    title: "Framer Development",
    description:
      "Interactive marketing websites built in Framer with crisp typography, responsive layouts, and smooth micro-interactions.",
    tags: ["Framer", "CMS Setup", "Interactions", "Fast Launch"],
    previewImage: "/images/showcase/work-5.png",
    previewAlt: "Framer development showcase preview",
  },
];

export function Services() {
  const [activeId, setActiveId] = useState<string>("branding");
  const activeService =
    serviceItems.find((item) => item.id === activeId) ?? serviceItems[0];

  return (
    <section
      id="service"
      className="relative overflow-hidden bg-[#0b0018] pb-20 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16"
    >
      {/* EXACT Figma Tiles Background PNG — Left Side (crisp boxes + locked intersection cross-stars!) */}
      <img
        src="/images/services/tiles-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-[60px] top-[-60px] h-[780px] w-auto max-w-none select-none opacity-95 mix-blend-lighten sm:left-[-20px]"
      />
      {/* EXACT Figma Tiles Background PNG — Right Side (mirrored cleanly!) */}
      <img
        src="/images/services/tiles-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-[60px] top-[-40px] h-[780px] w-auto max-w-none -scale-x-100 select-none opacity-95 mix-blend-lighten sm:right-[-20px]"
      />
      {/* Subtle lower-left & lower-right seamless fades matching #0b0018 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0b0018] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0b0018] to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[1217px] px-4 sm:px-6 lg:px-0">
        {/* Centered Header */}
        <div className="mx-auto max-w-[820px] text-center">
          <div className="inline-flex items-center gap-2 rounded-[10px] border border-[#9c4fff33] bg-gradient-to-l from-[#110522] to-[#381960] px-4 py-2 text-[14px] font-normal text-[#e5d1ff] shadow-[inset_1px_-2px_3px_0px_#9c4fff40]">
            <SparkleIcon className="h-3.5 w-3.5 text-[#d7b9fc]" />
            <span>My Design Service</span>
          </div>

          <h2 className="mt-6 bg-gradient-to-b from-white via-[#ebdcfe] to-[#d7b9fc] bg-clip-text text-[36px] font-semibold leading-[1.1] tracking-[-0.03em] text-transparent sm:text-[52px] lg:text-[62px]">
            Designing Seamless Scalable
            <br />
            Digital Experiences.
          </h2>

          <p className="mx-auto mt-5 max-w-[600px] font-inter text-[16px] leading-[1.6] text-[#dec4ff]/85 sm:text-[18px]">
            We design and build meaningful digital experiences that help
            businesses grow, turn ideas into impactful products, and transform
            users into loyal customers.
          </p>
        </div>

        {/* 2-Column Interactive Accordion + Showcase Preview (exact Figma + reference behavior) */}
        <div className="mt-14 grid grid-cols-1 items-start gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-9">
          {/* Left Accordion Stack */}
          <div className="space-y-4 lg:col-span-5">
            {serviceItems.map((service) => {
              const isOpen = service.id === activeId;
              return (
                <div
                  key={service.id}
                  className={`relative overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? "rounded-[25px] border border-[#9c4fff38] bg-[#06000d] shadow-[inset_0px_0px_18px_0px_#9c4fff33]"
                      : "rounded-[12px] border border-[#563c7e] bg-gradient-to-b from-[#331d4e33] to-[#150b21cc] hover:border-[#8b5cf6]"
                  }`}
                >
                  {/* Exact Figma 6273:2079 soft purple corner glow + crisp visible dots + gentle lower-right sheen */}
                  {isOpen && (
                    <>
                      {/* Top-right purple corner radiance */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "radial-gradient(ellipse 68% 78% at 86% 6%, rgba(124, 42, 232, 0.72) 0%, rgba(92, 24, 184, 0.34) 42%, transparent 78%)",
                        }}
                      />
                      {/* Gentle purple glow flowing down below Logo Design into bottom-right corner */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "radial-gradient(ellipse 62% 68% at 80% 78%, rgba(108, 32, 214, 0.32) 0%, rgba(82, 20, 168, 0.14) 46%, transparent 78%)",
                        }}
                      />
                      {/* EXACT Figma 6273:2080 organic dot-pattern.png — inverted to glowing white-lavender dots preserving exact varied alpha! */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen"
                        style={{
                          WebkitMaskImage:
                            "radial-gradient(ellipse 82% 94% at 88% 12%, black 18%, rgba(0,0,0,0.48) 56%, transparent 88%)",
                          maskImage:
                            "radial-gradient(ellipse 82% 94% at 88% 12%, black 18%, rgba(0,0,0,0.48) 56%, transparent 88%)",
                        }}
                      >
                        <img
                          src="/images/dot-pattern.png"
                          alt=""
                          className="absolute left-[-1px] top-[-1px] h-[950px] w-[800px] max-w-none rotate-180 object-cover opacity-55"
                          style={{ filter: "invert(1) brightness(1.15)" }}
                        />
                      </div>
                      {/* Subtle soft sparkles matching Figma */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute right-0 top-0 h-full w-[65%] opacity-75"
                      >
                        <span className="absolute right-[24%] top-[16%] h-[2px] w-[2px] rounded-full bg-white/80" />
                        <span className="absolute right-[13%] top-[28%] h-[1.5px] w-[1.5px] rounded-full bg-[#e9d5ff]/80" />
                        <span className="absolute right-[38%] top-[12%] h-[1.5px] w-[1.5px] rounded-full bg-white/65" />
                        <span className="absolute right-[44%] top-[34%] h-[1.5px] w-[1.5px] rounded-full bg-[#c084fc]/80" />
                        <span className="absolute right-[21%] top-[48%] h-[1.5px] w-[1.5px] rounded-full bg-white/55" />
                        <span className="absolute right-[28%] top-[76%] h-[2px] w-[2px] rounded-full bg-[#d8b4fe]/70" />
                        <span className="absolute right-[52%] top-[24%] h-[1.5px] w-[1.5px] rounded-full bg-white/50" />
                        <span className="absolute right-[16%] top-[62%] h-[1.5px] w-[1.5px] rounded-full bg-[#ddd6fe]/60" />
                      </div>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    aria-expanded={isOpen}
                    className={`relative z-10 flex w-full items-center justify-between gap-4 text-left ${
                      isOpen ? "px-8 pt-7 pb-3" : "px-8 py-5"
                    }`}
                  >
                    <span className="bg-gradient-to-b from-white to-[#dec4ff] bg-clip-text text-[21px] font-medium leading-[1.2] tracking-[-0.02em] text-transparent sm:text-[23px]">
                      {service.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center text-[22px] font-light leading-none ${
                        isOpen ? "text-[#dec4ff]/75" : "text-white/90"
                      }`}
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="relative z-10 px-8 pb-7">
                      <p className="bg-gradient-to-b from-white to-[#cfaff8] bg-clip-text text-[15px] leading-[1.5] text-transparent sm:text-[16px]">
                        {service.description}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-[20px] border border-white/10 bg-[#27183a]/90 px-3.5 py-1.5 text-[12px] font-normal text-white"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Preview Mockup Card (updates smoothly on click) */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#120721] shadow-[0_24px_80px_rgba(0,0,0,0.5)]">
              <div className="relative aspect-[665/496] w-full">
                <img
                  key={activeService.previewImage}
                  src={activeService.previewImage}
                  alt={activeService.previewAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
