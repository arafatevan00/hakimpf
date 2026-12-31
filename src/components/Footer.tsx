import React from "react";
import { BookingTrigger } from "./BookingModal";
import { GridCrossStar } from "./GridCrossStar";
import { TilesBg } from "./TilesBg";

const RIB_STRIPS = [0, 1, 2, 3, 4, 5, 6, 7];

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#0b0018] pt-12 sm:pt-20 lg:pt-[108px]"
    >
      {/* Seamless top feather dissolving directly from Blog section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[120px] bg-gradient-to-b from-[#0b0018] via-[#0b0018]/60 to-transparent"
      />
      <GridCrossStar
        size="sm"
        delay="1.8s"
        duration="7.2s"
        variant="white"
        className="left-[7%] top-[20%] hidden lg:block"
      />
      <GridCrossStar
        size="md"
        delay="4.4s"
        duration="6.8s"
        className="right-[8%] top-[16%] hidden lg:block"
      />

      {/* Exact Figma Tiles Background — Upper-left illuminated purple grid with locked glowing stars */}
      <TilesBg
        showStars
        delayA="0.4s"
        delayB="2.9s"
        className="absolute -left-[120px] top-[0px] h-[520px] sm:-left-[60px] lg:-left-[20px] lg:h-[620px]"
        imgClassName="opacity-85 mix-blend-lighten"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 76% 70% at 32% 46%, black 34%, transparent 88%)",
          maskImage:
            "radial-gradient(ellipse 76% 70% at 32% 46%, black 34%, transparent 88%)",
        }}
      />

      {/* Exact Figma Tiles Background — Upper-right subtle dark grid with locked glowing stars */}
      <TilesBg
        showStars
        delayA="1.8s"
        delayB="4.2s"
        className="absolute -right-[120px] -top-[40px] h-[520px] -scale-x-100 lg:h-[600px]"
        imgClassName="opacity-55 mix-blend-lighten"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 72% 68% at 44% 48%, black 30%, transparent 86%)",
          maskImage:
            "radial-gradient(ellipse 72% 68% at 44% 48%, black 30%, transparent 86%)",
        }}
      />

      {/* Exact Figma Footer ambient glows: royal violet left/center (#6c0ea2 / #8d16d0) + warm orange right (#d54a09 / #fe5a00) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 66% at 6% 88%, #6c0ea2 0%, rgba(61, 1, 97, 0.72) 42%, transparent 76%), radial-gradient(ellipse 58% 50% at 44% 92%, #8d16d0 0%, rgba(108, 14, 162, 0.42) 48%, transparent 78%), radial-gradient(ellipse 50% 62% at 94% 72%, #d54a09 0%, rgba(254, 90, 0, 0.55) 28%, rgba(81, 28, 22, 0.52) 56%, transparent 80%), radial-gradient(ellipse 36% 40% at 14% 24%, rgba(46, 17, 71, 0.65) 0%, transparent 74%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1131px] px-5 sm:px-8 xl:px-0 2xl:max-w-[1320px]">
        {/* Headline Row matching Figma 6286:10284 + inline badge 6286:10276 */}
        <div className="flex flex-col items-start">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-x-12 lg:gap-x-[76px]">
            <h2
              className="text-[32px] font-normal leading-[1.06] tracking-[-0.04em] text-white sm:text-[68px] lg:text-[90px] lg:leading-[100px]"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Lets Build
            </h2>

            {/* Inline Abdul Hakim Brand Badge */}
            <div className="flex items-center gap-2.5 sm:gap-3.5">
              <div className="h-[36px] w-[36px] overflow-hidden rounded-[10px] border border-white/20 shadow-[0_6px_24px_rgba(124,34,240,0.35)] sm:h-[54px] sm:w-[54px] sm:rounded-[12px] lg:h-[58px] lg:w-[58px]">
                <img
                  src="/images/avatar-4x.png"
                  alt="Abdul Hakim"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="leading-tight">
                <div className="text-[12px] font-bold tracking-[0.04em] text-white sm:text-[15.5px]">
                  ABDUL HAKIM
                </div>
                <div className="text-[9px] font-medium tracking-[0.08em] text-white/70 sm:text-[11.5px]">
                  PRODUCT DESIGNER
                </div>
              </div>
            </div>
          </div>

          <h2
            className="mt-1.5 text-[30px] font-normal leading-[1.1] tracking-[-0.03em] text-white sm:mt-1 sm:text-[66px] lg:text-[90px] lg:leading-[100px]"
            style={{ fontFamily: "var(--font-serif-display)" }}
          >
            Incredible Work Together
          </h2>
        </div>

        {/* 3-Column Contact & Social Row (6286:10285–10309) */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:mt-[64px] lg:grid-cols-[1.15fr_1fr_1fr] lg:gap-10">
          <div>
            <p className="text-[14px] font-medium text-white/90 sm:text-[18px]">
              Email
            </p>
            <a
              href="mailto:ceo@creatibuzstudio.com"
              className="mt-1 inline-block text-[15px] font-normal text-white/85 transition-colors hover:text-white sm:mt-2 sm:text-[19px]"
            >
              ceo@creatibuzstudio.com
            </a>
          </div>

          <div>
            <p className="text-[14px] font-medium text-white/90 sm:text-[18px]">
              Call Me
            </p>
            <BookingTrigger className="mt-1 inline-block cursor-pointer text-left text-[15px] font-normal text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline sm:mt-2 sm:text-[19px]">
              Book Free Consultation
            </BookingTrigger>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <p className="text-[14px] font-medium text-white/90 sm:text-[18px]">
              Social Media
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-[10px]">
              <a
                href="https://www.facebook.com/profile.php?id=61594366565881"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-[10px] border border-white/20 bg-white/10 transition-colors hover:bg-white/20"
              >
                <img
                  src="/images/footer/facebook.svg"
                  alt=""
                  className="h-[19px] w-[19px]"
                />
              </a>
              <a
                href="https://www.linkedin.com/in/uidesignerhakim"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-[10px] border border-white/20 bg-white/10 transition-colors hover:bg-white/20"
              >
                <img
                  src="/images/footer/linkedin.svg"
                  alt=""
                  className="h-[19px] w-[19px]"
                />
              </a>
              <a
                href="https://www.instagram.com/abdulhakim.292"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-[10px] border border-white/20 bg-white/10 transition-colors hover:bg-white/20"
              >
                <img
                  src="/images/footer/instagram.svg"
                  alt=""
                  className="h-[19px] w-[19px]"
                />
              </a>
              <a
                href="https://www.behance.net/mdabdulhakim20"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Behance"
                className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-[10px] border border-white/20 bg-white/10 transition-colors hover:bg-white/20"
              >
                <span
                  aria-hidden="true"
                  className="block h-[18px] w-[22px] bg-white"
                  style={{
                    WebkitMaskImage: "url(/images/footer/behance.png)",
                    WebkitMaskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    WebkitMaskSize: "contain",
                    maskImage: "url(/images/footer/behance.png)",
                    maskRepeat: "no-repeat",
                    maskPosition: "center",
                    maskSize: "contain",
                  }}
                />
              </a>
              <a
                href="https://x.com/abdulhakim292"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-[10px] border border-white/20 bg-white/10 transition-colors hover:bg-white/20"
              >
                <img
                  src="/images/footer/x.png"
                  alt=""
                  className="h-[22px] w-[22px] object-contain"
                />
              </a>
              <a
                href="https://dribbble.com/creatibuzstudio"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dribbble"
                className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-[12px] transition-transform hover:scale-105"
              >
                <img
                  src="/images/footer/dribbble.svg"
                  alt=""
                  className="h-[36px] w-[36px]"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Giant Wordmark (6273:6999 — Ubuntu Bold 236px) + exact hard-cut Glass Wave (6273:7171) */}
      <div className="relative z-10 mt-9 w-full select-none overflow-hidden pb-[42px] sm:mt-14 sm:pb-[88px] lg:mt-[56px] lg:pb-[106px]">
        <div className="relative flex w-full justify-center px-3 sm:px-6">
          {/* Single crisp wordmark box using exact Figma violet -> lavender -> bright white gradient */}
          <p
            className="bg-clip-text whitespace-nowrap text-center font-bold leading-[1.15] tracking-[-0.055em] text-transparent"
            style={{
              fontFamily: "var(--font-ubuntu)",
              fontSize: "clamp(42px, 14.5vw, 236px)",
              backgroundImage:
                "linear-gradient(96deg, #e7d4ff 0%, #c488f2 16%, #b25de6 32%, #d190f6 52%, #efe4ff 74%, #f2edff 88%, #ffffff 100%)",
            }}
          >
            Abdul Hakim
          </p>

          {/* Exact Figma rich violet depth wash over left/center letters (matching Ellipse 4339–4341) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 30% 72% at 22% 62%, rgba(114, 6, 178, 0.46) 0%, transparent 72%), radial-gradient(ellipse 28% 68% at 50% 66%, rgba(122, 12, 187, 0.34) 0%, transparent 70%), radial-gradient(ellipse 24% 64% at 88% 72%, rgba(213, 74, 9, 0.22) 0%, transparent 70%)",
            }}
          />

          {/* Razor-sharp edge-to-edge glass cut starting strictly at Figma y=678 (56.5% desktop / 58% mobile) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-[42px] top-[58%] overflow-hidden backdrop-blur-[10px] sm:-bottom-[88px] sm:top-[56.5%] lg:-bottom-[106px]"
          >
            <div className="flex h-full w-full flex-col">
              {RIB_STRIPS.map((idx) => (
                <img
                  key={idx}
                  src="/images/footer/glass-strip.png"
                  alt=""
                  className="h-[10px] w-full shrink-0 object-fill sm:h-[20px] lg:h-[28px]"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
