"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SparkleIcon } from "./Icons";

export interface SelectedPlan {
  name: string;
  price: string;
  cadence: string;
}

interface OrderModalProps {
  open: boolean;
  plan: SelectedPlan | null;
  onClose: () => void;
}

interface OrderFormState {
  fullName: string;
  position: string;
  whatsapp: string;
  email: string;
  address: string;
  website: string;
  details: string;
}

const INITIAL_FORM: OrderFormState = {
  fullName: "",
  position: "",
  whatsapp: "",
  email: "",
  address: "",
  website: "",
  details: "",
};

const inputBase =
  "w-full rounded-[10px] border border-white/12 bg-[#16072b]/85 px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/35 outline-none transition-colors focus:border-[#9c4fff]/75 focus:bg-[#1b0936]";

const labelBase = "mb-1.5 block text-[12.5px] font-medium text-white/90";

export function OrderModal({ open, plan, onClose }: OrderModalProps) {
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState<OrderFormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const handleChange =
    (field: keyof OrderFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const planSummary = plan
    ? `${plan.name} (${plan.price} ${plan.cadence})`
    : "Custom Package";

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(
      `New Package Order: ${planSummary} — ${form.fullName || "Client"}`
    );
    const body = encodeURIComponent(
      [
        `Selected Package: ${planSummary}`,
        `Full Name: ${form.fullName}`,
        `Position / Company: ${form.position}`,
        `WhatsApp Number: ${form.whatsapp}`,
        `Email Address: ${form.email}`,
        `Address / Country: ${form.address || "N/A"}`,
        `Website / Reference Link: ${form.website || "N/A"}`,
        "",
        "Project Details & Requirements:",
        form.details,
      ].join("\n")
    );
    return `mailto:ceo@creatibuzstudio.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    window.setTimeout(() => {
      setSubmitted(false);
      setForm(INITIAL_FORM);
    }, 200);
  };

  if (!mounted || !open || !plan) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5"
    >
      {/* Dim blurred backdrop */}
      <button
        type="button"
        aria-label="Close modal"
        onClick={handleClose}
        className="absolute inset-0 cursor-default bg-[#04000a]/80 backdrop-blur-md"
      />

      {/* Compact zero-desktop-scrollbar order modal card */}
      <div className="relative z-10 max-h-[96svh] w-full max-w-[660px] overflow-y-auto rounded-[22px] border border-[#9c4fff38] bg-[#0c021c] p-5 shadow-[0_32px_90px_rgba(0,0,0,0.75),inset_0_0_32px_rgba(156,79,255,0.16)] sm:overflow-visible sm:px-7 sm:py-6">
        {/* Top-right purple ambient glow & subtle dots */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[22px]"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 58% at 72% 4%, rgba(124, 34, 240, 0.42) 0%, rgba(72, 16, 152, 0.16) 48%, transparent 78%), radial-gradient(ellipse 46% 36% at 14% 98%, rgba(124, 34, 240, 0.22) 0%, transparent 72%)",
            }}
          />
          <div
            className="absolute inset-0 mix-blend-screen"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 68% 58% at 72% 8%, black 12%, transparent 80%)",
              maskImage:
                "radial-gradient(ellipse 68% 58% at 72% 8%, black 12%, transparent 80%)",
            }}
          >
            <img
              src="/images/dot-pattern.png"
              alt=""
              className="h-full w-full rotate-180 object-cover opacity-35"
              style={{ filter: "invert(1)" }}
            />
          </div>
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close order form"
          className="absolute right-4 top-4 z-20 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[10px] border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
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
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="relative z-10">
            {/* Selected Package Badge */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-[8px] border border-[#9c4fff40] bg-[#1e0b38]/90 px-3 py-1 text-[12px] font-medium text-[#e5d1ff]">
              <SparkleIcon className="h-3.5 w-3.5 text-[#c59bfd]" />
              <span>{plan.name}</span>
              <span className="text-white/35">•</span>
              <span className="font-semibold text-white">
                {plan.price}{" "}
                <span className="font-normal text-[#d6c2f2]/75">
                  {plan.cadence}
                </span>
              </span>
            </div>

            <h2
              id="order-modal-title"
              className="mt-2.5 pr-8 text-[24px] font-semibold leading-[1.18] tracking-[-0.025em] text-white sm:text-[28px]"
            >
              Confirm Your Order
            </h2>
            <p className="mt-1 text-[13.5px] leading-[1.45] text-[#d6c2f2]/80">
              Share your contact details and project scope so I can confirm the
              timeline and kick off your{" "}
              <span className="text-white">{plan.name}</span> package.
            </p>

            {/* 2-Column Compact Form Grid */}
            <div className="mt-4 grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
              <div>
                <label htmlFor="order-name" className={labelBase}>
                  Full Name <span className="text-[#c59bfd]">*</span>
                </label>
                <input
                  id="order-name"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={handleChange("fullName")}
                  placeholder="e.g. Sarah Jenkins"
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor="order-role" className={labelBase}>
                  Position / Company <span className="text-[#c59bfd]">*</span>
                </label>
                <input
                  id="order-role"
                  type="text"
                  required
                  value={form.position}
                  onChange={handleChange("position")}
                  placeholder="e.g. Founder, Acme SaaS"
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor="order-whatsapp" className={labelBase}>
                  WhatsApp Number <span className="text-[#c59bfd]">*</span>
                </label>
                <input
                  id="order-whatsapp"
                  type="tel"
                  required
                  value={form.whatsapp}
                  onChange={handleChange("whatsapp")}
                  placeholder="+880 1XXX-XXXXXX"
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor="order-email" className={labelBase}>
                  Email Address <span className="text-[#c59bfd]">*</span>
                </label>
                <input
                  id="order-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange("email")}
                  placeholder="name@company.com"
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor="order-address" className={labelBase}>
                  Address / Country{" "}
                  <span className="font-normal text-white/45">(optional)</span>
                </label>
                <input
                  id="order-address"
                  type="text"
                  value={form.address}
                  onChange={handleChange("address")}
                  placeholder="City, Country"
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor="order-website" className={labelBase}>
                  Website / Reference Link{" "}
                  <span className="font-normal text-white/45">(optional)</span>
                </label>
                <input
                  id="order-website"
                  type="text"
                  value={form.website}
                  onChange={handleChange("website")}
                  placeholder="Website, Figma, or doc link..."
                  className={inputBase}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="order-details" className={labelBase}>
                  Project Details &amp; Requirements{" "}
                  <span className="text-[#c59bfd]">*</span>
                </label>
                <textarea
                  id="order-details"
                  required
                  rows={3}
                  value={form.details}
                  onChange={handleChange("details")}
                  placeholder="Describe your product, goals, target deadline, and any specific deliverables you need..."
                  className={`${inputBase} resize-none leading-[1.45]`}
                />
              </div>
            </div>

            {/* Compact, Left-Aligned Primary CTA Button matching site style */}
            <div className="mt-5 flex justify-start">
              <button
                type="submit"
                className="figma-btn-primary relative inline-flex h-[48px] w-auto cursor-pointer items-center justify-between gap-3.5 overflow-hidden pl-[18px] pr-[7px] font-inter text-[15px] font-medium tracking-[-0.3px] text-white"
              >
                <img
                  src="/images/btn-gradient.svg"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[51px] left-1/2 h-[64px] w-[190px] max-w-none -translate-x-1/2"
                />
                <span className="relative z-10 whitespace-nowrap leading-[24px]">
                  Confirm Your Order
                </span>
                <span className="relative z-10 inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-black/30">
                  <img
                    src="/images/arrow-white.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-[20px] w-[20px] -rotate-45"
                  />
                </span>
              </button>
            </div>
          </form>
        ) : (
          <div className="relative z-10 py-6 text-left">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#9c4fff55] bg-[#7c22f0]/25 text-[#e5d1ff]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>

            <h3 className="mt-4 text-[24px] font-semibold tracking-[-0.02em] text-white">
              Order Brief Ready!
            </h3>
            <p className="mt-2 max-w-[500px] text-[14.5px] leading-[1.6] text-[#d6c2f2]/85">
              Thanks,{" "}
              <span className="font-medium text-white">{form.fullName}</span>!
              Your <span className="font-medium text-white">{planSummary}</span>{" "}
              order brief is ready. Click below to send it directly to{" "}
              <span className="text-white">ceo@creatibuzstudio.com</span> and
              I&apos;ll respond with next steps.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={buildMailtoUrl()}
                className="figma-btn-primary relative inline-flex h-[48px] items-center gap-3 overflow-hidden pl-[18px] pr-[7px] font-inter text-[15px] font-medium text-white"
              >
                <span className="relative z-10 whitespace-nowrap">
                  Send Order via Email
                </span>
                <span className="relative z-10 inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-black/30">
                  <img
                    src="/images/arrow-white.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-[20px] w-[20px] -rotate-45"
                  />
                </span>
              </a>
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex h-[48px] cursor-pointer items-center rounded-[12px] border border-white/15 bg-white/5 px-5 text-[14.5px] font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
