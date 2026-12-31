"use client";

import React, { useEffect, useState } from "react";

export function PageLoader() {
  const [phase, setPhase] = useState<"loading" | "fading" | "done">("loading");

  useEffect(() => {
    const html = document.documentElement;
    if (phase === "done") {
      html.classList.remove("is-loading");
      return;
    }

    html.classList.add("is-loading");

    // Block wheel/touch scroll during loader without removing scrollbar gutter (zero layout shift!)
    const preventScroll = (e: Event) => {
      e.preventDefault();
    };
    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });

    return () => {
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
    };
  }, [phase]);

  useEffect(() => {
    // Always start fresh reloads at Header/Hero (unless opening a specific #section hash)
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    const fadeTimer = window.setTimeout(() => {
      setPhase("fading");
    }, 900);

    const doneTimer = window.setTimeout(() => {
      document.documentElement.classList.remove("is-loading");
      setPhase("done");
    }, 1350);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
      document.documentElement.classList.remove("is-loading");
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden={phase === "fading"}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090014] transition-opacity duration-500 ease-out ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Subtle purple ambient glow behind logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[240px] w-[240px] rounded-full bg-[#7c22f0]/30 blur-[80px]"
      />

      {/* Logo + Text animate together in one container so both appear simultaneously */}
      <div className="relative flex flex-col items-center gap-4 animate-[loaderLogoIn_450ms_cubic-bezier(0.22,1,0.36,1)_both]">
        <div className="relative h-[68px] w-[68px] overflow-hidden rounded-[16px] border border-purple-300/30 bg-[#2a0a5e] shadow-[0_0_40px_rgba(139,44,245,0.45)] sm:h-[76px] sm:w-[76px]">
          <img
            src="/images/avatar-4x.png"
            alt="Abdul Hakim"
            fetchPriority="high"
            decoding="sync"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="text-center leading-tight">
          <p className="text-[15px] font-bold uppercase tracking-[0.12em] text-white sm:text-[16px]">
            ABDUL HAKIM
          </p>
          <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-purple-200/70">
            Product Designer
          </p>
        </div>

        {/* Sleek animated purple loading bar */}
        <div className="mt-2 h-[3px] w-[156px] overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-[#6505e0] via-[#b86bff] to-[#d940ff] animate-[loaderBar_880ms_cubic-bezier(0.22,1,0.36,1)_forwards]" />
        </div>
      </div>
    </div>
  );
}
