import React from "react";
import { BookingTrigger } from "./BookingModal";

export function CtaBanner() {
  return (
    <section
      aria-label="Get in touch call to action"
      className="relative bg-[#0b0018] pt-16 pb-0 sm:pt-24 lg:pt-28"
    >
      {/* Full-bleed square-corner banner matching Figma 6281:7868 */}
      <div
        className="relative min-h-[420px] w-full overflow-hidden lg:h-[478px]"
        style={{
          backgroundImage:
            "linear-gradient(157deg, #852aff 10%, #5b12c4 28%, #1e0440 50%, #05000a 68%, #000000 84%)",
        }}
      >
        {/* Pure transparent Figma 6281:7869 curved ribbons & lines (zero baked orange/grey bg!) */}
        <img
          src="/images/cta/cta-lines.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-right opacity-90 mix-blend-overlay"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 12%, black 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 12%, black 100%)",
          }}
        />

        {/* Soft bottom-right pitch-black depth matching Figma screenshot */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 46% 90% at 96% 88%, #000000 0%, rgba(0, 0, 0, 0.78) 46%, transparent 82%)",
          }}
        />

        {/* Content aligned directly with ABDUL HAKIM navbar logo (max-w-[1217px], scales on 2xl) */}
        <div className="relative z-10 mx-auto grid h-full max-w-[1217px] grid-cols-1 items-end gap-8 px-5 pt-14 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-4 xl:px-0 2xl:max-w-[1380px] lg:pt-0">
          {/* Left Copy */}
          <div className="pb-6 lg:col-span-7 lg:pb-0">
            <h2 className="max-w-[628px] text-[32px] font-semibold leading-[1.12] tracking-[-0.04em] text-white sm:text-[42px] lg:text-[48px] lg:leading-[54px]">
              Have an idea? Let&apos;s get in touch that actually converts?
            </h2>

            <p className="mt-5 max-w-[540px] font-inter text-[15px] font-normal leading-[1.6] text-white/90 sm:text-[16px] sm:leading-[24px]">
              Stop waiting weeks for design feedback. Get your first draft in 48
              hours and launch your product before your competitors even finish
              planning.
            </p>

            {/* Book a Strategy Call Button opening Cal.com BookingModal */}
            <div className="mt-9">
              <BookingTrigger className="figma-btn-primary relative inline-flex h-[52px] min-w-[201px] cursor-pointer items-center justify-between gap-4 overflow-hidden pl-[18px] pr-[8px] font-inter text-[16px] font-medium tracking-[-0.4px] text-white">
                <img
                  src="/images/btn-gradient.svg"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[51px] left-1/2 h-[64px] w-[175px] max-w-none -translate-x-1/2"
                />
                <span className="relative z-10 whitespace-nowrap leading-[24px]">
                  Book a Strategy Call
                </span>
                <span className="relative z-10 inline-flex h-[35.3px] w-[35.3px] shrink-0 items-center justify-center rounded-[10px] bg-black/30">
                  <img
                    src="/images/arrow-white.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-[22px] w-[22px] -rotate-45"
                  />
                </span>
              </BookingTrigger>
            </div>
          </div>

          {/* Right Portrait — locked aspect-[434/459] prevents squishing/flattening on narrow phones! */}
          <div className="flex justify-center self-end lg:col-span-5 lg:justify-end">
            <div className="relative aspect-[434/459] w-full max-w-[320px] shrink-0 overflow-hidden sm:max-w-[398px] lg:max-w-[434px]">
              <img
                src="/images/cta/cta-portrait-raw.png"
                alt="Abdul Hakim - Product Designer"
                className="pointer-events-none absolute left-[-116.88%] top-[-10.06%] h-[307.71%] w-[325.71%] max-w-none select-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
