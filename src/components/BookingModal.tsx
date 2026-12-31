"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const CAL_EMBED_URL =
  "https://app.cal.com/creatibuz-studio/30min/embed?embed=true&theme=dark&layout=month_view&brandColor=%238B2CF5";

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
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) {
      setLoaded(false);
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

        {/* Seamless Embedded Calendar Body */}
        <div className="relative min-h-0 flex-1 bg-[#0E0F12]">
          {!loaded && (
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#0E0F12]">
              <div className="h-9 w-9 animate-spin rounded-full border-2 border-purple-400/25 border-t-[#9c4fff]" />
              <p className="text-[13px] font-medium text-white/65">
                Loading calendar...
              </p>
            </div>
          )}

          <iframe
            src={CAL_EMBED_URL}
            title="Schedule a consultation with Creatibuz Studio"
            onLoad={() => setLoaded(true)}
            allow="payment"
            className={`h-full w-full border-0 bg-[#0E0F12] transition-opacity duration-300 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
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
