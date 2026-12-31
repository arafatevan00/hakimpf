"use client";

import React, { useEffect, useRef } from "react";

const showcaseItems = [
  {
    src: "/images/showcase/work-1.png",
    alt: "Fintech Analytics Dashboard Tablet Showcase",
  },
  {
    src: "/images/showcase/work-6.webp",
    alt: "Just In Case E-commerce Website Mockup",
  },
  {
    src: "/images/showcase/work-2.png",
    alt: "Ashray Humanitarian Platform Mobile Showcase",
  },
  {
    src: "/images/showcase/work-7.webp",
    alt: "Upgrade Personal Finance Website Mockup",
  },
  {
    src: "/images/showcase/work-4.png",
    alt: "Restaurant & Food Ordering Mobile App Mockup",
  },
  {
    src: "/images/showcase/work-8.webp",
    alt: "Manage Your Money Fintech Mobile App UI",
  },
  {
    src: "/images/showcase/work-5.png",
    alt: "TaskMan SaaS Marketing Website Mockup",
  },
  {
    src: "/images/showcase/work-9.webp",
    alt: "Fitness Activity & Workout Mobile App UI",
  },
  {
    src: "/images/showcase/work-10.webp",
    alt: "Furniture Living Room E-commerce Website Mockup",
  },
  {
    src: "/images/showcase/work-11.webp",
    alt: "Herza Media Marketing Agency Website Mockup",
  },
  {
    src: "/images/showcase/work-12.webp",
    alt: "Fashion & Clothing E-commerce Mobile App UI",
  },
];

// Duplicate once so modulo wrap-around always fills 100% of the viewport with zero gap
const trackItems = [...showcaseItems, ...showcaseItems];
const AUTO_SPEED_PX_PER_SEC = 44;

export function ShowcaseCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const currentRef = useRef(0);
  const targetRef = useRef(0);
  const setWidthRef = useRef(0);
  const stepWidthRef = useRef(286);
  const hoveredRef = useRef(false);
  const inViewRef = useRef(true);
  const resumeAtRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!track || !section) return;

    const measure = () => {
      const firstItem = track.children[0] as HTMLElement | undefined;
      const firstDuplicate = track.children[showcaseItems.length] as
        | HTMLElement
        | undefined;
      const secondItem = track.children[1] as HTMLElement | undefined;
      const base = firstItem ? firstItem.offsetLeft : 0;
      if (firstDuplicate) {
        setWidthRef.current = firstDuplicate.offsetLeft - base;
      }
      if (secondItem) {
        stepWidthRef.current = secondItem.offsetLeft - base;
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      rafId = 0;
      if (!inViewRef.current) return;

      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const setWidth = setWidthRef.current;
      if (setWidth > 0) {
        // Advance smoothly when not hovered, not recently stepped, and motion allowed
        if (
          !reducedMotion &&
          !hoveredRef.current &&
          now >= resumeAtRef.current
        ) {
          targetRef.current += AUTO_SPEED_PX_PER_SEC * dt;
        }

        // Frame-rate independent smooth easing toward target offset
        const diff = targetRef.current - currentRef.current;
        if (Math.abs(diff) > 0.05) {
          const ease = 1 - Math.exp(-8.5 * dt);
          currentRef.current += diff * ease;
        } else {
          currentRef.current = targetRef.current;
        }

        // Keep unbounded counters small to prevent float precision loss on long sessions
        if (currentRef.current > setWidth * 10 || currentRef.current < -setWidth * 10) {
          const shift = Math.floor(currentRef.current / setWidth) * setWidth;
          currentRef.current -= shift;
          targetRef.current -= shift;
        }

        // True bi-directional modulo wrap: NEVER shows a blank gap on left or right
        const wrapped = ((currentRef.current % setWidth) + setWidth) % setWidth;
        track.style.transform = `translate3d(${-wrapped}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && inViewRef.current) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    // Pause rAF completely when off-screen so scrolling lower sections stays 60fps light
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        inViewRef.current = visible;
        if (visible) {
          startLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "120px 0px" }
    );
    io.observe(section);

    startLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  const handleStep = (direction: "prev" | "next") => {
    const delta =
      direction === "next" ? stepWidthRef.current : -stepWidthRef.current;
    targetRef.current += delta;
    // Brief pause so the button step reads cleanly before auto-scroll resumes
    resumeAtRef.current = performance.now() + 900;
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Recent portfolio showcase"
      className="relative bg-[#0b0018] pb-16 pt-0 sm:pb-20"
    >
      {/* Clean seam between pure-black AboutStats bottom and #0b0018 canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/[0.06]"
      />

      {/* Header bar overlapping the seam (@abdulhakim badge + prev/next arrows) */}
      <div className="relative z-10 mx-auto flex max-w-[1217px] items-center justify-between px-5 sm:px-8 xl:px-0 2xl:max-w-[1380px]">
        <div className="-mt-[22px] inline-flex items-center rounded-[12px] border border-white/12 bg-[#232028]/95 px-5 py-2.5 text-[15px] font-medium tracking-[-0.01em] text-white shadow-lg backdrop-blur-md">
          @abdulhakim
        </div>

        <div className="-mt-[18px] flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleStep("prev")}
            aria-label="Scroll showcase left"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#120721]/90 text-white/85 transition-colors hover:border-purple-400/50 hover:bg-purple-500/20 hover:text-white active:scale-95"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => handleStep("next")}
            aria-label="Scroll showcase right"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#120721]/90 text-white/85 transition-colors hover:border-purple-400/50 hover:bg-purple-500/20 hover:text-white active:scale-95"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Container-aligned infinite GPU marquee matching Figma @abdulhakim & arrows */}
      <div className="relative z-10 mx-auto mt-10 max-w-[1217px] px-5 sm:px-8 xl:px-0 2xl:max-w-[1380px]">
        <div
          onMouseEnter={() => {
            hoveredRef.current = true;
          }}
          onMouseLeave={() => {
            hoveredRef.current = false;
          }}
          className="relative overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
          }}
        >
          <div
            ref={trackRef}
            className="relative flex w-max gap-4 will-change-transform sm:gap-5"
          >
            {trackItems.map((item, idx) => (
              <div
                key={`${item.src}-${idx}`}
                className="group relative h-[175px] w-[230px] shrink-0 overflow-hidden rounded-[16px] border border-white/10 bg-[#120624] sm:h-[192px] sm:w-[252px] lg:h-[200px] lg:w-[266px]"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
