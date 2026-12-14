"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { hero } from "@/content/home";
import { site } from "@/content/site";
import { NodePattern } from "@/components/graphics/NodePattern";

/**
 * Full-screen cinematic hero: slow zoom on the skyline, centred statement that reveals
 * word by word (CSS, so it shows before hydration), scroll cue at the bottom.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, reduce ? 1 : 0]);

  // Flatten the statement into words so each one can be staggered
  const words = [
    ...hero.lines.map((line) => ({ line, highlight: false })),
    { line: hero.highlight, highlight: true },
  ];
  let w = 0;

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex h-svh min-h-[600px] items-center justify-center overflow-hidden bg-ink-deep text-white"
    >
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-20">
        <div className="absolute inset-0 motion-safe:animate-[ken-burns_24s_ease-in-out_infinite_alternate]">
          <Image
            src={hero.image.src}
            alt=""
            fill
            preload
            fetchPriority="high"
            quality={85}
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </motion.div>

      {/* Cinematic grade: darken the centre for the statement, fade into the page below */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(13,10,36,0.78)_0%,rgba(13,10,36,0.45)_55%,rgba(13,10,36,0.25)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-ink-deep via-ink-deep/60 to-transparent"
      />
      <NodePattern className="absolute top-[12%] -right-[10%] -z-10 w-[55vw] max-w-[820px] opacity-50 max-md:hidden" />

      <motion.div style={{ y: textY, opacity: fade }} className="container-site text-center">
        <p className="reveal-up text-xs font-semibold tracking-eyebrow text-soft-lavender/90 uppercase sm:text-sm">
          {site.essence.replace(".", "")}
        </p>
        <h1
          id="hero-title"
          className="mt-6 text-[2.7rem] leading-[1] font-light tracking-[-0.03em] uppercase sm:text-7xl lg:text-[6.5rem]"
        >
          {words.map(({ line, highlight }, i) => (
            <span key={i} className="block">
              {line.split(" ").map((t, j) => {
                const delay = 0.35 + w++ * 0.12;
                return (
                  <span key={j}>
                    {j > 0 && " "}
                    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                      <span
                        className={`hero-word inline-block ${highlight ? "font-bold text-violet-glow" : ""}`}
                        style={{ animationDelay: `${delay}s` }}
                      >
                        {t}
                      </span>
                    </span>
                  </span>
                );
              })}
            </span>
          ))}
        </h1>
      </motion.div>

      <a
        href="#intro"
        aria-label="Scroll to content"
        className="absolute bottom-8 left-1/2 flex size-12 -translate-x-1/2 items-center justify-center rounded-full border border-violet-glow/60 text-violet-glow transition-colors hover:bg-signal-violet hover:text-white"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden
          className="size-5 motion-safe:animate-bounce"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m7 7 5 5 5-5M7 13l5 5 5-5" />
        </svg>
      </a>
    </section>
  );
}
