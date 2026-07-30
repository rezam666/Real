"use client";

import { Volume, Volume1, Volume2, VolumeX } from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";

export default function VolumeSlider() {
  const { volume, setVolume } = usePlayer();

  const Icon =
    volume === 0 ? VolumeX : volume < 0.34 ? Volume : volume < 0.7 ? Volume1 : Volume2;

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => setVolume(volume === 0 ? 0.75 : 0)}
        aria-label={volume === 0 ? "Unmute" : "Mute"}
        className="text-room-muted transition hover:scale-105 hover:text-room-text active:scale-95"
      >
        <Icon size={16} strokeWidth={1.5} />
      </button>
      <div className="relative w-20">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-room-accent"
            style={{ width: `${volume * 100}%` }}
          />
        </div>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          aria-label="Volume"
          className="absolute inset-x-0 -top-2 h-4 w-full cursor-pointer"
        />
      </div>
    </div>
  );
}
