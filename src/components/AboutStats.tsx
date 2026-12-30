import React from "react";

const stats = [
  { value: "700+", label: "Project Completed" },
  { value: "500+", label: "Satisfied Customer" },
  { value: "40+", label: "Trusted Industry" },
  { value: "06+", label: "Years of Experience" },
];

export function AboutStats() {
  return (
    <section className="relative overflow-hidden bg-[#090014] pt-20 pb-28 sm:pt-24 sm:pb-32 lg:pt-28 lg:pb-40">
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
            {/* Heading (6273:392) */}
            <h2 className="text-[34px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[46px] lg:text-[56px] lg:leading-[66px]">
              I&apos;m a Product Designer crafting{" "}
              <span className="block sm:inline">
                Meaningful{" "}
                <em className="font-[family-name:var(--font-dm-serif)] font-normal italic text-white">
                  Digital Experiences.
                </em>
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

            {/* 4 Stat Columns (6273:380 - 6273:389) */}
            <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4 lg:mt-14 lg:gap-10">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-[10px]">
                  <span className="text-[38px] font-light leading-none text-white sm:text-[44px] lg:text-[48px]">
                    {stat.value}
                  </span>
                  <span className="text-[15px] font-normal text-white/95 sm:text-[17px]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
