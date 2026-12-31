"use client";

import React, { useEffect, useRef } from "react";
import { TilesBg } from "./TilesBg";

type ProcessStep = {
  step: string;
  title: string;
  description: string;
  icon: string;
  iconClass: string;
};

const STEPS: ProcessStep[] = [
  {
    step: "Step 01",
    title: "Define Goal",
    description:
      "Business goals and strategies, persona and pinpoints, competitors analysis.",
    icon: "/images/process/step-1.svg",
    iconClass: "h-[44px] w-[44px] xl:h-[48px] xl:w-[48px]",
  },
  {
    step: "Step 02",
    title: "UX Strategy",
    description:
      "UX Strategy, information architecture, userflows, moodboard, visual direction.",
    icon: "/images/process/step-2.svg",
    iconClass: "h-[44px] w-[44px] xl:h-[48px] xl:w-[48px]",
  },
  {
    step: "Step 03",
    title: "Ideate",
    description:
      "Brainstorming, problem solution propose, sketching, wireframing.",
    icon: "/images/process/step-3.svg",
    iconClass: "h-[44px] w-[44px] xl:h-[48px] xl:w-[48px]",
  },
  {
    step: "Step 04",
    title: "Design",
    description:
      "Brand Style guide, Final ui design, design system, interface design",
    icon: "/images/process/step-4.svg",
    iconClass: "h-[44px] w-[44px] xl:h-[48px] xl:w-[48px]",
  },
  {
    step: "Step 05",
    title: "Testing",
    description:
      "Interactive Prototyping, User testing, feedback collection and implementation",
    icon: "/images/process/step-5.svg",
    iconClass: "h-[48px] w-[48px] xl:h-[52px] xl:w-[52px]",
  },
  {
    step: "Step 06",
    title: "Approval",
    description:
      "Submission for client approval, Asset preparation, assets exports.",
    icon: "/images/process/step-6.svg",
    iconClass: "h-[48px] w-[48px] xl:h-[52px] xl:w-[52px]",
  },
  {
    step: "Step 07",
    title: "Final Delivery",
    description: "Dev Handoff, Documentation, Organize Figma File",
    icon: "/images/process/step-7.svg",
    iconClass: "h-[50px] w-[50px] xl:h-[56px] xl:w-[56px]",
  },
];

export function DesignProcess() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    let rafId = 0;
    let targetProgress = 0;
    let currentProgress = 0;
    let metrics = {
      cardW: 286,
      gap: 22,
      peek: 136,
      endOffset: 14,
      startOffset: 14,
    };

    const measure = () => {
      const vw = window.innerWidth;
      const stageW = stage.clientWidth || 1131;
      const cardW = vw >= 1280 ? 286 : vw >= 1024 ? 272 : 258;
      const gap = vw >= 1280 ? 22 : vw >= 1024 ? 18 : 16;
      const maxPeek = vw >= 1280 ? 136 : vw >= 1024 ? 114 : 76;
      const availForPeek = Math.max(stageW - cardW, 240);
      const peek = Math.min(maxPeek, Math.floor(availForPeek / (STEPS.length - 1)));
      const endTotalW = (STEPS.length - 1) * peek + cardW;
      const endOffset = Math.max((stageW - endTotalW) / 2, 0);
      const startOffset = endOffset;

      metrics = { cardW, gap, peek, endOffset, startOffset };
    };

    const getTargetProgress = () => {
      const rect = track.getBoundingClientRect();
      const totalScroll = Math.max(track.offsetHeight - window.innerHeight, 1);
      return Math.min(Math.max(-rect.top / totalScroll, 0), 1);
    };

    const applyTransforms = (progress: number) => {
      if (window.innerWidth < 768) {
        for (let i = 0; i < STEPS.length; i++) {
          const el = cardRefs.current[i];
          if (el) el.style.transform = "";
        }
        return;
      }

      const { cardW, gap, peek, endOffset, startOffset } = metrics;
      const step = cardW + gap;
      const lastIndex = STEPS.length - 1;
      const totalShift =
        startOffset + lastIndex * step - (endOffset + lastIndex * peek);
      const shift = progress * totalShift;

      for (let i = 0; i < STEPS.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const startX = startOffset + i * step;
        const endX = endOffset + i * peek;
        // Cards start lined up side-by-side and glide together smoothly, docking into a centered stack
        const x = Math.max(endX, startX - shift);

        el.style.transform = `translate3d(${x.toFixed(1)}px, 0px, 0px)`;
      }
    };

    const tick = () => {
      rafId = 0;
      const diff = targetProgress - currentProgress;

      if (Math.abs(diff) <= 0.0004) {
        currentProgress = targetProgress;
        applyTransforms(currentProgress);
        return;
      }

      // Buttery lerp easing removes mouse-wheel notch jitter
      currentProgress += diff * 0.11;
      applyTransforms(currentProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetProgress = getTargetProgress();
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onResize = () => {
      measure();
      targetProgress = getTargetProgress();
      currentProgress = targetProgress;
      applyTransforms(currentProgress);
    };

    measure();
    targetProgress = getTargetProgress();
    currentProgress = targetProgress;
    applyTransforms(currentProgress);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="process"
      ref={trackRef}
      className="relative bg-[#0b0018] md:h-[340vh]"
      style={{ overflowX: "clip" }}
    >
      {/* Sticky full-viewport stage — compact vertical rhythm keeps cards centered & fully visible */}
      <div className="relative flex flex-col justify-center overflow-hidden bg-[#0b0018] py-16 md:sticky md:top-0 md:min-h-[100svh] md:py-0 md:pt-[90px] md:pb-5">
        {/* Isolated GPU-cached static background layer (prevents per-frame re-blending lag) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 isolate"
          style={{ transform: "translateZ(0)", contain: "strict" }}
        >
          {/* Exact Figma Tiles Background — Left side with pixel-locked glowing '+' stars */}
          <TilesBg
            showStars
            delayA="0.3s"
            delayB="2.9s"
            className="absolute -left-[120px] top-[6%] h-[680px] sm:-left-[60px] lg:-left-[20px] lg:h-[780px]"
            imgClassName="opacity-85 mix-blend-lighten"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 84% 84% at 36% 48%, black 42%, transparent 90%)",
              maskImage:
                "radial-gradient(ellipse 84% 84% at 36% 48%, black 42%, transparent 90%)",
            }}
          />

          {/* Exact Figma Tiles Background — Right side mirrored with pixel-locked glowing '+' stars */}
          <TilesBg
            showStars
            delayA="1.8s"
            delayB="4.3s"
            className="absolute -right-[140px] bottom-[-8%] h-[660px] -scale-x-100 sm:-right-[80px] lg:-right-[30px] lg:h-[760px]"
            imgClassName="opacity-85 mix-blend-lighten"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 84% 84% at 44% 52%, black 44%, transparent 92%)",
              maskImage:
                "radial-gradient(ellipse 84% 84% at 44% 52%, black 44%, transparent 92%)",
            }}
          />

          {/* Soft deep-violet ambient glows matching creatibuzstudio.com */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 40% 55% at 6% 52%, rgba(114, 24, 224, 0.28) 0%, rgba(68, 12, 145, 0.12) 48%, transparent 78%), radial-gradient(ellipse 38% 52% at 94% 72%, rgba(108, 22, 214, 0.22) 0%, rgba(62, 10, 132, 0.10) 48%, transparent 76%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1131px] px-4 sm:px-6 xl:px-0">
          {/* Header Block matching Figma 6273:3161-3163, compact for laptop screens */}
          <div className="flex flex-col items-center text-center">
            <div className="relative inline-flex h-[32px] items-center justify-center gap-[7px] overflow-hidden rounded-[9px] border border-[#9c4fff33] px-[14px] shadow-[inset_1px_-2px_3px_0px_#9c4fff40] xl:h-[34px] xl:px-[16px]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#110522] to-[#381960]"
              />
              <img
                src="/images/process/quotes.svg"
                alt=""
                aria-hidden="true"
                className="relative z-10 h-[17px] w-[17px] shrink-0 xl:h-[19px] xl:w-[19px]"
              />
              <span className="relative z-10 bg-gradient-to-b from-white to-[#c59bfd] bg-clip-text font-inter text-[13px] font-normal leading-[18px] tracking-[-0.2px] text-transparent xl:text-[14px]">
                Our Design Process
              </span>
            </div>

            <h2 className="mt-2.5 max-w-[740px] text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] text-white sm:text-[38px] lg:text-[42px] xl:mt-3 xl:text-[48px]">
              Efficient Progress,
              <br />
              <span className="bg-gradient-to-b from-white via-[#efe4ff] to-[#d4b6ff] bg-clip-text text-transparent">
                Exceptional Results
              </span>
            </h2>

            <p className="mt-2.5 max-w-[700px] text-[14px] font-normal leading-[1.52] text-white/75 sm:text-[15px] xl:mt-3 xl:text-[16px]">
              We simplify the product creation process for SaaS companies by
              combining strategy, design, &amp; development into one efficient
              workflow focused on faster launches.
            </p>
          </div>

          {/* Card Stage — Desktop conveyor-to-centered-stack / Mobile swipe */}
          <div
            ref={stageRef}
            className="relative mt-8 flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory md:mt-6 md:block md:h-[312px] md:overflow-visible md:pb-0 lg:mt-6 lg:h-[328px] xl:mt-7 xl:h-[344px]"
          >
            {STEPS.map((item, idx) => (
              <div
                key={item.step}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{
                  zIndex: idx + 1,
                }}
                className="flex h-[324px] w-[264px] shrink-0 snap-start flex-col rounded-[22px] bg-white px-6 py-7 text-black shadow-[0_14px_34px_rgba(0,0,0,0.22)] md:absolute md:left-0 md:top-0 md:h-[312px] md:w-[258px] md:rounded-[24px] md:px-6 md:py-6 md:shadow-[-10px_0_24px_rgba(8,0,22,0.16)] md:[backface-visibility:hidden] md:will-change-transform lg:h-[328px] lg:w-[272px] lg:px-[25px] lg:py-[28px] xl:h-[344px] xl:w-[286px] xl:rounded-[25px] xl:px-[26px] xl:py-[30px]"
              >
                <div className="shrink-0">
                  <img
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                    className={`${item.iconClass} object-contain`}
                  />
                </div>

                <div className="mt-6 xl:mt-7">
                  <span className="inline-flex h-[26px] items-center rounded-[25px] bg-[#e1e0e2]/60 px-[13px] text-[12.5px] font-normal leading-none text-[#3a3939]">
                    {item.step}
                  </span>

                  <h3 className="mt-3 text-[24px] font-semibold leading-[1.16] tracking-[-0.03em] text-black lg:text-[26px] xl:text-[28px]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] font-normal leading-[1.48] text-[#1a1a1a]/90 lg:text-[15px] xl:text-[15.5px]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
