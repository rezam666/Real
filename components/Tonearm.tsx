"use client";

import { motion } from "framer-motion";
import type { ArmState } from "@/context/PlayerContext";

interface TonearmProps {
  armState: ArmState;
}

/**
 * A minimal top-down tonearm, pivoted at the top-right, resting over the
 * record. Rotation angle stands in for the arm travelling from its rest
 * position to the groove and back — deliberately restrained, no bounce,
 * so it reads as a precise instrument rather than a toy.
 */
export default function Tonearm({ armState }: TonearmProps) {
  const rotation =
    armState === "off-record" ? -18 : armState === "lifting" ? -10 : 6;

  const lift = armState === "seated" ? 0 : -6;

  return (
    <div className="absolute -right-2 -top-4 z-20 h-[46%] w-[38%] origin-top-right sm:-right-4 sm:-top-6">
      <motion.div
        className="absolute right-6 top-2 h-3 w-3 rounded-full bg-[#1a1a1a] shadow-[0_0_0_1px_rgba(244,231,193,0.15)]"
        aria-hidden
      />
      <motion.div
        className="absolute right-7 top-3 h-1 w-1 origin-top rounded-full bg-room-accent/70"
        style={{ transformOrigin: "6px 4px" }}
        animate={{ rotate: rotation, y: lift }}
        transition={{
          rotate: { duration: 0.48, ease: [0.32, 0.72, 0, 1] },
          y: { duration: 0.42, ease: "easeOut" },
        }}
      >
        <svg
          width="130"
          height="200"
          viewBox="0 0 130 200"
          className="overflow-visible"
        >
          {/* headshell + arm tube */}
          <line
            x1="6"
            y1="4"
            x2="18"
            y2="150"
            stroke="#d8d0bd"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect x="8" y="146" width="20" height="14" rx="3" fill="#111111" />
          <rect
            x="10"
            y="158"
            width="16"
            height="6"
            rx="1.5"
            fill="#0a0a0a"
            stroke="#F4E7C1"
            strokeOpacity="0.4"
            strokeWidth="0.5"
          />
          <circle cx="6" cy="4" r="6" fill="#161616" stroke="#F4E7C1" strokeOpacity="0.3" />
        </svg>
      </motion.div>
    </div>
  );
}
