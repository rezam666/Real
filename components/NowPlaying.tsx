"use client";

// rest of the file

import { AnimatePresence, motion } from "framer-motion";
import { usePlayer } from "@/context/PlayerContext";
import EqualizerBars from "./EqualizerBars";

export default function NowPlaying() {
  const { currentTrack, isPlaying } = usePlayer();

  if (!currentTrack) return null;

  return (
    <div className="mt-8 flex flex-col items-center gap-2 text-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentTrack.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex flex-col items-center gap-1"
        >
          <div className="flex items-center gap-2">
            <h1 className="font-display text-lg text-room-text sm:text-xl">
              {currentTrack.title}
            </h1>
            {isPlaying && <EqualizerBars />}
          </div>
          <p className="font-body text-xs text-room-muted sm:text-sm">
            {currentTrack.artist} — {currentTrack.album}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
