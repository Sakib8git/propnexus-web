"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Connected-node motif from the brand guide (p.10): thin lines joining small circles.
 * Decorative only (aria-hidden). Lines draw in once, nodes pulse gently.
 * Keep it away from headlines and the logo: position it with className.
 */

type Node = { x: number; y: number; tone: "purple" | "violet" };

// Based on the guide's pattern, spread across a 1000 x 560 canvas.
const NODES: Node[] = [
  { x: 60, y: 250, tone: "violet" },
  { x: 230, y: 120, tone: "purple" },
  { x: 260, y: 400, tone: "purple" },
  { x: 410, y: 210, tone: "purple" },
  { x: 470, y: 470, tone: "purple" },
  { x: 560, y: 80, tone: "violet" },
  { x: 690, y: 250, tone: "purple" },
  { x: 740, y: 500, tone: "violet" },
  { x: 860, y: 110, tone: "purple" },
  { x: 950, y: 330, tone: "violet" },
];

const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [1, 4],
  [2, 4],
  [3, 4],
  [3, 5],
  [5, 4],
  [5, 6],
  [6, 7],
  [4, 7],
  [6, 8],
  [8, 9],
];

type Props = {
  className?: string;
  /** "dark" = on deep-nexus / photo backgrounds, "light" = on cloud-white. */
  theme?: "dark" | "light";
  /** Animate when it scrolls into view instead of on mount. */
  inView?: boolean;
};

export function NodePattern({ className = "", theme = "dark", inView = false }: Props) {
  const reduce = useReducedMotion();
  const line = theme === "dark" ? "rgba(201,184,245,0.35)" : "#c9b8f5";
  const fills = {
    purple: theme === "dark" ? "#7c4dff" : "#3b08a8",
    violet: "#5b16e8",
  };

  const trigger = inView
    ? { whileInView: "show", viewport: { once: true, amount: 0.3 } }
    : { animate: "show" };

  return (
    <motion.svg
      viewBox="0 0 1000 560"
      fill="none"
      aria-hidden
      focusable="false"
      className={`pointer-events-none select-none ${className}`}
      initial={reduce ? "show" : "hidden"}
      {...trigger}
    >
      {EDGES.map(([a, b], i) => (
        <motion.line
          key={`e${i}`}
          x1={NODES[a].x}
          y1={NODES[a].y}
          x2={NODES[b].x}
          y2={NODES[b].y}
          stroke={line}
          strokeWidth={1.4}
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            show: {
              pathLength: 1,
              opacity: 1,
              transition: { duration: 1.4, delay: 0.3 + i * 0.09, ease: [0.22, 1, 0.36, 1] },
            },
          }}
        />
      ))}
      {NODES.map((n, i) => (
        <motion.g
          key={`n${i}`}
          variants={{
            hidden: { opacity: 0, scale: 0.4 },
            show: {
              opacity: 1,
              scale: 1,
              transition: { duration: 0.6, delay: 0.15 + i * 0.08 },
            },
          }}
          style={{ transformOrigin: `${n.x}px ${n.y}px`, transformBox: "view-box" }}
        >
          {/* soft halo that pulses */}
          <circle
            cx={n.x}
            cy={n.y}
            r={13}
            fill={fills[n.tone]}
            opacity={0.14}
            className={reduce ? "" : "animate-node-pulse"}
            style={{
              transformOrigin: `${n.x}px ${n.y}px`,
              transformBox: "view-box",
              animationDelay: `${(i % 5) * 0.6}s`,
            }}
          />
          <circle cx={n.x} cy={n.y} r={6.5} fill={fills[n.tone]} />
        </motion.g>
      ))}
    </motion.svg>
  );
}
