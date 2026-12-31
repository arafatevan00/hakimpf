import React from "react";
import { GridCrossStar } from "./GridCrossStar";

interface TilesBgProps {
  className?: string;
  imgClassName?: string;
  style?: React.CSSProperties;
  delayA?: string;
  delayB?: string;
  showStars?: boolean;
}

/**
 * Pure Figma tiles-bg.png (1154x1740) with a silky, GPU-only opacity pulse
 * (0.68 <-> 1.0). When `showStars` is enabled, two <GridCrossStar /> flares
 * lock strictly to the exact baked '+' intersections inside an
 * aspect-[1154/1740] wrapper so they never drift at any screen size:
 *   - Star A: (520, 788)  => 45.06%, 45.29%
 *   - Star B: (204, 1264) => 17.68%, 72.64%
 */
export function TilesBg({
  className = "",
  imgClassName = "",
  style,
  delayA = "0s",
  delayB = "2.6s",
  showStars = false,
}: TilesBgProps) {
  if (!showStars) {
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

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none aspect-[1154/1740] ${className}`}
    >
      <img
        src="/images/services/tiles-bg.png"
        alt=""
        className={`h-full w-full animate-tiles-glow object-fill ${imgClassName}`}
        style={{
          ...style,
          animationDelay: delayA,
        }}
      />
      {/* Exact pixel-locked glowing star at baked '+' intersection A (520, 788) */}
      <div
        className="pointer-events-none absolute z-10"
        style={{ left: "45.06%", top: "45.29%" }}
      >
        <GridCrossStar
          size="lg"
          delay={delayA}
          duration="6.2s"
          className="left-0 top-0"
        />
      </div>
      {/* Exact pixel-locked glowing star at baked '+' intersection B (204, 1264) */}
      <div
        className="pointer-events-none absolute z-10"
        style={{ left: "17.68%", top: "72.64%" }}
      >
        <GridCrossStar
          size="md"
          delay={delayB}
          duration="7.0s"
          variant="white"
          className="left-0 top-0"
        />
      </div>
    </div>
  );
}
