"use client";

import { useEffect, useState } from "react";

interface Particle {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  driftClass: "animate-drift" | "animate-drift2";
}

export default function AmbientParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 26 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() * 1.6 + 0.6,
        duration: Math.random() * 10 + 12,
        delay: Math.random() * -20,
        driftClass: i % 2 === 0 ? "animate-drift" : "animate-drift2",
      }))
    );
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className={`absolute rounded-full bg-room-accent/40 ${p.driftClass}`}
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            opacity: 0.25,
          }}
        />
      ))}
    </div>
  );
}