"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * The connecting line behind the process steps: horizontal on desktop, vertical on mobile.
 * Draws in as it enters the viewport.
 */
export function ProcessLine({ count }: { count: number }) {
  const reduce = useReducedMotion();
  const transition = { duration: 1.6, ease: [0.22, 1, 0.36, 1] as const, delay: 0.2 };
  return (
    <>
      {/* desktop: through the centre of the number badges */}
      <motion.span
        aria-hidden
        className="absolute top-[21px] left-[22px] hidden h-px origin-left bg-gradient-to-r from-violet-glow/70 via-violet-glow/40 to-transparent lg:block"
        style={{ width: `calc(${((count - 1) / count) * 100}% + 8px)` }}
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={transition}
      />
      {/* mobile / tablet: vertical rail */}
      <motion.span
        aria-hidden
        className="absolute top-5 bottom-5 left-5 w-px origin-top bg-gradient-to-b from-violet-glow/70 to-violet-glow/10 md:hidden"
        initial={reduce ? false : { scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={transition}
      />
    </>
  );
}
