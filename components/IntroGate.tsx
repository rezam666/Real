"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePlayer } from "@/context/PlayerContext";

export default function IntroGate() {
  const { hasEntered, enterRoom } = usePlayer();

  return (
    <AnimatePresence>
      {!hasEntered && (
        <motion.button
          type="button"
          onClick={enterRoom}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-room-bg"
          aria-label="Enter the room and begin playback"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6, delay: 0.4 }}
            className="font-display text-sm uppercase tracking-[0.4em] text-room-accent/80"
          >
            Enter the Room
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6, delay: 0.9 }}
            className="mt-3 font-body text-xs text-room-muted"
          >
            press anywhere
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
