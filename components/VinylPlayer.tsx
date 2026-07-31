"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePlayer } from "@/context/PlayerContext";
import Tonearm from "./Tonearm";

const GROOVE_RADII = Array.from({ length: 22 }, (_, i) => 46 - i * 1.7);

export default function VinylPlayer() {
  const { currentTrack, isSpinning, armState } = usePlayer();

  return (
    <div className="relative mx-auto aspect-square w-[78vw] max-w-[440px] sm:w-[58vw] md:w-[46vw] lg:max-w-[480px]">
      <Tonearm armState={armState} />

      {/* soft cast shadow beneath the record */}
      <div
        className="absolute inset-4 rounded-full blur-2xl"
        style={{ background: "radial-gradient(closest-side, rgba(0,0,0,0.65), transparent 72%)" }}
        aria-hidden
      />

      <div
        className="vinyl-spin relative h-full w-full rounded-full"
        data-spinning={isSpinning}
        style={{
          background:
            "radial-gradient(circle at 35% 32%, #232323 0%, #141414 42%, #0a0a0a 70%, #050505 100%)",
          boxShadow:
            "0 30px 60px -20px rgba(0,0,0,0.8), inset 0 0 40px rgba(0,0,0,0.6)",
        }}
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
          {GROOVE_RADII.map((r) => (
            <circle
              key={r}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke="rgba(255,255,255,0.045)"
              strokeWidth="0.35"
            />
          ))}
          {/* a single crisper groove near the label for contrast */}
          <circle cx="50" cy="50" r="24" fill="none" stroke="rgba(244,231,193,0.08)" strokeWidth="0.4" />
          {/* light reflection sweep */}
          <path
            d="M 20 15 A 40 40 0 0 1 62 8"
            fill="none"
            stroke="rgba(255,255,255,0.09)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>

        {/* center label */}
        <div className="absolute left-1/2 top-1/2 flex h-[38%] w-[38%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full text-center"
          style={{
            background:
              "radial-gradient(circle at 40% 35%, #1c1815 0%, #100e0c 60%, #0a0908 100%)",
            boxShadow: "inset 0 0 12px rgba(0,0,0,0.6), 0 0 0 1px rgba(244,231,193,0.12)",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="px-3"
            >
              <p className="font-display text-[0.62rem] uppercase tracking-[0.2em] text-room-accent/80 sm:text-xs">
                {currentTrack.album}
              </p>
              <p className="mt-1 font-display text-[0.72rem] leading-tight text-room-text sm:text-sm">
                {currentTrack.title}
              </p>
              <p className="mt-1 font-body text-[0.58rem] text-room-muted sm:text-[0.65rem]">
                {currentTrack.artist}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* spindle */}
        <div className="absolute left-1/2 top-1/2 h-[3%] w-[3%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#050505] shadow-[0_0_0_1px_rgba(244,231,193,0.3)]" />
      </div>
    </div>
  );
}
