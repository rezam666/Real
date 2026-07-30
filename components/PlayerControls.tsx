"use client";

import { motion } from "framer-motion";
import {
  Pause,
  Play,
  Repeat,
  Repeat1,
  Shuffle,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";
import ProgressBar from "./ProgressBar";
import VolumeSlider from "./VolumeSlider";

const tap = { scale: 0.95 };
const hover = { scale: 1.05 };

export default function PlayerControls() {
  const {
    isPlaying,
    togglePlay,
    next,
    previous,
    repeat,
    cycleRepeat,
    shuffle,
    toggleShuffle,
  } = usePlayer();

  return (
    <div className="mt-6 flex w-full max-w-md flex-col items-center gap-5 px-6">
      <div className="flex items-center gap-7">
        <motion.button
          type="button"
          onClick={toggleShuffle}
          whileHover={hover}
          whileTap={tap}
          aria-pressed={shuffle}
          aria-label="Shuffle"
          className={`transition-colors ${
            shuffle ? "text-room-accent" : "text-room-muted hover:text-room-text"
          }`}
        >
          <Shuffle size={16} strokeWidth={1.5} />
        </motion.button>

        <motion.button
          type="button"
          onClick={previous}
          whileHover={hover}
          whileTap={tap}
          aria-label="Previous track"
          className="text-room-text/90 hover:text-room-text"
        >
          <SkipBack size={20} strokeWidth={1.5} fill="currentColor" />
        </motion.button>

        <motion.button
          type="button"
          onClick={togglePlay}
          whileHover={hover}
          whileTap={tap}
          aria-label={isPlaying ? "Pause" : "Play"}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-room-accent text-room-bg shadow-[0_8px_24px_rgba(244,231,193,0.25)]"
        >
          {isPlaying ? (
            <Pause size={22} fill="currentColor" />
          ) : (
            <Play size={22} fill="currentColor" className="ml-0.5" />
          )}
        </motion.button>

        <motion.button
          type="button"
          onClick={next}
          whileHover={hover}
          whileTap={tap}
          aria-label="Next track"
          className="text-room-text/90 hover:text-room-text"
        >
          <SkipForward size={20} strokeWidth={1.5} fill="currentColor" />
        </motion.button>

        <motion.button
          type="button"
          onClick={cycleRepeat}
          whileHover={hover}
          whileTap={tap}
          aria-label={`Repeat: ${repeat}`}
          className={`transition-colors ${
            repeat !== "off"
              ? "text-room-accent"
              : "text-room-muted hover:text-room-text"
          }`}
        >
          {repeat === "one" ? (
            <Repeat1 size={16} strokeWidth={1.5} />
          ) : (
            <Repeat size={16} strokeWidth={1.5} />
          )}
        </motion.button>
      </div>

      <ProgressBar />
      <VolumeSlider />
    </div>
  );
}
