"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Transition from a dark section (midnight-ink) into a light one (cloud-white):
 * a soft curve with a connected-node line drawn across it. Our take on a wave divider.
 */
const points = [
  [0, 70],
  [140, 46],
  [300, 78],
  [470, 40],
  [640, 72],
  [800, 34],
  [960, 64],
  [1120, 30],
  [1280, 58],
  [1440, 38],
] as const;

export function NodeDivider() {
  const reduce = useReducedMotion();
  const d = points.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  return (
    <div aria-hidden className="relative -mt-px overflow-hidden bg-cloud-white">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="block h-20 w-full sm:h-28">
        <path d="M0 0H1440V40C1080 110 360 110 0 40Z" fill="#171238" />
        <motion.path
          d={d}
          fill="none"
          stroke="#c9b8f5"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          transform="translate(0 28)"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      {/* Circles kept outside the stretched SVG so they stay round */}
      <div className="pointer-events-none absolute inset-0">
        {points.map(([x, y], i) => (
          <motion.span
            key={i}
            className={`absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full sm:size-3 ${
              i % 3 === 0 ? "bg-signal-violet" : "bg-nexus-purple"
            }`}
            style={{ left: `${(x / 1440) * 100}%`, top: `${((y + 28) / 120) * 100}%` }}
            initial={reduce ? false : { scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.12, duration: 0.4 }}
          />
        ))}
      </div>
    </div>
  );
}
