"use client";

import React, { useEffect, useState } from "react";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  image: string;
  metric: string;
  metricLabel: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "“I’ve worked with abdul hakim on three websites, and they’ve been nothing but exceptional. Their design is top-notch, development is reliable, and communication is always smooth. They quickly act on feedback and deliver exactly what I need. For me, they’re a 10/10 partner for all things design and development.”",
    name: "Jessica Epley",
    role: "Finance Manager, TN Home Buyers",
    image: "/images/testimonials/client-1.png",
    metric: "98%",
    metricLabel:
      "Projects delivered successfully with a strong focus on quality, performance and good user experience",
  },
  {
    quote:
      "“Abdul Hakim transformed our complex SaaS dashboard into an intuitive, high-converting product experience. Onboarding drop-off fell immediately after launch, and our engineering team loved how cleanly every component and auto-layout screen was organized in Figma.”",
    name: "Hannah Morales",
    role: "Co-Founder, PulseFlow Analytics",
    image: "/images/testimonials/client-2.jpg",
    metric: "4.9★",
    metricLabel:
      "Average client satisfaction rating across 450+ verified reviews on Fiverr and direct SaaS engagements",
  },
  {
    quote:
      "“Working with Creatibuz Studio felt like adding a senior product designer to our leadership team overnight. Fast turnaround, sharp UX strategy, and pixel-accurate delivery helped us close our seed round with confidence.”",
    name: "David Carter",
    role: "VP of Product, FinStack Cloud",
    image: "/images/testimonials/client-3.jpg",
    metric: "3.2x",
    metricLabel:
      "Average conversion lift achieved through focused UX audits, clear flows, and strategic redesigns",
  },
];

const AUTO_INTERVAL_MS = 2800;

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, tick]);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
    setTick((n) => n + 1);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    setTick((n) => n + 1);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#0b0018] py-20 sm:py-24 lg:py-28"
    >
      {/* Exact Figma Tiles Background — Left grid behind photo & heading */}
      <img
        src="/images/services/tiles-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-[120px] top-[6%] h-[680px] w-auto max-w-none select-none opacity-90 mix-blend-lighten sm:-left-[60px] lg:-left-[10px] lg:h-[780px]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 84% 84% at 36% 48%, black 42%, transparent 90%)",
          maskImage:
            "radial-gradient(ellipse 84% 84% at 36% 48%, black 42%, transparent 90%)",
        }}
      />

      {/* Exact Figma Tiles Background — Right mirrored grid */}
      <img
        src="/images/services/tiles-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-[140px] top-[12%] h-[660px] w-auto max-w-none -scale-x-100 select-none opacity-90 mix-blend-lighten sm:-right-[80px] lg:-right-[20px] lg:h-[760px]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 84% 84% at 44% 50%, black 44%, transparent 92%)",
          maskImage:
            "radial-gradient(ellipse 84% 84% at 44% 50%, black 44%, transparent 92%)",
        }}
      />

      {/* Soft deep-violet ambient glows flanking the heading & cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 38% 42% at 10% 42%, rgba(124, 34, 240, 0.30) 0%, rgba(74, 16, 156, 0.14) 48%, transparent 78%), radial-gradient(ellipse 36% 42% at 92% 48%, rgba(114, 24, 224, 0.24) 0%, rgba(68, 12, 145, 0.10) 48%, transparent 76%)",
        }}
      />

      {/* Seamless bottom feather dissolving completely into #0b0018 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[120px] bg-gradient-to-t from-[#0b0018] via-[#0b0018]/65 to-transparent"
      />

      {/* Subtle glowing '+' cross-star right beside the subtitle ('Saying') */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[68%] top-[25%] hidden lg:block"
      >
        <div className="animate-star-pulse relative h-[54px] w-[54px]">
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-purple-200/80 to-transparent" />
          <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-purple-200/80 to-transparent" />
          <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-200/80 blur-[3px]" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1176px] px-5 sm:px-8 xl:px-0 2xl:max-w-[1340px]">
        {/* Heading Block matching Figma 6273:6132 */}
        <div className="flex flex-col items-center text-center">
          <div className="relative inline-flex h-[36px] items-center justify-center gap-[8px] overflow-hidden rounded-[10px] border border-[#9c4fff33] px-[16px] shadow-[inset_1px_-2px_3px_0px_#9c4fff40]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#110522] to-[#381960]"
            />
            <img
              src="/images/process/quotes.svg"
              alt=""
              aria-hidden="true"
              className="relative z-10 h-[20px] w-[20px] shrink-0"
            />
            <span className="relative z-10 bg-gradient-to-b from-white to-[#c59bfd] bg-clip-text font-inter text-[14px] font-normal leading-[20px] tracking-[-0.2px] text-transparent">
              Testimonials
            </span>
          </div>

          <h2 className="mt-4 bg-gradient-to-b from-white via-[#f2e8ff] to-[#d9c0ff] bg-clip-text text-[32px] font-semibold leading-[1.16] tracking-[-0.025em] text-transparent sm:text-[44px] lg:text-[54px]">
            What Our Users are Saying
          </h2>

          <p className="mt-4 max-w-[540px] text-[15px] font-normal leading-[1.6] text-white/75 sm:text-[16px] lg:text-[17px]">
            Hear from founders and teams who built their products with Abdul
            Hakim.
          </p>
        </div>

        {/* Dynamic 3-Column Row matching exact Figma proportions (289 + 571 + 278) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mt-12 grid grid-cols-1 gap-5 lg:mt-[64px] lg:grid-cols-[289px_minmax(0,1fr)_278px] lg:gap-[19px]"
        >
          {/* Left Client Photo Card (6283:9870 — 289x382) */}
          <div className="relative mx-auto h-[360px] w-full max-w-[320px] overflow-hidden rounded-[18px] bg-[#2a2320] lg:mx-0 lg:h-[382px] lg:max-w-none">
            {TESTIMONIALS.map((item, idx) => (
              <img
                key={item.image}
                src={item.image}
                alt={item.name}
                className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ease-in-out ${
                  idx === activeIndex ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>

          {/* Center Review Card (6283:9874 — 571x382) */}
          <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[22px] border border-[#9c4fff38] bg-[#070012] p-7 shadow-[inset_0_0_16px_0_rgba(156,79,255,0.18)] sm:p-[34px] lg:h-[382px] lg:rounded-[25px]">
            {/* Top-right purple radial glow beneath dot pattern */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 68% 58% at 72% 0%, rgba(142, 42, 255, 0.50) 0%, rgba(86, 18, 178, 0.22) 48%, transparent 80%)",
              }}
            />

            {/* Exact Figma inverted dot-pattern.png with mask on the blended wrapper */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mix-blend-screen"
              style={{
                WebkitMaskImage:
                  "radial-gradient(ellipse 84% 72% at 68% 6%, black 22%, transparent 78%)",
                maskImage:
                  "radial-gradient(ellipse 84% 72% at 68% 6%, black 22%, transparent 78%)",
              }}
            >
              <img
                src="/images/dot-pattern.png"
                alt=""
                className="h-[950px] w-[800px] max-w-none rotate-180 object-cover opacity-55"
                style={{ filter: "invert(1) brightness(1.15)" }}
              />
            </div>

            {/* Content — crossfades smoothly on slide change */}
            <div className="relative z-10">
              <p className="text-[15px] font-normal text-white/85 sm:text-[16px]">
                Client Review
              </p>

              <div
                key={activeIndex}
                className="mt-5 animate-[fadeIn_450ms_ease-out] text-[16px] font-normal leading-[1.52] text-white/95 sm:text-[18.5px]"
              >
                {current.quote}
              </div>
            </div>

            <div className="relative z-10 mt-8 flex items-end justify-between gap-4">
              <div
                key={`meta-${activeIndex}`}
                className="animate-[fadeIn_450ms_ease-out]"
              >
                <p className="text-[22px] font-bold leading-[1.25] tracking-[-0.025em] text-white sm:text-[26px]">
                  {current.name}
                </p>
                <p className="mt-1 text-[14px] font-medium text-white/80 sm:text-[15.5px]">
                  {current.role}
                </p>
              </div>

              {/* Exact Figma Prev / Next Purple Buttons (6283:9983) */}
              <div className="flex shrink-0 items-center gap-[9px]">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="inline-flex h-[32px] w-[32px] cursor-pointer items-center justify-center rounded-[6px] bg-[#9414f6] transition-transform duration-150 hover:scale-105 hover:bg-[#a333ff] active:scale-95"
                >
                  <img
                    src="/images/testimonials/arrow-left.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-[16px] w-[16px] -scale-y-100 rotate-180"
                  />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="inline-flex h-[32px] w-[32px] cursor-pointer items-center justify-center rounded-[6px] bg-[#9414f6] transition-transform duration-150 hover:scale-105 hover:bg-[#a333ff] active:scale-95"
                >
                  <img
                    src="/images/testimonials/arrow-right.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-[16px] w-[16px]"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Right Metric Card (6283:9871 — 278x382) */}
          <div className="relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-[22px] border border-[#9c4fff38] bg-gradient-to-b from-[#130329] to-[#080014] p-7 lg:h-[382px] lg:rounded-[25px] lg:pb-[44px]">
            <div
              key={`metric-${activeIndex}`}
              className="animate-[fadeIn_450ms_ease-out]"
            >
              <p className="text-[48px] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-[54px]">
                {current.metric}
              </p>
              <p className="mt-3 text-[14.5px] font-normal leading-[1.52] text-white/75">
                {current.metricLabel}
              </p>
            </div>
          </div>
        </div>

        {/* Subtle progress dot indicators */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.name}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setTick((n) => n + 1);
              }}
              aria-label={`Show review from ${item.name}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? "w-7 bg-[#a24eff]"
                  : "w-1.5 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
