import React from "react";

interface GridCrossStarProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  delay?: string;
  duration?: string;
  variant?: "purple" | "white";
}

const sizeMap = {
  sm: { span: "w-14 h-14", core: "w-[3px] h-[3px]", halo: "w-9 h-9" },
  md: { span: "w-20 h-20", core: "w-1 h-1", halo: "w-12 h-12" },
  lg: { span: "w-28 h-28", core: "w-[5px] h-[5px]", halo: "w-16 h-16" },
};

/**
 * Lightweight GPU-only glowing grid-intersection cross-star (+).
 * Staggered delay & duration make stars light up one by one smoothly.
 */
export function GridCrossStar({
  className = "",
  size = "md",
  delay = "0s",
  duration = "6.4s",
  variant = "purple",
}: GridCrossStarProps) {
  const s = sizeMap[size];
  const lineColor =
    variant === "white"
      ? "rgba(235, 224, 255, 0.75)"
      : "rgba(202, 160, 255, 0.78)";
  const haloColor =
    variant === "white"
      ? "rgba(182, 138, 255, 0.28)"
      : "rgba(148, 64, 255, 0.34)";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute animate-star-pulse ${s.span} ${className}`}
      style={{ animationDelay: delay, animationDuration: duration }}
    >
      {/* Pure radial gradient halo (zero CSS filter blur cost!) */}
      <span
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${s.halo}`}
        style={{
          background: `radial-gradient(circle, ${haloColor} 0%, transparent 72%)`,
        }}
      />
      {/* Horizontal thin tapered flare line */}
      <span
        className="absolute left-0 right-0 top-1/2 h-[1px] -translate-y-1/2"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${lineColor} 42%, rgba(255,255,255,0.92) 50%, ${lineColor} 58%, transparent 100%)`,
        }}
      />
      {/* Vertical thin tapered flare line */}
      <span
        className="absolute bottom-0 left-1/2 top-0 w-[1px] -translate-x-1/2"
        style={{
          background: `linear-gradient(180deg, transparent 0%, ${lineColor} 42%, rgba(255,255,255,0.92) 50%, ${lineColor} 58%, transparent 100%)`,
        }}
      />
      {/* Delicate center spark */}
      <span
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white ${s.core}`}
      />
    </div>
  );
}
