"use client";

export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 bg-room-bg">
      {/* Base room gradient — a single warm light source, upper-center */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 28%, rgba(244,231,193,0.07) 0%, rgba(244,231,193,0.02) 35%, rgba(5,5,5,0) 70%)",
        }}
      />
      {/* Slow-breathing secondary glow, off-axis, gives depth */}
      <div className="absolute inset-0 animate-glowPulse">
        <div
          className="absolute left-1/2 top-1/2 h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(244,231,193,0.05) 0%, rgba(244,231,193,0) 60%)",
          }}
        />
      </div>
      {/* Vignette to keep focus at center */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 50%, transparent 40%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </div>
  );
}
