import React from "react";

interface TilesBgProps {
  className?: string;
  style?: React.CSSProperties;
  delayA?: string;
  delayB?: string;
}

/**
 * Wraps the exact Figma tiles-bg.png (1154x1740) and places two lightweight,
 * GPU-only breathing glow overlays pixel-locked directly over its baked '+' marks
 * at (45.1%, 46.6%) and (17.7%, 74.1%) so they gently brighten & dim without disappearing.
 */
export function TilesBg({
  className = "",
  style,
  delayA = "0s",
  delayB = "2.6s",
}: TilesBgProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none aspect-[1154/1740] select-none ${className}`}
      style={style}
    >
      <img
        src="/images/services/tiles-bg.png"
        alt=""
        className="h-full w-full"
      />

      {/* Baked '+' Star #1 — exact pixel coordinates (45.1%, 46.6%) */}
      <span
        className="animate-tiles-glow pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
        style={{
          left: "45.1%",
          top: "46.6%",
          width: "26%",
          height: "17.2%",
          animationDelay: delayA,
          animationDuration: "5.2s",
        }}
      >
        <span
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(168, 92, 255, 0.42) 0%, rgba(132, 42, 240, 0.16) 42%, transparent 72%)",
          }}
        />
        <span
          className="absolute left-0 right-0 top-1/2 h-[1.5px] -translate-y-1/2"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(214,180,255,0.75) 38%, rgba(255,255,255,0.95) 50%, rgba(214,180,255,0.75) 62%, transparent 100%)",
          }}
        />
        <span
          className="absolute bottom-0 left-1/2 top-0 w-[1.5px] -translate-x-1/2"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(214,180,255,0.75) 38%, rgba(255,255,255,0.95) 50%, rgba(214,180,255,0.75) 62%, transparent 100%)",
          }}
        />
      </span>

      {/* Baked '+' Star #2 — exact pixel coordinates (17.7%, 74.1%) */}
      <span
        className="animate-tiles-glow pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
        style={{
          left: "17.7%",
          top: "74.1%",
          width: "22%",
          height: "14.6%",
          animationDelay: delayB,
          animationDuration: "6.0s",
        }}
      >
        <span
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(168, 92, 255, 0.36) 0%, rgba(132, 42, 240, 0.14) 44%, transparent 72%)",
          }}
        />
        <span
          className="absolute left-0 right-0 top-1/2 h-[1.5px] -translate-y-1/2"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(214,180,255,0.70) 38%, rgba(255,255,255,0.92) 50%, rgba(214,180,255,0.70) 62%, transparent 100%)",
          }}
        />
        <span
          className="absolute bottom-0 left-1/2 top-0 w-[1.5px] -translate-x-1/2"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(214,180,255,0.70) 38%, rgba(255,255,255,0.92) 50%, rgba(214,180,255,0.70) 62%, transparent 100%)",
          }}
        />
      </span>
    </div>
  );
}
