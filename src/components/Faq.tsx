"use client";

import React, { useState } from "react";
import { GridCrossStar } from "./GridCrossStar";

const faqs = [
  {
    q: "How long does a typical UI/UX design project take?",
    a: "Most projects are completed within 5–10 business days, depending on the scope and complexity. Larger or custom requests may take a bit longer. A clear timeline is always shared before we get started.",
  },
  {
    q: "How quickly can we get started after booking a call?",
    a: "Most engagements kick off within 2–3 business days after our discovery call and scope confirmation. Free UX Audits are delivered within 48–72 hours.",
  },
  {
    q: "What deliverables do I receive at the end?",
    a: "You receive well-organized Figma files with auto-layout, variables, design systems, interactive prototypes, responsive states, and clear documentation ready for developer handoff.",
  },
  {
    q: "Do you also handle frontend development?",
    a: "Yes. Alongside UI/UX design, we deliver pixel-accurate Next.js, Framer, or Webflow builds optimized for speed, accessibility, SEO, and Vercel hosting.",
  },
  {
    q: "How do revisions and communication work?",
    a: "We share regular progress updates via Slack, WhatsApp, or email along with quick Loom walkthroughs. Revisions are included until the core product experience feels right.",
  },
  {
    q: "Can I book a free UX Audit before committing?",
    a: "Absolutely. Click any Free UX Audit or Book a Free Call button to share your product link and receive actionable insights before starting a full project.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#0b0018] py-20 sm:py-24 lg:py-28"
    >
      {/* Exact Figma Tiles Background — Upper-left illuminated purple grid */}
      <img
        src="/images/services/tiles-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-[120px] -top-[40px] h-[680px] w-auto max-w-none select-none opacity-90 mix-blend-lighten sm:-left-[60px] lg:-left-[20px] lg:h-[780px]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 84% 84% at 34% 44%, black 42%, transparent 90%)",
          maskImage:
            "radial-gradient(ellipse 84% 84% at 34% 44%, black 42%, transparent 90%)",
        }}
      />

      {/* Exact Figma Tiles Background — Upper-right mirrored grid with glowing '+' star near heading */}
      <img
        src="/images/services/tiles-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-[140px] -top-[20px] h-[680px] w-auto max-w-none -scale-x-100 select-none opacity-95 mix-blend-lighten sm:-right-[80px] lg:-right-[20px] lg:h-[780px]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 84% 84% at 40% 44%, black 44%, transparent 92%)",
          maskImage:
            "radial-gradient(ellipse 84% 84% at 40% 44%, black 44%, transparent 92%)",
        }}
      />

      {/* Rich soft deep-violet ambient glows flanking the heading (matching Figma 6273:5922) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 38% 36% at 10% 18%, rgba(124, 34, 240, 0.34) 0%, rgba(74, 16, 156, 0.16) 46%, transparent 78%), radial-gradient(ellipse 38% 36% at 90% 16%, rgba(124, 34, 240, 0.30) 0%, rgba(74, 16, 156, 0.14) 46%, transparent 78%)",
        }}
      />

      {/* Kept soft glowing '+' cross-star requested by user */}
      <GridCrossStar
        size="sm"
        delay="1.1s"
        className="left-[8%] bottom-[22%] hidden lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1046px] px-4 sm:px-6 lg:px-0">
        {/* Heading Block matching Figma 6273:5922 */}
        <div className="flex flex-col items-center text-center">
          <div className="relative inline-flex h-[36px] items-center justify-center gap-[8px] overflow-hidden rounded-[10px] border border-[#9c4fff33] px-[16px] shadow-[inset_1px_-2px_3px_0px_#9c4fff40]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#110522] to-[#381960]"
            />
            <img
              src="/images/faq/seal-question.svg"
              alt=""
              aria-hidden="true"
              className="relative z-10 h-[20px] w-[20px] shrink-0"
            />
            <span className="relative z-10 bg-gradient-to-b from-white to-[#c59bfd] bg-clip-text font-inter text-[14px] font-normal leading-[20px] tracking-[-0.2px] text-transparent">
              Most Popular FAQ
            </span>
          </div>

          <h2 className="mt-4 bg-gradient-to-b from-white via-[#f2e8ff] to-[#d9c0ff] bg-clip-text text-[32px] font-semibold leading-[1.16] tracking-[-0.025em] text-transparent sm:text-[44px] lg:text-[54px]">
            Frequently Asked Question
          </h2>

          <p className="mt-4 max-w-[640px] text-[15px] font-normal leading-[1.6] text-white/75 sm:text-[16px] lg:text-[17px]">
            Find quick answers to common questions about our design process,
            timelines, and deliverables.
          </p>
        </div>

        {/* Exact Figma Accordions (6273:5927–5932): max-w 1046px, top glow gradient, thin +/- */}
        <div className="mt-14 space-y-[24px] lg:mt-[76px]">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-[16px] border transition-colors duration-200 ${
                  isOpen
                    ? "border-[#9440ff]/85 bg-gradient-to-b from-[#1c053a] to-[#0b0019] to-[28%] shadow-[0_0_28px_rgba(148,64,255,0.14)]"
                    : "border-[#9440ff]/45 bg-gradient-to-b from-[#1c053a] to-[#0b0019] to-[42%] hover:border-[#9440ff]/75"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[80px] w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span
                    className={`font-medium tracking-[-0.015em] text-[#ebdcff] transition-all ${
                      isOpen
                        ? "text-[19px] leading-[30px] sm:text-[22px] sm:leading-[32px]"
                        : "text-[17px] leading-[28px] sm:text-[20px] sm:leading-[32px]"
                    }`}
                  >
                    {item.q}
                  </span>
                  <img
                    src={
                      isOpen ? "/images/faq/minus.svg" : "/images/faq/plus.svg"
                    }
                    alt=""
                    aria-hidden="true"
                    className="h-[28px] w-[28px] shrink-0 sm:h-[32px] sm:w-[32px]"
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-[15px] font-normal leading-[25px] text-[#dec4ff]/90 sm:max-w-[780px] sm:text-[16px]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
