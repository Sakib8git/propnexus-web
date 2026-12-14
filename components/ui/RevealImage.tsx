"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Image that wipes in on scroll (clip-path) and drifts with a subtle parallax.
 * `from` sets the wipe direction so alternating rows open towards the text.
 *
 * The in-view observer sits on the unclipped wrapper: an element fully hidden by its own
 * clip-path never counts as intersecting, so it would never reveal.
 */
export function RevealImage({
  src,
  alt,
  from = "left",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
}: {
  src: string;
  alt: string;
  from?: "left" | "right";
  sizes?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);

  const hidden =
    from === "left" ? "inset(0% 100% 0% 0% round 16px)" : "inset(0% 0% 0% 100% round 16px)";
  const shown = "inset(0% 0% 0% 0% round 16px)";

  return (
    <motion.div
      ref={ref}
      className={`relative ${className}`}
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div
        className="absolute inset-0 overflow-hidden rounded-2xl bg-deep-nexus"
        variants={{
          hidden: { clipPath: hidden },
          shown: { clipPath: shown, transition: { duration: 1.2, ease: [0.65, 0, 0.35, 1] } },
        }}
      >
        <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[8%]">
          <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
