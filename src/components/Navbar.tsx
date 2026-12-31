"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CloseIcon, MenuIcon } from "./Icons";
import { UxAuditModal } from "./UxAuditModal";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Service", href: "#service" },
  { label: "Feature Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [auditOpen, setAuditOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:pt-5">
      <div
        className={`mx-auto flex max-w-[1257px] items-center justify-between rounded-[16px] border px-5 py-2.5 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] 2xl:max-w-[1400px] ${
          scrolled
            ? "border-purple-300/18 bg-[#0c031b]/86 shadow-[0_10px_28px_rgba(0,0,0,0.42)]"
            : "border-transparent bg-transparent shadow-none"
        }`}
      >
        {/* Brand — crisp 4x avatar image + separate HTML text */}
        <Link
          href="#home"
          className="flex shrink-0 items-center gap-[14px] transition-opacity hover:opacity-95"
        >
          <div className="relative h-[44px] w-[44px] shrink-0 overflow-hidden rounded-[8px] sm:h-[52px] sm:w-[52px]">
            <img
              src="/images/avatar-4x.png"
              alt="Abdul Hakim"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-[16px] font-bold uppercase leading-[21px] tracking-[0.01em] text-white sm:text-[19px] sm:leading-[23px]">
              ABDUL HAKIM
            </span>
            <span className="mt-[2px] text-[10px] font-normal uppercase leading-[14px] tracking-[0.10em] text-white/90 sm:text-[12px] sm:leading-[18px]">
              PRODUCT DESIGNER
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 lg:flex xl:gap-[44px]"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-inter text-[15px] font-normal leading-[24px] text-white transition-opacity hover:opacity-75"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right CTA Button (exact Figma 6273:6601) — opens UxAuditModal */}
        <div className="hidden items-center md:flex">
          <button
            type="button"
            onClick={() => setAuditOpen(true)}
            className="figma-btn-primary relative inline-flex h-[48px] w-[170px] cursor-pointer items-center justify-between overflow-hidden pl-[15px] pr-[7px] font-inter text-[15px] font-medium tracking-[-0.4px] text-white lg:h-[52px] lg:w-[177px] lg:pl-[16px] lg:pr-[8px] lg:text-[16px]"
          >
            <img
              src="/images/btn-gradient.svg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[51px] left-1/2 h-[64px] w-[175px] max-w-none -translate-x-1/2"
            />
            <span className="relative z-10 whitespace-nowrap leading-[24px]">
              Free UX Audit
            </span>
            <span className="relative z-10 inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-black/30 lg:h-[35.3px] lg:w-[35.3px]">
              <img
                src="/images/arrow-white.svg"
                alt=""
                aria-hidden="true"
                className="h-[20px] w-[20px] -rotate-45 lg:h-[22px] lg:w-[22px]"
              />
            </span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white md:hidden"
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-[1217px] rounded-2xl border border-purple-300/20 bg-[#0d041d]/95 p-4 shadow-2xl backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-[15px] font-medium text-white/90 transition-colors hover:bg-purple-500/15 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setAuditOpen(true);
              }}
              className="figma-btn-primary mt-3 inline-flex h-[50px] w-full cursor-pointer items-center justify-between px-4 font-inter text-[15px] font-medium text-white"
            >
              <span>Free UX Audit</span>
              <span className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-black/30">
                <img
                  src="/images/arrow-white.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-[20px] w-[20px] -rotate-45"
                />
              </span>
            </button>
          </nav>
        </div>
      )}

      <UxAuditModal open={auditOpen} onClose={() => setAuditOpen(false)} />
    </header>
  );
}
