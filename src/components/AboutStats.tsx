"use client";

import React, { useEffect, useRef, useState } from "react";

const HEADING_PART_1 = "I'm a Product Designer crafting ";
const HEADING_PART_2 = "Meaningful ";
const HEADING_PART_3 = "Digital Experiences.";
const TOTAL_CHARS =
  HEADING_PART_1.length + HEADING_PART_2.length + HEADING_PART_3.length;

const stats = [
  { target: 700, pad: 0, suffix: "+", label: "Project Completed" },
  { target: 500, pad: 0, suffix: "+", label: "Satisfied Customer" },
  { target: 40, pad: 0, suffix: "+", label: "Trusted Industry" },
  { target: 6, pad: 2, suffix: "+", label: "Years of Experience" },
];

export function AboutStats() {
  const sectionRef = useRef<HTMLElement>(null);
  const hasTriggeredRef = useRef(false);

  const [typedCount, setTypedCount] = useState(0);
  const [typingDone, setTypingDone] = useState(false);
  const [showCursor, setShowCursor] = useState(false);
  const [statValues, setStatValues] = useState<number[]>(() =>
    stats.map(() => 0)
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let typeTimer: number | null = null;
    let cursorTimer: number | null = null;
    let waitLoaderTimer: number | null = null;
    let rafId = 0;

    const fullText = HEADING_PART_1 + HEADING_PART_2 + HEADING_PART_3;

    const startAnimations = () => {
      if (reducedMotion) {
        setTypedCount(TOTAL_CHARS);
        setTypingDone(true);
        setShowCursor(false);
        setStatValues(stats.map((s) => s.target));
        return;
      }

      // 1. Calm, deliberate editorial typing animation (~75ms/char, brief pauses between lines)
      setShowCursor(true);
      let idx = 0;
      const stepType = () => {
        idx += 1;
        setTypedCount(idx);
        if (idx < TOTAL_CHARS) {
          const ch = fullText[idx - 1];
          let delay = 75;
          if (idx === HEADING_PART_1.length) {
            delay = 260; // natural breath between line 1 & line 2
          } else if (idx === HEADING_PART_1.length + HEADING_PART_2.length) {
            delay = 180; // subtle emphasis pause before italic "Digital Experiences."
          } else if (ch === " ") {
            delay = 55;
          } else if (ch === "." || ch === ",") {
            delay = 180;
          }
          typeTimer = window.setTimeout(stepType, delay);
        } else {
          setTypingDone(true);
          cursorTimer = window.setTimeout(() => setShowCursor(false), 900);
        }
      };
      // Brief pause so the blinking cursor catches the eye before the first letter types
      typeTimer = window.setTimeout(stepType, 320);

      // 2. Smooth, unhurried ease-out cubic count-up for stats (~2.4s)
      const startTime = performance.now() + 250;
      const duration = 2400;
      const tickStats = (now: number) => {
        if (now < startTime) {
          rafId = requestAnimationFrame(tickStats);
          return;
        }
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setStatValues(stats.map((s) => Math.round(s.target * eased)));
        if (progress < 1) {
          rafId = requestAnimationFrame(tickStats);
        }
      };
      rafId = requestAnimationFrame(tickStats);
    };

    const runOnce = () => {
      if (hasTriggeredRef.current) return;
      hasTriggeredRef.current = true;

      // Never start typing behind the PageLoader splash screen
      const checkLoader = () => {
        if (document.documentElement.classList.contains("is-loading")) {
          waitLoaderTimer = window.setTimeout(checkLoader, 100);
        } else {
          startAnimations();
        }
      };
      checkLoader();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          runOnce();
        }
      },
      { threshold: 0.45, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (typeTimer !== null) window.clearTimeout(typeTimer);
      if (cursorTimer !== null) window.clearTimeout(cursorTimer);
      if (waitLoaderTimer !== null) window.clearTimeout(waitLoaderTimer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const typed1 = HEADING_PART_1.slice(0, Math.min(typedCount, HEADING_PART_1.length));
  const remAfter1 = Math.max(0, typedCount - HEADING_PART_1.length);
  const typed2 = HEADING_PART_2.slice(0, Math.min(remAfter1, HEADING_PART_2.length));
  const remAfter2 = Math.max(0, remAfter1 - HEADING_PART_2.length);
  const typed3 = HEADING_PART_3.slice(0, Math.min(remAfter2, HEADING_PART_3.length));

  const cursorBar = showCursor ? (
    <span
      aria-hidden="true"
      className={`ml-[2px] inline-block h-[0.82em] w-[3px] translate-y-[0.06em] rounded-full bg-gradient-to-b from-white via-[#d8b4fe] to-[#9333ea] shadow-[0_0_12px_rgba(168,85,247,0.85)] transition-opacity duration-500 ${
        typingDone ? "opacity-0" : "animate-pulse opacity-100"
      }`}
    />
  ) : null;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#090014] pt-20 pb-28 sm:pt-24 sm:pb-32 lg:pt-28 lg:pb-40"
    >
      {/* Crisp top-left & right-side Figma purple ambient glows BEHIND the dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[110px] -top-[155px] h-[470px] w-[540px] rounded-full bg-[#7816ec]/65 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[80px] bottom-[50px] h-[300px] w-[360px] rounded-full bg-[#520eb0]/35 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[100px] top-[6%] h-[400px] w-[380px] rounded-full bg-[#6414d2]/45 blur-[120px]"
      />

      {/* Exact Figma Gradient Blurs (6273:1134 & 6273:1135) — placed BELOW dots so top-left dots stay crisp! */}
      <img
        src="/images/gradient-blur-about.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-[140px] -top-[100px] h-[367px] w-[388px] max-w-none select-none opacity-95"
      />
      <img
        src="/images/gradient-blur-about.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-[120px] top-[22%] h-[367px] w-[388px] max-w-none select-none opacity-80"
      />

      {/* Crisp multi-point water-ripple drops + sweeping side-to-side shadow illuminating the dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Horizontal side-to-side glowing wave */}
        <div
          className="animate-about-sweep absolute inset-0 mix-blend-screen"
          style={{
            background:
              "linear-gradient(96deg, transparent 15%, rgba(132, 42, 248, 0.22) 42%, rgba(208, 152, 255, 0.42) 50%, rgba(124, 34, 240, 0.20) 58%, transparent 85%)",
          }}
        />
        {/* Drop 1 — left-top */}
        <div
          className="animate-about-ripple absolute left-[20%] top-[28%] h-[780px] w-[780px] rounded-full mix-blend-screen"
          style={{
            background:
              "radial-gradient(circle, transparent 34%, rgba(152, 68, 255, 0.18) 46%, rgba(224, 192, 255, 0.62) 52%, rgba(124, 34, 240, 0.24) 59%, transparent 70%)",
          }}
        />
        {/* Drop 2 — center */}
        <div
          className="animate-about-ripple absolute left-[52%] top-[52%] h-[860px] w-[860px] rounded-full mix-blend-screen"
          style={{
            animationDelay: "1.8s",
            background:
              "radial-gradient(circle, transparent 34%, rgba(152, 68, 255, 0.16) 46%, rgba(216, 178, 255, 0.56) 52%, rgba(118, 30, 236, 0.22) 59%, transparent 70%)",
          }}
        />
        {/* Drop 3 — right-bottom */}
        <div
          className="animate-about-ripple absolute left-[82%] top-[68%] h-[740px] w-[740px] rounded-full mix-blend-screen"
          style={{
            animationDelay: "3.6s",
            background:
              "radial-gradient(circle, transparent 34%, rgba(152, 68, 255, 0.18) 46%, rgba(224, 192, 255, 0.58) 52%, rgba(124, 34, 240, 0.22) 59%, transparent 70%)",
          }}
        />
      </div>

      {/* Exact Figma Dot Pattern (6273:1136) — delicate, soft & subtle with clear text readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 46% 44% at 62% 54%, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.75) 65%, black 100%)",
          maskImage:
            "radial-gradient(ellipse 46% 44% at 62% 54%, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.75) 65%, black 100%)",
        }}
      >
        <img
          src="/images/dot-pattern.png"
          alt=""
          className="h-full w-full object-cover object-top opacity-[0.18]"
          style={{ filter: "invert(1)" }}
        />
      </div>

      {/* Exact Figma 6273:1137 full-height smooth fade: crisp dots at top -> pure #000000 at bottom seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.12) 40%, rgba(0, 0, 0, 0.62) 72%, #000000 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1217px] px-5 sm:px-8 xl:px-0 2xl:max-w-[1380px]">
        {/* Badge: • UI UX Designer (6273:376) */}
        <div className="inline-flex items-center gap-[12px]">
          <span className="h-[10px] w-[10px] rounded-full bg-white" />
          <span className="text-[17px] font-normal capitalize leading-[28px] tracking-[0.02em] text-white sm:text-[19px]">
            UI UX Designer
          </span>
        </div>

        {/* Content Grid matching Figma */}
        <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Portrait (6273:375) */}
          <div className="lg:col-span-3">
            <div className="relative mx-auto w-full max-w-[260px] overflow-hidden rounded-[16px] lg:mx-0">
              <img
                src="/images/about-portrait.png"
                alt="Abdul Hakim — Product Designer"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          {/* Right Heading, Bio, Stats */}
          <div className="lg:col-span-9">
            {/* Heading (6273:392) — Zero-layout-shift one-time typing animation */}
            <h2 className="relative text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[46px] lg:text-[56px] lg:leading-[66px]">
              {/* Invisible full heading reserves exact height & keeps SEO / screen readers intact */}
              <span className="invisible select-none">
                {HEADING_PART_1}
                <span className="block sm:inline">
                  {HEADING_PART_2}
                  <em className="font-[family-name:var(--font-dm-serif)] font-normal italic text-white">
                    {HEADING_PART_3}
                  </em>
                </span>
              </span>

              {/* Visual typing overlay */}
              <span aria-hidden="true" className="absolute inset-0">
                {typed1}
                {remAfter1 === 0 && cursorBar}
                {remAfter1 > 0 && (
                  <span className="block sm:inline">
                    {typed2}
                    {remAfter2 === 0 && cursorBar}
                    {remAfter2 > 0 && (
                      <em className="font-[family-name:var(--font-dm-serif)] font-normal italic text-white">
                        {typed3}
                      </em>
                    )}
                    {remAfter2 > 0 && cursorBar}
                  </span>
                )}
              </span>
            </h2>

            {/* Bio Paragraph (6273:379) */}
            <p className="mt-7 max-w-[850px] text-[17px] font-normal leading-[1.6] tracking-[-0.015em] text-[#bfbfbf] sm:text-[20px] lg:text-[22px] lg:leading-[1.55]">
              With 6 years of experience and a proven track record of success in
              designing innovative and engaging solutions for a wide range of
              clients, including SaaS, fintech, B2B, real-estate, healthcare,
              and e-commerce. I am confident in my ability to create solutions
              that drive results and exceed expectations.
            </p>

            {/* 4 Stat Columns (6273:380 - 6273:389) — Smooth one-time count-up */}
            <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4 lg:mt-14 lg:gap-10">
              {stats.map((stat, i) => {
                const formatted =
                  stat.pad > 0
                    ? String(statValues[i]).padStart(stat.pad, "0")
                    : String(statValues[i]);
                return (
                  <div key={stat.label} className="flex flex-col gap-[10px]">
                    <span className="tabular-nums text-[38px] font-light leading-none text-white sm:text-[44px] lg:text-[48px]">
                      {formatted}
                      {stat.suffix}
                    </span>
                    <span className="text-[15px] font-normal text-white/95 sm:text-[17px]">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
