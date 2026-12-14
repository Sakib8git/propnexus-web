"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/** FAQ accordion with +/– toggles. One item open at a time; first open by default. */
export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const base = useId();

  return (
    <ul className="divide-y divide-midnight-ink/10 border-y border-midnight-ink/10">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${base}-q${i}`;
        const panelId = `${base}-a${i}`;
        return (
          <li key={item.q}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span
                  className={`font-display text-lg font-semibold transition-colors sm:text-xl ${
                    isOpen
                      ? "text-signal-violet"
                      : "text-midnight-ink group-hover:text-nexus-purple"
                  }`}
                >
                  {item.q}
                </span>
                {/* plus that becomes a minus */}
                <span
                  aria-hidden
                  className={`relative flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                    isOpen
                      ? "border-signal-violet bg-signal-violet text-white"
                      : "border-midnight-ink/20 text-midnight-ink group-hover:border-signal-violet"
                  }`}
                >
                  <span className="absolute h-0.5 w-3.5 rounded bg-current" />
                  <span
                    className={`absolute h-3.5 w-0.5 rounded bg-current transition-transform duration-300 ${
                      isOpen ? "scale-y-0" : "scale-y-100"
                    }`}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-7 leading-relaxed text-midnight-ink/70">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
