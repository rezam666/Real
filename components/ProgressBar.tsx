"use client";

import { usePlayer } from "@/context/PlayerContext";

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

export default function ProgressBar() {
  const { progress, duration, seek } = usePlayer();
  const pct = duration > 0 ? (progress / duration) * 100 : 0;

  return (
    <div className="flex w-full items-center gap-3">
      <span className="w-9 shrink-0 font-mono text-[0.65rem] text-room-muted">
        {formatTime(progress)}
      </span>
      <div className="group relative flex-1">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-room-accent transition-[width] duration-150 ease-linear"
            style={{ width: `${pct}%` }}
          />
        </div>
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={progress}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Seek"
          className="absolute inset-x-0 -top-2 h-4 w-full cursor-pointer opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
        />
      </div>
      <span className="w-9 shrink-0 font-mono text-[0.65rem] text-room-muted">
        {formatTime(duration)}
      </span>
    </div>
  );
}
