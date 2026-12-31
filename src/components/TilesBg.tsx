import React from "react";

interface TilesBgProps {
  className?: string;
  style?: React.CSSProperties;
  delayA?: string;
  delayB?: string;
}

/**
 * Pure Figma tiles-bg.png (1154x1740) with a silky, GPU-only opacity pulse
 * (0.68 <-> 1.0) so its original baked '+' marks smoothly brighten & dim
 * with zero misalignment or double-stacking.
 */
export function TilesBg({
  className = "",
  style,
  delayA = "0s",
}: TilesBgProps) {
  return (
    <img
      src="/images/services/tiles-bg.png"
      alt=""
      aria-hidden="true"
      className={`pointer-events-none animate-tiles-glow select-none ${className}`}
      style={{
        ...style,
        animationDelay: delayA,
      }}
    />
  );
}
