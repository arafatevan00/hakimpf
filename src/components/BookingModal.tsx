"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const CAL_LINK = "creatibuz-studio/30min";
const CAL_NAMESPACE = "creatibuz30";
const CAL_EMBED_SCRIPT = "https://app.cal.com/embed/embed.js";

type CalFn = {
  (...args: unknown[]): void;
  q?: unknown[];
  loaded?: boolean;
  ns?: Record<string, CalFn>;
};

declare global {
  interface Window {
    Cal?: CalFn;
  }
}

function loadCalEmbedScript(): Promise<CalFn> {
  return new Promise((resolve, reject) => {
    if (window.Cal && window.Cal.loaded) {
      resolve(window.Cal);
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${CAL_EMBED_SCRIPT}"]`
    );

    if (!window.Cal) {
      const cal: CalFn = (...args: unknown[]) => {
        if (!cal.q) cal.q = [];
        cal.q.push(args);
      };
      cal.ns = {};
      cal.q = [];
      window.Cal = cal;
    }

    if (existing) {
      existing.addEventListener("load", () => resolve(window.Cal!), {
        once: true,
      });
      existing.addEventListener("error", () => reject(new Error("Cal failed")), {
        once: true,
      });
      // Fallback if already loaded before listener attached
      if (window.Cal.loaded) resolve(window.Cal);
      return;
    }

    const script = document.createElement("script");
    script.src = CAL_EMBED_SCRIPT;
    script.async = true;
    script.onload = () => {
      if (window.Cal) {
        window.Cal.loaded = true;
        resolve(window.Cal);
      } else {
        reject(new Error("Cal unavailable"));
      }
    };
    script.onerror = () => reject(new Error("Failed to load Cal embed script"));
    document.head.appendChild(script);
  });
}

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
}

export function BookingModal({
  open,
  onClose,
  title = "Book A Free 30-Min Consultation",
  description = "Select an available date and time. We'll discuss your goals and share high-impact design insights.",
}: BookingModalProps) {
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) {
      setReady(false);
      setFailed(false);
      return;
    }

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !mounted) return;
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let observer: MutationObserver | null = null;
    container.innerHTML = "";

    const markReadyWhenIframeAppears = () => {
      observer = new MutationObserver(() => {
        if (container.querySelector("iframe")) {
          window.setTimeout(() => {
            if (!cancelled) setReady(true);
          }, 350);
          observer?.disconnect();
        }
      });
      observer.observe(container, { childList: true, subtree: true });
    };

    markReadyWhenIframeAppears();

    loadCalEmbedScript()
      .then((Cal) => {
        if (cancelled) return;
        const isMobile = window.innerWidth < 640;
        const calLayout = isMobile ? "column_view" : "month_view";

        Cal("init", CAL_NAMESPACE, { origin: "https://app.cal.com" });
        const nsCal = Cal.ns?.[CAL_NAMESPACE];
        const target = nsCal ?? Cal;

        target("inline", {
          elementOrSelector: container,
          calLink: CAL_LINK,
          config: {
            layout: calLayout,
            theme: "dark",
          },
        });

        target("ui", {
          theme: "dark",
          styles: {
            branding: { brandColor: "#8B2CF5" },
          },
          hideEventTypeDetails: isMobile,
          layout: calLayout,
        });

        // Safety fallback so spinner never gets stuck
        window.setTimeout(() => {
          if (!cancelled && container.querySelector("iframe")) {
            setReady(true);
          }
        }, 1800);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      observer?.disconnect();
      container.innerHTML = "";
    };
  }, [open, mounted]);

  if (!mounted || !open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-[120] flex items-end justify-center p-0 sm:items-center sm:p-5 lg:p-8"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm animate-[fadeIn_200ms_ease-out]"
      />

      {/* Modal Window */}
      <div className="relative z-10 flex h-[92svh] w-full max-w-[1040px] flex-col overflow-hidden rounded-t-[20px] border border-purple-300/20 bg-[#0E0F12] shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:h-[86svh] sm:max-h-[760px] sm:rounded-[20px]">
        {/* Header Bar */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-[#120b1f]/95 px-5 py-4 backdrop-blur-sm sm:px-6">
          <div className="min-w-0 pr-2">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#9c4fff] shadow-[0_0_10px_rgba(156,79,255,0.8)]" />
              <h3
                id="booking-modal-title"
                className="truncate text-[15px] font-semibold tracking-tight text-white sm:text-[17px]"
              >
                {title}
              </h3>
            </div>
            <p className="mt-0.5 line-clamp-1 text-[12.5px] font-normal text-white/60 sm:text-[13px]">
              {description}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close scheduling modal"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {/* Official Cal.com Inline Embed Container — full 100% width on mobile & desktop */}
        <div className="relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto bg-[#0E0F12]">
          {!ready && !failed && (
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#0E0F12]">
              <div className="h-9 w-9 animate-spin rounded-full border-2 border-purple-400/25 border-t-[#9c4fff]" />
              <p className="text-[13px] font-medium text-white/65">
                Loading calendar...
              </p>
            </div>
          )}

          {failed ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
              <p className="max-w-md text-[15px] text-white/80">
                Couldn&apos;t load the embedded calendar right now. You can book
                directly on Creatibuz Studio&apos;s scheduling page.
              </p>
              <a
                href={`https://cal.com/${CAL_LINK}`}
                target="_blank"
                rel="noopener noreferrer"
                className="figma-btn-primary inline-flex h-[48px] items-center justify-center px-6 font-inter text-[15px] font-medium text-white"
              >
                Open Booking Calendar
              </a>
            </div>
          ) : (
            <div
              ref={containerRef}
              className={`min-h-full w-full min-w-0 transition-opacity duration-300 [&_iframe]:!w-full [&_iframe]:!min-w-full [&_iframe]:!max-w-full [&_iframe]:!border-0 ${
                ready ? "opacity-100" : "opacity-0"
              }`}
            />
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

interface BookingTriggerProps {
  children: React.ReactNode;
  className?: string;
}

export function BookingTrigger({ children, className }: BookingTriggerProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={className}
      >
        {children}
      </button>
      <BookingModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
