"use client";

export default function EqualizerBars() {
  return (
    <span className="flex items-end gap-[2.5px]" aria-hidden>
      <span className="w-[2.5px] animate-eq1 rounded-full bg-room-accent" style={{ height: 6 }} />
      <span className="w-[2.5px] animate-eq2 rounded-full bg-room-accent" style={{ height: 6 }} />
      <span className="w-[2.5px] animate-eq3 rounded-full bg-room-accent" style={{ height: 6 }} />
    </span>
  );
}
