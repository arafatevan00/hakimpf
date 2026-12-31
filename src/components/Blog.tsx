import React from "react";
import { GridCrossStar } from "./GridCrossStar";
import { TilesBg } from "./TilesBg";

interface BlogPost {
  id: string;
  category: string;
  readingTime: string;
  title: string;
  image: string;
  href: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
}

const FEATURED_POST: BlogPost = {
  id: "ai-saas-landing-page-design",
  category: "AI Landing Page",
  readingTime: "7 min read",
  title: "AI SaaS Landing Page Design: How to Convert Visitors Into Users",
  image: "/images/blog/blog-saas-landing.webp",
  href: "https://creatibuzstudio.com/blogs/ai-saas-landing-page-design",
  author: {
    name: "Md Abdul Hakim",
    role: "Founder & CEO",
    avatar: "/images/blog/author-hakim.webp",
  },
};

const SIDE_POSTS: BlogPost[] = [
  {
    id: "ai-product-ui-ux-design-guide",
    category: "AI Product Design",
    readingTime: "8 min read",
    title:
      "AI Product UI/UX Design: The Complete Guide to Building AI Products Users Trust",
    image: "/images/blog/blog-ai-product-ux.webp",
    href: "https://creatibuzstudio.com/blogs/ai-product-ui-ux-design-guide",
    author: {
      name: "Md Abdul Hakim",
      role: "Founder & CEO",
      avatar: "/images/blog/author-hakim.webp",
    },
  },
  {
    id: "ai-ux-mistakes-reduce-product-adoption",
    category: "AI UX Mistakes",
    readingTime: "6 min read",
    title: "10 AI UX Mistakes That Reduce Product Adoption",
    image: "/images/blog/blog-ux-mistakes.webp",
    href: "https://creatibuzstudio.com/blogs/ai-ux-mistakes-reduce-product-adoption",
    author: {
      name: "Md Abdul Hakim",
      role: "Founder & CEO",
      avatar: "/images/blog/author-hakim.webp",
    },
  },
];

export function Blog() {
  return (
    <section
      id="blog"
      className="relative overflow-hidden bg-[#0b0018] py-20 sm:py-24 lg:py-28"
    >
      {/* Exact Figma Tiles Background — Upper-left illuminated purple grid */}
      <TilesBg
        delayA="0.6s"
        delayB="3.1s"
        className="absolute -left-[120px] top-[28px] h-[660px] opacity-90 mix-blend-lighten sm:-left-[60px] lg:-left-[10px] lg:h-[760px]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 76% 72% at 34% 52%, black 34%, transparent 86%)",
          maskImage:
            "radial-gradient(ellipse 76% 72% at 34% 52%, black 34%, transparent 86%)",
        }}
      />

      {/* Exact Figma Tiles Background — Bottom-right mirrored grid with glowing '+' stars */}
      <TilesBg
        delayA="2.0s"
        delayB="4.4s"
        className="absolute -right-[100px] bottom-[-40px] h-[660px] -scale-x-100 opacity-95 mix-blend-lighten sm:-right-[40px] lg:right-[0%] lg:h-[760px]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 84% 84% at 44% 56%, black 46%, transparent 92%)",
          maskImage:
            "radial-gradient(ellipse 84% 84% at 44% 56%, black 46%, transparent 92%)",
        }}
      />

      {/* Soft deep-violet ambient glows matching site palette */}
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

      {/* Staggered sequential glowing '+' stars */}
      <GridCrossStar
        size="md"
        delay="0.8s"
        duration="6.8s"
        className="left-[5%] top-[24%] hidden lg:block"
      />
      <GridCrossStar
        size="sm"
        delay="3.2s"
        duration="7.2s"
        variant="white"
        className="right-[6%] bottom-[16%] hidden lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8 xl:px-0 2xl:max-w-[1360px]">
        {/* Heading Block matching creatibuzstudio.com */}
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
              className="relative z-10 h-[18px] w-[18px] shrink-0"
            />
            <span className="relative z-10 bg-gradient-to-b from-white to-[#c59bfd] bg-clip-text font-inter text-[14px] font-normal leading-[20px] tracking-[-0.2px] text-transparent">
              Journal &amp; Insights
            </span>
          </div>

          <h2 className="mt-4 max-w-[820px] bg-gradient-to-b from-white via-[#ebdcfe] to-[#d7b9fc] bg-clip-text text-[32px] font-semibold leading-[1.12] tracking-[-0.025em] text-transparent sm:text-[46px] lg:text-[56px]">
            Where Creativity Meets
            <br />
            Intelligent{" "}
            <em className="font-[family-name:var(--font-dm-serif)] font-normal italic">
              Design
            </em>
          </h2>

          <p className="mt-4 max-w-[540px] text-[15px] font-normal leading-[1.6] text-[#dec4ff]/85 sm:text-[16.5px]">
            Explore insights, trends, and practical guides on UI/UX, product
            strategy, and development.
          </p>
        </div>

        {/* Exact Bento Grid matching creatibuzstudio.com: Left Tall Featured + Right 2 Stacked (Image LEFT, Text RIGHT) */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 lg:grid-cols-12 lg:gap-6">
          {/* Left Tall Featured Card — exact creatibuzstudio.com seamless full-bleed fade + luminous button glow */}
          <a
            href={FEATURED_POST.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-white/12 bg-gradient-to-b from-[#0b031f] via-[#0a021d] to-[#1a0b42] shadow-[0_24px_64px_rgba(4,1,10,0.65)] transition-all duration-300 hover:border-[#9c4fff]/55 hover:shadow-[0_28px_72px_rgba(124,34,240,0.28)] lg:col-span-5"
          >
            {/* Subtle dotted top wash across upper dark canvas */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[68%] mix-blend-screen"
              style={{
                WebkitMaskImage:
                  "linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.38) 62%, transparent 100%)",
                maskImage:
                  "linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.38) 62%, transparent 100%)",
              }}
            >
              <img
                src="/images/dot-pattern.png"
                alt=""
                className="h-full w-full rotate-180 object-cover opacity-40"
                style={{ filter: "invert(1)" }}
              />
            </div>

            {/* Top Copy + Glowing Read Article CTA */}
            <div className="relative z-10 p-7 pb-10 sm:p-8 sm:pb-12">
              <p className="text-[13.5px] font-medium text-[#cbb2f5]">
                {FEATURED_POST.category}
              </p>

              <h3 className="mt-4 text-[26px] font-semibold leading-[1.18] tracking-[-0.025em] text-white transition-colors group-hover:text-[#eadcff] sm:text-[31px]">
                {FEATURED_POST.title}
              </h3>

              <div className="relative mt-7 inline-flex">
                {/* Soft atmospheric purple bloom directly under & around the Read Article button */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-6 -inset-y-5 rounded-full opacity-90 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(146, 56, 255, 0.65) 0%, rgba(108, 22, 232, 0.28) 52%, transparent 80%)",
                  }}
                />
                <span className="relative z-10 inline-flex h-[48px] items-center gap-3 overflow-hidden rounded-[14px] border border-white/40 bg-gradient-to-b from-[#9c4dff] via-[#7c22f0] to-[#5e0ad4] pl-5 pr-2.5 font-inter text-[15px] font-medium text-white shadow-[0_0_26px_rgba(148,64,255,0.52),0_8px_24px_rgba(98,12,224,0.42),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-200 group-hover:brightness-110">
                  <span>Read Article</span>
                  <span className="inline-flex h-[32px] w-[32px] items-center justify-center rounded-[9px] bg-black/28">
                    <img
                      src="/images/arrow-white.svg"
                      alt=""
                      aria-hidden="true"
                      className="h-[18px] w-[18px] -rotate-45"
                    />
                  </span>
                </span>
              </div>
            </div>

            {/* Bottom Full-Bleed Cover Image seamlessly dissolving into the dark upper half */}
            <div className="relative z-[2] -mt-10 w-full flex-1 overflow-hidden sm:-mt-12">
              <div
                className="relative h-full min-h-[250px] w-full sm:min-h-[290px]"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.42) 18%, black 44%, black 100%)",
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.42) 18%, black 44%, black 100%)",
                }}
              >
                <img
                  src={FEATURED_POST.image}
                  alt={FEATURED_POST.title}
                  className="h-full w-full object-cover object-bottom transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Soft smoky violet-black shadow veil matching creatibuzstudio.com top edge blend */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-[#0b031f]/80 via-[#150834]/30 to-transparent"
              />
            </div>
          </a>

          {/* Right Stacked 2 Horizontal Cards — Image on LEFT, Title & Author on RIGHT */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {SIDE_POSTS.map((post) => (
              <a
                key={post.id}
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative grid flex-1 grid-cols-1 items-stretch overflow-hidden rounded-[22px] border border-white/12 bg-gradient-to-b from-[#110429] via-[#0a021a] to-[#070112] shadow-[0_24px_64px_rgba(4,1,10,0.65)] transition-all duration-300 hover:border-[#9c4fff]/55 hover:shadow-[0_28px_72px_rgba(124,34,240,0.24)] sm:grid-cols-[52%_minmax(0,1fr)]"
              >
                {/* Soft purple top & left edge glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 68% 85% at 16% 35%, rgba(124, 34, 240, 0.24) 0%, rgba(62, 14, 134, 0.08) 52%, transparent 82%)",
                  }}
                />

                {/* Left Thumbnail Image — tight creatibuzstudio.com-style padding, full card height, left-aligned so zero title clipping */}
                <div className="relative z-10 flex p-2.5 pb-0 sm:p-3 sm:pr-0">
                  <div className="relative h-full min-h-[190px] w-full overflow-hidden rounded-[14px] bg-[#1a0638]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover object-left transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Right Content & Author Avatar */}
                <div className="relative z-10 flex flex-col justify-between gap-5 p-6 sm:p-6 lg:p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium text-[#c59bfd]">
                      <span>{post.category}</span>
                      <span className="text-white/30">•</span>
                      <span className="inline-flex items-center gap-1.5 text-white/65">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="h-[13.5px] w-[13.5px] shrink-0 text-white/60"
                        >
                          <circle cx="12" cy="12" r="9.5" />
                          <path d="M12 7v5l3 2" />
                        </svg>
                        <span>{post.readingTime}</span>
                      </span>
                    </div>

                    <h3 className="mt-3 text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-white transition-colors group-hover:text-[#eadcff] sm:text-[22px] lg:text-[24px]">
                      {post.title}
                    </h3>
                  </div>

                  {/* Author Row */}
                  <div className="flex items-center gap-3">
                    <div className="h-[38px] w-[38px] shrink-0 overflow-hidden rounded-full border border-purple-300/30 bg-[#1c083a]">
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="leading-tight">
                      <p className="text-[14px] font-semibold text-white">
                        {post.author.name}
                      </p>
                      <p className="mt-0.5 text-[12px] text-white/55">
                        {post.author.role}
                      </p>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
