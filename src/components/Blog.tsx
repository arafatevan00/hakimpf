import React from "react";
import Link from "next/link";

const POSTS = [
  {
    id: "blog-1",
    date: "July 31, 2025",
    title: "The Future of Branding Why Design Quality Matters More Than Ever.",
    image: "/images/blog/blog-thumb.png",
  },
  {
    id: "blog-2",
    date: "July 31, 2025",
    title: "The Future of Branding Why Design Quality Matters More Than Ever.",
    image: "/images/blog/blog-thumb.png",
  },
  {
    id: "blog-3",
    date: "July 31, 2025",
    title: "The Future of Branding Why Design Quality Matters More Than Ever.",
    image: "/images/blog/blog-thumb.png",
  },
];

export function Blog() {
  return (
    <section
      id="blog"
      className="relative overflow-hidden bg-[#0b0018] py-20 sm:py-24 lg:py-28"
    >
      {/* Exact Figma Tiles Background — Upper-left illuminated purple grid (feathered cleanly below top edge) */}
      <img
        src="/images/services/tiles-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-[120px] top-[28px] h-[660px] w-auto max-w-none select-none opacity-90 mix-blend-lighten sm:-left-[60px] lg:-left-[10px] lg:h-[760px]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 76% 72% at 34% 52%, black 34%, transparent 86%)",
          maskImage:
            "radial-gradient(ellipse 76% 72% at 34% 52%, black 34%, transparent 86%)",
        }}
      />

      {/* Exact Figma Tiles Background — Bottom-right mirrored grid with glowing '+' stars */}
      <img
        src="/images/services/tiles-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-[100px] bottom-[-40px] h-[660px] w-auto max-w-none -scale-x-100 select-none opacity-95 mix-blend-lighten sm:-right-[40px] lg:right-[0%] lg:h-[760px]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 84% 84% at 44% 56%, black 46%, transparent 92%)",
          maskImage:
            "radial-gradient(ellipse 84% 84% at 44% 56%, black 46%, transparent 92%)",
        }}
      />

      {/* Soft deep-violet ambient glows matching Figma screenshot (zero top-edge clipping) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 38% 34% at 8% 36%, rgba(124, 34, 240, 0.30) 0%, rgba(74, 16, 156, 0.14) 46%, transparent 76%), radial-gradient(ellipse 38% 40% at 92% 76%, rgba(114, 24, 224, 0.24) 0%, rgba(68, 12, 145, 0.10) 48%, transparent 78%)",
        }}
      />

      {/* Seamless top feather dissolving completely into #0b0018 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[140px] bg-gradient-to-b from-[#0b0018] via-[#0b0018]/65 to-transparent"
      />

      {/* Subtle glowing '+' cross-star right beneath card 3 (matching Figma) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[10%] right-[21%] hidden lg:block"
      >
        <div className="animate-star-pulse relative h-[54px] w-[54px]">
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-purple-200/80 to-transparent" />
          <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-purple-200/80 to-transparent" />
          <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-200/80 blur-[3px]" />
        </div>
      </div>

      {/* Subtle glowing '+' cross-star between card 2 & 3 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[24%] left-[61%] hidden lg:block"
      >
        <div className="animate-star-pulse relative h-[40px] w-[40px] [animation-delay:1.8s]">
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-purple-200/65 to-transparent" />
          <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-purple-200/65 to-transparent" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1185px] px-5 sm:px-8 xl:px-0 2xl:max-w-[1360px]">
        {/* Heading Block matching Figma 6273:6590 */}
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
              Our Latest Blog
            </span>
          </div>

          <h2 className="mt-4 max-w-[820px] bg-gradient-to-b from-white via-[#ebdcfe] to-[#d7b9fc] bg-clip-text text-[32px] font-semibold leading-[1.12] tracking-[-0.025em] text-transparent sm:text-[46px] lg:text-[56px]">
            Where Creativity Meets
            <br />
            Intelligent Design
          </h2>

          <p className="mt-4 max-w-[600px] text-[15px] font-normal leading-[1.6] text-[#dec4ff]/85 sm:text-[16.5px]">
            Insights, UI/UX strategies, and product design lessons for SaaS
            founders and growing teams.
          </p>
        </div>

        {/* 3-Column Blog Cards matching Figma 6273:6069 / 6090 / 6111 (375x485) */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3 lg:mt-[72px] lg:gap-[30px]">
          {POSTS.map((post) => (
            <article
              key={post.id}
              className="group relative flex flex-col overflow-hidden rounded-[20px] border-[5px] border-white/10 bg-[#240551] p-[14px] transition-colors duration-200 hover:border-purple-300/25"
            >
              {/* Subtle Figma inverted dot-pattern.png layer (extends cleanly down past button) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mix-blend-screen"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(180deg, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.44) 68%, rgba(0,0,0,0.28) 100%)",
                  maskImage:
                    "linear-gradient(180deg, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.44) 68%, rgba(0,0,0,0.28) 100%)",
                }}
              >
                <img
                  src="/images/dot-pattern.png"
                  alt=""
                  className="h-full w-full rotate-180 object-cover opacity-42"
                  style={{ filter: "invert(1) brightness(1.1)" }}
                />
              </div>

              {/* Exact Figma soft dark-violet vertical fade (~55% effective darkness at card bottom) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#240551]/10 via-[#15032e]/58 to-[#100224]/78"
              />

              {/* Thumbnail (337x220 ratio) */}
              <div className="relative z-10 overflow-hidden rounded-[10px]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="aspect-[337/220] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              {/* Body Copy */}
              <div className="relative z-10 flex flex-1 flex-col px-[9px] pb-[10px] pt-[24px]">
                <p className="text-[15px] font-normal leading-[20px] text-[#d7d4d4]">
                  {post.date}
                </p>

                <h3 className="mt-2.5 text-[19px] font-semibold leading-[30px] tracking-[-0.02em] text-[#e9e9e9] lg:text-[20px] lg:leading-[32px]">
                  {post.title}
                </h3>

                {/* Exact Figma Button (6273:6079 — pure royal violet #9440ff -> #6505e0, no pink cast) */}
                <div className="mt-auto pt-7">
                  <Link
                    href="#contact"
                    className="relative inline-flex h-[52px] w-[226px] items-center justify-between overflow-hidden rounded-[15px] border-[1.5px] border-white/40 bg-gradient-to-b from-[#9440ff] to-[#6505e0] pl-[16px] pr-[8px] font-inter text-[16px] font-medium tracking-[-0.4px] text-white shadow-[0px_1px_0px_1px_#6f0eea] transition-all duration-200 hover:-translate-y-px hover:brightness-110 active:translate-y-0"
                  >
                    <img
                      src="/images/btn-gradient.svg"
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-[51px] left-1/2 h-[64px] w-[175px] max-w-none -translate-x-1/2"
                    />
                    <span className="relative z-10 whitespace-nowrap leading-[24px]">
                      Read The Full Article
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
