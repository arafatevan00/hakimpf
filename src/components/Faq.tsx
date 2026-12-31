"use client";

import React, { useState } from "react";
import { GridCrossStar } from "./GridCrossStar";

const faqs = [
  {
    q: "How can I start a project with Creatibuz Studio?",
    a: "Starting a project with us is simple. Just reach out through our contact form or email and share a brief about your needs. We’ll schedule a call to understand your goals, discuss the scope, and recommend the right approach tailored to your product or brand.",
  },
  {
    q: "Why is Creatibuz Studio different?",
    a: "The team at Creatibuz Studio prioritizes a perfect mix of creativity, client-focused strategy, and deep industry insights. We consistently deliver high-quality UI/UX design across branding, product design, and web design. Our collaborative process ensures designs align with your goals to help your brand grow and succeed. This is definitely a unique process that makes us different from others.",
  },
  {
    q: "How long does a UI/UX project take?",
    a: "Timelines for a UI/UX design project usually vary by scope. A basic MVP design takes 2 to 4 weeks, while a full product design service with usability testing typically runs 6 to 12 weeks.",
  },
  {
    q: "Is Design Creatibuz Studio a start-up-friendly agency?",
    a: "Yes, Creatibuz Studio is a start-up-friendly agency. We understand the unique challenges start-ups face and offer affordable and flexible design solutions that fit your budget and needs. Our team is committed to helping your start-up build a strong brand and user-friendly digital presence from the ground up.",
  },
  {
    q: "What design tools do you use?",
    a: "We use different industry-leading tools. For pixel-perfect UI/UX and web designs, we swear by Figma and FigJam. When it comes to crafting visually stunning branding and product designs, our go-to is the Adobe suite, which includes Photoshop and Illustrator. And for seamless project documentation? Notion's got our back. All are aimed at delivering top-quality results.",
  },
  {
    q: "Do you provide UX audits or redesigns for existing products?",
    a: "Yes, we offer detailed UX audits as well as full redesign services. Whether your product needs usability improvements or a visual refresh, we analyze existing flows, identify issues, and create strategic design solutions. We manage everything to boost the user experience and performance of your platform.",
  },
  {
    q: "How much do UI/UX design services cost?",
    a: "Cost depends on project scope, complexity, and deliverables. Our affordable UI/UX design services start from $1500 for packages like lean MVP design packages and full design system builds personalized to your budget.",
  },
  {
    q: "What deliverables will I receive?",
    a: "You receive wireframes, interactive prototypes, user flows, design tokens, a full component library, Figma source files, and a structured developer handoff package ready for immediate implementation.",
  },
  {
    q: "Do you work with startups and early-stage products?",
    a: "Yes, we love working with startups. Our MVP design and responsive UI/UX design services are built to help early-stage founders quickly validate ideas and confidently attract investors.",
  },
  {
    q: "Do I need user testing in the UX design process?",
    a: "Yes, usability testing removes guesswork entirely. It validates design decisions, uncovers hidden friction inside user flows, and directly improves conversion rate optimization before your product reaches real users.",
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

      {/* Exact Figma Tiles Background — Upper-right mirrored grid */}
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

      {/* Rich soft deep-violet ambient glows flanking the heading */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 38% 36% at 10% 18%, rgba(124, 34, 240, 0.34) 0%, rgba(74, 16, 156, 0.16) 46%, transparent 78%), radial-gradient(ellipse 38% 36% at 90% 16%, rgba(124, 34, 240, 0.30) 0%, rgba(74, 16, 156, 0.14) 46%, transparent 78%)",
        }}
      />

      {/* Staggered sequential glowing '+' stars (one lights up smoothly after another) */}
      <GridCrossStar
        size="md"
        delay="0s"
        duration="6.6s"
        className="left-[5%] top-[28%] hidden lg:block"
      />
      <GridCrossStar
        size="sm"
        delay="2.1s"
        duration="7.2s"
        variant="white"
        className="left-[8%] top-[54%] hidden lg:block"
      />
      <GridCrossStar
        size="lg"
        delay="4.2s"
        duration="6.8s"
        className="right-[6%] top-[24%] hidden lg:block"
      />
      <GridCrossStar
        size="sm"
        delay="1.2s"
        duration="7.6s"
        className="right-[9%] bottom-[22%] hidden lg:block"
      />
      <GridCrossStar
        size="md"
        delay="3.4s"
        duration="6.4s"
        variant="white"
        className="left-[7%] bottom-[16%] hidden lg:block"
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

        {/* All 10 Live Creatibuz Studio FAQs */}
        <div className="mt-14 space-y-[20px] lg:mt-[72px]">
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
                  className="flex min-h-[80px] w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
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
                  <div className="px-6 pb-6 pt-0 text-[15px] font-normal leading-[25px] text-[#dec4ff]/90 sm:max-w-[820px] sm:text-[16px]">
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
