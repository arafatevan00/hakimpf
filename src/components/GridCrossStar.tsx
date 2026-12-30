import React from "react";

interface GridCrossStarProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  delay?: string;
  variant?: "purple" | "white";
}

const sizeMap = {
  sm: { span: "w-16 h-16", core: "w-1 h-1", halo: "w-10 h-10" },
  md: { span: "w-24 h-24", core: "w-1 h-1", halo: "w-14 h-14" },
  lg: { span: "w-28 h-28", core: "w-[5px] h-[5px]", halo: "w-16 h-16" },
};

/**
 * Subtle, refined glowing grid-intersection cross-star (+) matching Figma
 * with gentle breathing fade (never harsh or overly bright).
 */
export function GridCrossStar({
  className = "",
  size = "md",
  delay = "0s",
  variant = "purple",
}: GridCrossStarProps) {
  const s = sizeMap[size];
  const lineColor =
    variant === "white"
      ? "rgba(235, 224, 255, 0.72)"
      : "rgba(196, 154, 252, 0.72)";
  const haloColor =
    variant === "white"
      ? "rgba(168, 120, 250, 0.18)"
      : "rgba(139, 44, 245, 0.24)";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute animate-star-pulse ${s.span} ${className}`}
      style={{ animationDelay: delay }}
    >
      {/* Subtle radial violet halo */}
      <span
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-md ${s.halo}`}
        style={{ background: haloColor }}
      />
      {/* Horizontal thin tapered flare line */}
      <span
        className="absolute left-0 right-0 top-1/2 h-[1px] -translate-y-1/2"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${lineColor} 44%, rgba(255,255,255,0.88) 50%, ${lineColor} 56%, transparent 100%)`,
        }}
      />
      {/* Vertical thin tapered flare line */}
      <span
        className="absolute bottom-0 left-1/2 top-0 w-[1px] -translate-x-1/2"
        style={{
          background: `linear-gradient(180deg, transparent 0%, ${lineColor} 44%, rgba(255,255,255,0.88) 50%, ${lineColor} 56%, transparent 100%)`,
        }}
      />
      {/* Delicate center spark */}
      <span
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90 ${s.core}`}
        style={{
          boxShadow: `0 0 6px 1px rgba(255,255,255,0.55), 0 0 14px 3px ${haloColor}`,
        }}
      />
    </div>
  );
}
