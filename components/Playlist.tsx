"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";
import EqualizerBars from "./EqualizerBars";

export default function Playlist() {
  const { tracks, currentIndex, isPlaying, hasEntered, playTrackAt } =
    usePlayer();
  const [revealed, setRevealed] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const timerSet = useRef(false);

  useEffect(() => {
    if (hasEntered && !timerSet.current) {
      timerSet.current = true;
      const t = window.setTimeout(() => setRevealed(true), 3000);
      return () => window.clearTimeout(t);
    }
  }, [hasEntered]);

  return (
    <AnimatePresence>
      {revealed && (
        <>
          {/* Desktop / tablet: panel sliding in from the right */}
          <motion.aside
            initial={{ x: 80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-6 top-1/2 z-30 hidden w-64 -translate-y-1/2 rounded-2xl border border-white/5 bg-room-panel/80 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-md md:block"
          >
            <p className="mb-2 px-2 font-display text-[0.7rem] uppercase tracking-[0.25em] text-room-muted">
              Collection
            </p>
            <ul className="room-scroll max-h-[52vh] space-y-0.5 overflow-y-auto pr-1">
              {tracks.map((track, i) => (
                <TrackRow
                  key={track.id}
                  index={i}
                  title={track.title}
                  active={i === currentIndex}
                  playing={isPlaying}
                  onClick={() => playTrackAt(i)}
                />
              ))}
            </ul>
          </motion.aside>

          {/* Mobile: bottom sheet */}
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 z-30 md:hidden"
          >
            <div className="mx-auto max-w-md rounded-t-2xl border-t border-white/5 bg-room-panel/90 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setSheetOpen((o) => !o)}
                className="flex w-full items-center justify-between px-5 py-3"
                aria-expanded={sheetOpen}
              >
                <span className="font-display text-[0.7rem] uppercase tracking-[0.25em] text-room-muted">
                  Collection
                </span>
                <motion.span
                  animate={{ rotate: sheetOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-room-muted"
                >
                  <ChevronUp size={16} />
                </motion.span>
              </button>
              <AnimatePresence>
                {sheetOpen && (
                  <motion.ul
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="room-scroll max-h-[42vh] overflow-y-auto px-3 pb-4"
                  >
                    {tracks.map((track, i) => (
                      <TrackRow
                        key={track.id}
                        index={i}
                        title={track.title}
                        active={i === currentIndex}
                        playing={isPlaying}
                        onClick={() => playTrackAt(i)}
                      />
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function TrackRow({
  index,
  title,
  active,
  playing,
  onClick,
}: {
  index: number;
  title: string;
  active: boolean;
  playing: boolean;
  onClick: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className={`group flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-all duration-200 hover:bg-room-accent/[0.06] hover:shadow-[0_0_18px_rgba(244,231,193,0.08)] ${
          active ? "text-room-accent" : "text-room-muted"
        }`}
      >
        <span className="w-5 shrink-0 font-mono text-[0.65rem]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className={`flex-1 truncate font-body text-[0.8rem] ${
            active ? "text-room-accent" : "group-hover:text-room-text"
          }`}
        >
          {title}
        </span>
        {active && playing && <EqualizerBars />}
      </button>
    </li>
  );
}
