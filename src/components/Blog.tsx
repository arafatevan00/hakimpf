import React from "react";

interface BlogPost {
  id: string;
  category: string;
  readingTime: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  href: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
}

const POSTS: BlogPost[] = [
  {
    id: "ai-saas-landing-page-design",
    category: "AI Landing Page",
    readingTime: "7 min read",
    date: "Oct 4, 2026",
    title: "AI SaaS Landing Page Design: How to Convert Visitors Into Users",
    excerpt:
      "Learn AI SaaS landing page design best practices. Create high-converting pages with clear messaging, product demos, social proof, and strong CTAs.",
    image: "/images/blog/blog-saas-landing.webp",
    href: "https://creatibuzstudio.com/blogs/ai-saas-landing-page-design",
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
    date: "Oct 2, 2026",
    title: "10 AI UX Mistakes That Reduce Product Adoption",
    excerpt:
      "Avoid common AI UX mistakes. Learn how vague outputs, poor onboarding, weak trust signals, and missing recovery paths reduce AI product adoption.",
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

      {/* Soft deep-violet ambient glows matching site palette (zero top-edge clipping) */}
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

      <div className="relative z-10 mx-auto max-w-[1185px] px-5 sm:px-8 xl:px-0 2xl:max-w-[1360px]">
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

        {/* Abdul Hakim's 2 Live Creatibuz Studio Blog Cards — Image LEFT, Content & Author RIGHT */}
        <div className="mx-auto mt-12 flex max-w-[980px] flex-col gap-6 sm:mt-14 lg:gap-7">
          {POSTS.map((post) => (
            <a
              key={post.id}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative grid grid-cols-1 items-stretch overflow-hidden rounded-[22px] border border-[#9c4fff2e] bg-[#0A0221] shadow-[0_24px_64px_rgba(4,1,10,0.65)] transition-all duration-300 hover:border-[#9c4fff]/60 hover:shadow-[0_28px_72px_rgba(124,34,240,0.22)] md:grid-cols-[44%_minmax(0,1fr)]"
            >
              {/* Subtle ambient glow behind card bleeding from left image side */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 58% 85% at 18% 50%, rgba(124, 34, 240, 0.24) 0%, rgba(62, 14, 134, 0.10) 52%, transparent 82%)",
                }}
              />

              {/* Left Thumbnail Image */}
              <div className="relative z-10 p-3.5 pb-0 md:p-4 md:pr-0">
                <div className="relative h-full min-h-[210px] w-full overflow-hidden rounded-[14px] bg-[#1a0638]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </div>

              {/* Right Content + Author + Read Article */}
              <div className="relative z-10 flex flex-col justify-between gap-6 p-6 sm:p-7 lg:p-8">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium text-[#c59bfd]">
                    <span>{post.category}</span>
                    <span className="text-white/30">•</span>
                    <span className="text-white/60">{post.readingTime}</span>
                  </div>

                  <h3 className="mt-3 text-[21px] font-semibold leading-[1.28] tracking-[-0.02em] text-white transition-colors group-hover:text-[#eadcff] sm:text-[24px] lg:text-[26px]">
                    {post.title}
                  </h3>

                  <p className="mt-3 line-clamp-2 text-[14.5px] leading-[1.6] text-white/65 sm:text-[15px]">
                    {post.excerpt}
                  </p>
                </div>

                {/* Bottom Row: Author Info + Read Article Arrow */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex items-center gap-3">
                    <div className="h-[40px] w-[40px] shrink-0 overflow-hidden rounded-full border border-purple-300/30 bg-[#1c083a]">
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

                  <span className="relative inline-flex h-[44px] items-center gap-2.5 overflow-hidden rounded-[12px] border border-white/35 bg-gradient-to-b from-[#9440ff] to-[#6505e0] pl-4 pr-2 font-inter text-[14px] font-medium text-white shadow-[0_1px_0_1px_#6f0eea] transition-all duration-200 group-hover:brightness-110">
                    <span>Read Article</span>
                    <span className="inline-flex h-[28px] w-[28px] items-center justify-center rounded-[8px] bg-black/30">
                      <img
                        src="/images/arrow-white.svg"
                        alt=""
                        aria-hidden="true"
                        className="h-[16px] w-[16px] -rotate-45"
                      />
                    </span>
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
