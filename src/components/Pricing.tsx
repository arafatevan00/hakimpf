"use client";

import React, { useState } from "react";
import { ArrowUpRightIcon, CheckIcon, SparkleIcon } from "./Icons";
import { GridCrossStar } from "./GridCrossStar";
import { OrderModal, type SelectedPlan } from "./OrderModal";

const plans = [
  {
    name: "UX Audit Report",
    price: "$490",
    cadence: "/ one-time",
    description:
      "Fast, actionable teardown of your product or landing page to uncover conversion blockers.",
    features: [
      "Full UX & UI heuristic review",
      "Recorded Loom walkthrough",
      "Prioritized quick-win checklist",
      "Key screen redesign preview",
      "Delivered in 48–72 hours",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "MVP & Product Design",
    price: "$2,800",
    cadence: "/ project",
    description:
      "Complete end-to-end UI/UX design for SaaS products, web apps, and high-growth startup launches.",
    features: [
      "UX strategy & core user flows",
      "Up to 25 responsive screens",
      "Interactive Figma prototype",
      "Scalable component library",
      "Developer-ready handoff",
      "2–4 week turnaround",
    ],
    cta: "Confirm Your Order",
    highlighted: true,
  },
  {
    name: "Design Partner",
    price: "$3,500",
    cadence: "/ month",
    description:
      "Dedicated senior product design support for teams shipping continuously every week.",
    features: [
      "Unlimited design requests",
      "Active Slack & Loom updates",
      "Design system maintenance",
      "Priority 48h delivery cycles",
      "Pause or cancel anytime",
    ],
    cta: "Choose Package",
    highlighted: false,
  },
];

export function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlan | null>(null);

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[#06010f] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="bg-grid-pattern bg-grid-fade pointer-events-none absolute inset-0 opacity-65"
      />
      <GridCrossStar
        size="md"
        delay="0.5s"
        className="left-[18%] top-[18%] hidden lg:block"
      />
      <GridCrossStar
        size="sm"
        delay="1.9s"
        className="right-[14%] bottom-[20%] hidden lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1180px] px-6 lg:px-8">
        <div className="mx-auto max-w-[640px] text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/10 px-3.5 py-1.5 text-[12px] font-medium text-purple-200">
            <SparkleIcon className="h-3.5 w-3.5 text-purple-300" />
            <span>Pricing Plan</span>
          </div>
          <h2 className="mt-5 text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.68] text-white/65">
            Choose the engagement model that matches your product stage—no
            hidden fees or long-term lock-ins.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl p-8 transition-all duration-300 ${
                plan.highlighted
                  ? "border border-purple-400/60 bg-gradient-to-b from-purple-900/45 via-[#14072b]/90 to-[#0b0318]/95 shadow-[0_24px_80px_rgba(139,44,245,0.32)] lg:-translate-y-2"
                  : "glass-card hover:border-purple-400/40"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full border border-purple-300/45 bg-gradient-to-r from-purple-600 to-violet-500 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-white shadow-lg">
                  Most Popular
                </div>
              )}

              <h3 className="text-[20px] font-semibold text-white">
                {plan.name}
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-white/65">
                {plan.description}
              </p>

              <div className="mt-7 flex items-baseline gap-1.5 border-b border-white/10 pb-7">
                <span className="text-[42px] font-bold tracking-[-0.03em] text-white">
                  {plan.price}
                </span>
                <span className="text-[14px] text-white/55">
                  {plan.cadence}
                </span>
              </div>

              <ul className="mt-7 flex-1 space-y-3.5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-[14.5px] text-white/80"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-500/20 text-purple-300">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedPlan({
                      name: plan.name,
                      price: plan.price,
                      cadence: plan.cadence,
                    })
                  }
                  className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-[14.5px] font-semibold transition-all duration-200 ${
                    plan.highlighted
                      ? "btn-purple-glow border border-purple-300/40 text-white"
                      : "border border-white/20 bg-white/[0.05] text-white hover:border-purple-400/50 hover:bg-purple-500/15"
                  }`}
                >
                  <span>{plan.cta}</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <OrderModal
        open={selectedPlan !== null}
        plan={selectedPlan}
        onClose={() => setSelectedPlan(null)}
      />
    </section>
  );
}
