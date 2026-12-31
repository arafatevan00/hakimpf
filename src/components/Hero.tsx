import React from "react";
import { BookingTrigger } from "./BookingModal";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#090014] lg:max-h-[920px] 2xl:max-h-[1000px]"
    >
      {/* 1. Exact Figma Hero Glows — silky GPU-only drifting ambient purple light */}
      {/* Single continuous smooth vertical left-side purple glow (zero dark gap at UI UX Designer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[14%] animate-hero-glow-left max-md:opacity-55"
        style={{
          background:
            "radial-gradient(ellipse 46% 86% at 14% 60%, rgba(156, 94, 239, 0.80) 0%, rgba(116, 32, 242, 0.44) 38%, rgba(64, 12, 148, 0.2) 64%, transparent 86%)",
        }}
      />

      {/* Top-right rich pure electric purple glow (toned down pinkish tint) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[14%] animate-hero-glow-right max-md:opacity-65"
        style={{
          background:
            "radial-gradient(ellipse 50% 80% at 84% 26%, rgba(116, 25, 245, 0.94) 0%, rgba(92, 14, 224, 0.68) 30%, rgba(46, 6, 128, 0.34) 52%, transparent 80%)",
        }}
      />

      {/* Center-right deep indigo shadow halo — Ellipse 4346 (#1C0041) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 42% 62% at 54% 48%, rgba(28, 0, 65, 0.82) 0%, rgba(9, 0, 20, 0.48) 52%, transparent 82%)",
        }}
      />

      {/* Soft dark valley behind top-center nav & headline (allows subtle curtain folds through) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 32% 38% at 32% 16%, rgba(6, 0, 14, 0.72) 0%, rgba(9, 0, 20, 0.36) 58%, transparent 100%)",
        }}
      />

      {/* 2. Real swaying vertical velvet curtain folds (oversized -inset-x-[120px] so edges never clip!) */}
      <div
        aria-hidden="true"
        className="hero-curtain-layer pointer-events-none absolute -inset-x-[120px] inset-y-0"
      />
      <div
        aria-hidden="true"
        className="hero-curtain-depth pointer-events-none absolute -inset-x-[120px] inset-y-0"
      />

      {/* Side-to-side sweeping luminous silk wave + shadow traveling across the curtain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen"
      >
        <div
          className="h-full w-full animate-hero-curtain-wave"
          style={{
            background:
              "linear-gradient(102deg, transparent 18%, rgba(124, 34, 240, 0.22) 38%, rgba(214, 174, 255, 0.42) 50%, rgba(124, 34, 240, 0.20) 62%, transparent 82%)",
          }}
        />
      </div>

      {/* Alternating corner water-drop ripple rings radiating across the Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen"
      >
        {/* Top-right corner ripple drop */}
        <div
          className="animate-hero-ripple absolute left-[84%] top-[24%] h-[780px] w-[780px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, transparent 36%, rgba(164, 92, 255, 0.14) 48%, rgba(226, 198, 255, 0.52) 52%, rgba(132, 42, 248, 0.22) 58%, transparent 68%)",
          }}
        />
        {/* Bottom-left corner ripple drop (staggered) */}
        <div
          className="animate-hero-ripple absolute left-[12%] top-[74%] h-[740px] w-[740px] rounded-full"
          style={{
            animationDelay: "2.9s",
            background:
              "radial-gradient(circle, transparent 36%, rgba(164, 92, 255, 0.14) 48%, rgba(220, 186, 255, 0.48) 52%, rgba(124, 34, 240, 0.20) 58%, transparent 68%)",
          }}
        />
      </div>

      {/* 3. Exact Figma Bottom Black Gradient (6273:1324 — 191px, to 75% #090014) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[191px] bg-gradient-to-b from-[#09001400] to-[#090014] to-75%"
      />

      {/* 4. Main Content Grid — responsive for BOTH laptops & large monitors */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1217px] flex-1 grid-cols-1 items-end gap-8 px-5 pt-24 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-4 xl:px-0 2xl:max-w-[1380px] lg:pt-20">
        {/* Left Copy */}
        <div className="self-center pb-4 pt-6 lg:col-span-6 lg:pb-10 lg:pt-0">
          {/* Badge: • UI UX Designer */}
          <div className="inline-flex items-center gap-[12px]">
            <span className="h-[10px] w-[10px] rounded-full bg-white" />
            <span className="text-[17px] font-normal capitalize leading-[28px] tracking-[0.02em] text-white sm:text-[19px]">
              UI UX Designer
            </span>
          </div>

          {/* Heading */}
          <h1 className="mt-4 text-[42px] font-medium capitalize leading-[1.03] tracking-[-0.06em] text-white sm:text-[64px] lg:mt-5 lg:text-[74px] xl:text-[84px] 2xl:text-[92px]">
            I&apos;m Abdul Hakim
          </h1>

          {/* Subtitle */}
          <p className="mt-5 max-w-[560px] text-[16px] font-normal capitalize leading-[1.6] tracking-[0.015em] text-white/95 sm:text-[19px] lg:mt-6 lg:text-[21px] lg:leading-[34px] xl:text-[23px] xl:leading-[38px]">
            I create thoughtful user experiences, intuitive interfaces, and
            scalable design systems web and mobile products for SaaS and
            Startup.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4 lg:mt-9 lg:gap-[18px]">
            <BookingTrigger className="figma-btn-primary relative inline-flex h-[50px] w-[192px] cursor-pointer items-center justify-between overflow-hidden pl-[16px] pr-[7px] font-inter text-[15px] font-medium tracking-[-0.4px] text-white lg:h-[52px] lg:w-[197px] lg:text-[16px]">
              <img
                src="/images/btn-gradient.svg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[51px] left-1/2 h-[64px] w-[175px] max-w-none -translate-x-1/2"
              />
              <span className="relative z-10 whitespace-nowrap leading-[24px]">
                Book a Free Call
              </span>
              <span className="relative z-10 inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-black/30 lg:h-[35.3px] lg:w-[35.3px]">
                <img
                  src="/images/arrow-white.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-[20px] w-[20px] -rotate-45 lg:h-[22px] lg:w-[22px]"
                />
              </span>
            </BookingTrigger>

            <a
              href="https://www.behance.net/mdabdulhakim20"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[50px] w-[192px] items-center justify-between rounded-[15px] border border-white bg-transparent pl-[22px] pr-[7px] text-[15px] font-medium tracking-[-0.02em] text-white transition-colors hover:bg-white/10 lg:h-[52px] lg:w-[198px] lg:pl-[24px] lg:pr-[8px] lg:text-[16px]"
            >
              <span className="whitespace-nowrap leading-[24px]">
                Explore Project
              </span>
              <span className="inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-white lg:h-[35.3px] lg:w-[35.3px]">
                <img
                  src="/images/arrow-dark.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-[20px] w-[20px] -rotate-45 lg:h-[22px] lg:w-[22px]"
                />
              </span>
            </a>
          </div>
        </div>

        {/* Right Portrait — 100% crisp hair/head; dark shadow strictly over the bottom-right coat cut */}
        <div className="relative flex items-end justify-center self-end lg:col-span-6 lg:justify-end">
          <div className="relative w-full max-w-[400px] sm:max-w-[480px] lg:max-w-[540px] xl:max-w-[580px] 2xl:max-w-[640px]">
            <img
              src="/images/hero-portrait-raw1.png"
              alt="Abdul Hakim - Product Designer portrait"
              className="h-auto max-h-[54svh] w-full object-contain object-bottom lg:max-h-[calc(100svh-104px)] xl:max-h-[700px] 2xl:max-h-[780px]"
            />
            {/* Ultra-soft seamless fade over the right coat shoulder (no visible rim/line!) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-[16%] bottom-0 h-[48%] w-[56%]"
              style={{
                background:
                  "radial-gradient(ellipse 90% 90% at 68% 88%, #090014 0%, rgba(9, 0, 20, 0.94) 28%, rgba(9, 0, 20, 0.5) 50%, transparent 70%)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Soft ambient dark base shadow on far bottom-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 z-10 h-[210px] w-[340px]"
        style={{
          background:
            "radial-gradient(ellipse 100% 100% at 96% 100%, #090014 0%, rgba(9, 0, 20, 0.85) 36%, transparent 76%)",
        }}
      />
    </section>
  );
}
