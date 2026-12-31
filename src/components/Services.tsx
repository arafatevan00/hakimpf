"use client";

import React, { useEffect, useRef, useState } from "react";
import { SparkleIcon } from "./Icons";
import { GridCrossStar } from "./GridCrossStar";
import { TilesBg } from "./TilesBg";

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
    previewImage: "/images/showcase/work-4.png",
    previewAlt: "Product design mobile app showcase preview",
  },
  {
    id: "web-app",
    title: "Website & App Development",
    description:
      "Blazing-fast Next.js websites and responsive web applications engineered to match every pixel of your design.",
    tags: ["Next.js", "TypeScript", "Responsive Web", "Performance", "SEO"],
    previewImage: "/images/services/web-app-development.webp",
    previewAlt: "Jez Salad responsive website design and development preview",
  },
  {
    id: "ux-audit",
    title: "UX Audit Report",
    description:
      "Actionable heuristic teardown identifying friction points, usability gaps, and high-impact conversion opportunities.",
    tags: ["Heuristic Review", "CRO", "Wireframe Fixes", "Loom Review"],
    previewImage: "/images/services/product-design.webp",
    previewAlt: "UX audit dashboard and analytics review preview",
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
    previewImage: "/images/services/framer-development.webp?v=2",
    previewAlt: "Manage Your Money fintech mobile app preview",
  },
];

export function Services() {
  const [activeId, setActiveId] = useState<string>("branding");
  const hoverTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const clearHoverTimer = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  // Gentle hover-intent delay (110ms) so quick cursor passes don't flicker
  const handleHoverEnter = (id: string) => {
    clearHoverTimer();
    if (id === activeId) return;
    hoverTimerRef.current = window.setTimeout(() => {
      setActiveId(id);
      hoverTimerRef.current = null;
    }, 110);
  };

  const handleSelect = (id: string) => {
    clearHoverTimer();
    setActiveId(id);
  };

  return (
    <section
      id="service"
      className="relative overflow-hidden bg-[#0b0018] pb-20 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16"
    >
      {/* EXACT Figma Tiles Background PNG — Left Side (crisp boxes + pixel-locked glowing '+' stars!) */}
      <TilesBg
        showStars
        delayA="0.4s"
        delayB="2.9s"
        className="absolute -left-[60px] top-[-60px] h-[780px] sm:left-[-20px]"
        imgClassName="opacity-95 mix-blend-lighten"
      />
      {/* EXACT Figma Tiles Background PNG — Right Side (mirrored cleanly with pixel-locked glowing '+' stars!) */}
      <TilesBg
        showStars
        delayA="1.8s"
        delayB="4.2s"
        className="absolute -right-[60px] top-[-40px] h-[780px] -scale-x-100 sm:right-[-20px]"
        imgClassName="opacity-95 mix-blend-lighten"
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
      <GridCrossStar
        size="md"
        delay="0.6s"
        duration="6.6s"
        className="left-[5%] top-[22%] hidden lg:block"
      />
      <GridCrossStar
        size="sm"
        delay="3.1s"
        duration="7.4s"
        variant="white"
        className="right-[6%] top-[34%] hidden lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1217px] px-5 sm:px-8 xl:px-0 2xl:max-w-[1380px]">
        {/* Centered Header */}
        <div className="mx-auto max-w-[820px] text-center">
          <div className="inline-flex items-center gap-2 rounded-[10px] border border-[#9c4fff33] bg-gradient-to-l from-[#110522] to-[#381960] px-4 py-2 text-[14px] font-normal text-[#e5d1ff] shadow-[inset_1px_-2px_3px_0px_#9c4fff40]">
            <SparkleIcon className="h-3.5 w-3.5 text-[#d7b9fc]" />
            <span>My Design Service</span>
          </div>

          <h2 className="mt-6 bg-gradient-to-b from-white via-[#ebdcfe] to-[#d7b9fc] bg-clip-text text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-transparent sm:text-[52px] lg:text-[62px]">
            Designing Seamless Scalable
            <br />
            Digital Experiences.
          </h2>

          <p className="mx-auto mt-5 max-w-[600px] font-inter text-[15.5px] leading-[1.6] text-[#dec4ff]/85 sm:text-[18px]">
            We design and build meaningful digital experiences that help
            businesses grow, turn ideas into impactful products, and transform
            users into loyal customers.
          </p>
        </div>

        {/* 2-Column Interactive Accordion + Showcase Preview */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 sm:mt-14 lg:mt-16 lg:grid-cols-12 lg:gap-9">
          {/* Left Accordion Stack — Smooth hover-to-open on desktop, click/tap everywhere */}
          <div className="space-y-3.5 sm:space-y-4 lg:col-span-5">
            {serviceItems.map((service) => {
              const isOpen = service.id === activeId;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => handleHoverEnter(service.id)}
                  onMouseLeave={clearHoverTimer}
                  className={`relative overflow-hidden transition-[border-radius,border-color,background-color,box-shadow] duration-300 ease-out ${
                    isOpen
                      ? "rounded-[22px] border border-[#9c4fff45] bg-[#0e0220] shadow-[inset_0px_0px_22px_0px_#9c4fff38] sm:rounded-[25px]"
                      : "rounded-[12px] border border-[#563c7e] bg-gradient-to-b from-[#331d4e33] to-[#150b21cc] hover:border-[#8b5cf6]"
                  }`}
                >
                  {/* Soft purple corner glow + crisp dots fade smoothly when opening/closing */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ease-out ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(ellipse 84% 92% at 86% 6%, rgba(128, 46, 236, 0.72) 0%, rgba(96, 28, 192, 0.36) 44%, rgba(62, 16, 134, 0.14) 72%, transparent 92%)",
                      }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(ellipse 88% 82% at 40% 78%, rgba(104, 28, 208, 0.24) 0%, rgba(74, 18, 156, 0.14) 52%, transparent 86%)",
                      }}
                    />
                    <div
                      className="absolute inset-0 overflow-hidden mix-blend-screen"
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
                    <div className="absolute right-0 top-0 h-full w-[65%] opacity-75">
                      <span className="absolute right-[24%] top-[16%] h-[2px] w-[2px] rounded-full bg-white/80" />
                      <span className="absolute right-[13%] top-[28%] h-[1.5px] w-[1.5px] rounded-full bg-[#e9d5ff]/80" />
                      <span className="absolute right-[38%] top-[12%] h-[1.5px] w-[1.5px] rounded-full bg-white/65" />
                      <span className="absolute right-[44%] top-[34%] h-[1.5px] w-[1.5px] rounded-full bg-[#c084fc]/80" />
                      <span className="absolute right-[21%] top-[48%] h-[1.5px] w-[1.5px] rounded-full bg-white/55" />
                      <span className="absolute right-[28%] top-[76%] h-[2px] w-[2px] rounded-full bg-[#d8b4fe]/70" />
                      <span className="absolute right-[52%] top-[24%] h-[1.5px] w-[1.5px] rounded-full bg-white/50" />
                      <span className="absolute right-[16%] top-[62%] h-[1.5px] w-[1.5px] rounded-full bg-[#ddd6fe]/60" />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelect(service.id)}
                    aria-expanded={isOpen}
                    className={`relative z-10 flex w-full cursor-pointer items-center justify-between gap-4 text-left transition-[padding] duration-300 ease-out ${
                      isOpen ? "px-6 pt-6 pb-2.5 sm:px-8 sm:pt-7 sm:pb-3" : "px-6 py-4 sm:px-8 sm:py-5"
                    }`}
                  >
                    <span className="bg-gradient-to-b from-white to-[#dec4ff] bg-clip-text text-[19px] font-medium leading-[1.2] tracking-[-0.02em] text-transparent sm:text-[23px]">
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

                  {/* Smooth CSS grid-row accordion expansion (no layout jump!) */}
                  <div
                    className={`relative z-10 grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 pb-6 sm:px-8 sm:pb-7">
                        <p className="bg-gradient-to-b from-white to-[#cfaff8] bg-clip-text text-[14.5px] leading-[1.55] text-transparent sm:text-[16px]">
                          {service.description}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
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
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Preview Mockup Card — smooth layered crossfade */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-[#120721] shadow-[0_24px_80px_rgba(0,0,0,0.5)] sm:rounded-[24px]">
              <div className="relative aspect-[665/496] w-full">
                {serviceItems.map((service) => (
                  <img
                    key={service.id}
                    src={service.previewImage}
                    alt={service.previewAlt}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out ${
                      service.id === activeId ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
