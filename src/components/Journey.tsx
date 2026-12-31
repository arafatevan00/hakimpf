import React from "react";
import Link from "next/link";
import { GridCrossStar } from "./GridCrossStar";

export function Journey() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0b0018] py-20 sm:py-24 lg:py-28"
    >
      {/* Exact Figma Tiles Background — Left-Top behind portrait corner (zero hard edge!) */}
      <img
        src="/images/services/tiles-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-[80px] -top-[40px] h-[720px] w-auto max-w-none select-none opacity-90 mix-blend-lighten sm:-left-[30px]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 82% at 38% 48%, black 42%, transparent 90%)",
          maskImage:
            "radial-gradient(ellipse 80% 82% at 38% 48%, black 42%, transparent 90%)",
        }}
      />

      {/* Exact Figma Tiles Background — Right-Bottom shifted inward to sit right beside Software. gap & Experiences. */}
      <img
        src="/images/services/tiles-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[2%] h-[660px] w-auto max-w-none -scale-x-100 select-none opacity-100 mix-blend-lighten lg:right-[6%]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 92% 92% at 44% 52%, black 52%, transparent 96%)",
          maskImage:
            "radial-gradient(ellipse 92% 92% at 44% 52%, black 52%, transparent 96%)",
        }}
      />

      {/* Richer ambient deep-violet dim glow illuminating the right-side grid boxes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 44% 56% at 84% 68%, rgba(108, 28, 214, 0.30) 0%, rgba(74, 16, 152, 0.14) 48%, transparent 78%)",
        }}
      />
      <GridCrossStar
        size="sm"
        delay="0.9s"
        duration="6.8s"
        variant="white"
        className="left-[5%] top-[18%] hidden lg:block"
      />
      <GridCrossStar
        size="md"
        delay="3.5s"
        duration="7.0s"
        className="right-[8%] bottom-[22%] hidden lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1131px] px-5 sm:px-8 xl:px-0 2xl:max-w-[1280px]">
        {/* Heading matching Figma 6273:557 */}
        <h2 className="max-w-[780px] text-[34px] font-semibold leading-[1.14] tracking-[-0.025em] text-white sm:text-[46px] lg:text-[54px]">
          A Creatibuz Studio Journey —
          <br />
          How Hakim Made It Happen.
        </h2>

        {/* 2-Column Layout matching exact Figma coordinates: 447px portrait + 57px gap + 627px text */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:mt-[52px] lg:grid-cols-[minmax(340px,447px)_minmax(0,627px)] lg:gap-10 xl:grid-cols-[447px_627px] xl:gap-[57px] 2xl:grid-cols-[480px_minmax(0,700px)] 2xl:gap-[72px]">
          {/* Left Portrait Card — Exact 2x high-res Figma export (6283:8768, 447x601) */}
          <div className="relative mx-auto aspect-[447/601] w-full max-w-[447px] overflow-hidden rounded-[20px] shadow-[0_24px_70px_rgba(88,24,180,0.28)] lg:mx-0">
            <img
              src="/images/journey-portrait-2x.png"
              alt="Abdul Hakim - Founder of Creatibuz Studio"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Right Bio Text matching Figma 6283:8780 (top +23px, width 627px, 40px line-height, 440px block) */}
          <div className="lg:pt-[18px] xl:pt-[23px]">
            <p className="text-[17px] font-light leading-[1.7] tracking-[-0.01em] text-white/95 sm:text-[19px] lg:text-[20px] lg:leading-[34px] xl:text-[22px] xl:leading-[40px]">
              I&apos;m Abdul Hakim, Founder Of Creatibuz Studio. I&apos;ve
              Worked Across 40+ Industries And Raised $20M. I&apos;ve Also
              Earned 70k+ On Fiverr And Completed 850+ Projects With 450+
              Reviews. I Span SaaS, B2B, FinTech, Healthcare, Crypto, AI,
              EdTech, E-Commerce, Real Estate, And Enterprise Software.
            </p>

            <p className="mt-8 text-[17px] font-light leading-[1.7] tracking-[-0.01em] text-white/90 sm:text-[19px] lg:mt-[32px] lg:text-[20px] lg:leading-[34px] xl:mt-[40px] xl:text-[22px] xl:leading-[40px]">
              Helping B2B &amp; SaaS Founders Turn Product Complexity Into
              Conversion. From UX Strategy, Complex UX Architecture, User Flows,
              And Conversion-Focused Experiences.
            </p>

            {/* Exact Figma Book a Free Call button (6283:8769 — 38px below text, 48px above portrait bottom) */}
            <div className="mt-8 lg:mt-[32px] xl:mt-[38px]">
              <Link
                href="#contact"
                className="figma-btn-primary relative inline-flex h-[52px] w-[201px] items-center justify-between overflow-hidden pl-[17px] pr-[8px] font-inter text-[16px] font-medium tracking-[-0.4px] text-white"
              >
                <img
                  src="/images/btn-gradient.svg"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[51px] left-1/2 h-[64px] w-[175px] max-w-none -translate-x-1/2"
                />
                <span className="relative z-10 whitespace-nowrap leading-[24px]">
                  Book a Free Call
                </span>
                <span className="relative z-10 inline-flex h-[35.3px] w-[35.3px] shrink-0 items-center justify-center rounded-[10px] bg-black/30">
                  <img
                    src="/images/arrow-white.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-[22px] w-[22px] -rotate-45"
                  />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
