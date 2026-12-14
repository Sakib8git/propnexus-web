"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { hero } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { NodePattern } from "@/components/graphics/NodePattern";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Subtle parallax: background drifts slower than the page, copy fades as you leave
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  // Copy entrance uses the CSS .reveal-up class (globals.css), so it shows before hydration.

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex min-h-svh items-center overflow-hidden bg-midnight-ink text-white"
    >
      {/* Background image with parallax */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-20 scale-110">
        <Image
          src={hero.image.src}
          alt=""
          fill
          preload
          fetchPriority="high"
          quality={85}
          sizes="100vw"
          className="object-cover object-[70%_center]"
        />
      </motion.div>

      {/* Dark gradient overlay: keeps the copy side quiet and high-contrast */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(23,18,56,0.96)_0%,rgba(23,18,56,0.82)_38%,rgba(34,0,94,0.35)_70%,rgba(34,0,94,0.2)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-midnight-ink to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-midnight-ink/80 to-transparent"
      />

      {/* Animated connected-node pattern, kept to the image side, away from the copy */}
      <NodePattern className="absolute top-[18%] right-[-8%] -z-10 w-[62vw] max-w-[900px] opacity-80 max-lg:top-[10%] max-lg:right-[-30%] max-lg:w-[110vw] max-lg:opacity-30" />

      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="container-site relative pt-36 pb-28 md:pt-44 lg:pb-32"
      >
        <div className="max-w-[46rem]">
          <p
            style={{ animationDelay: "0.1s" }}
            className="reveal-up flex items-center gap-3 text-xs font-semibold tracking-eyebrow text-soft-lavender uppercase"
          >
            <span aria-hidden className="relative flex size-2.5">
              <span className="absolute inset-0 rounded-full bg-signal-violet motion-safe:animate-ping" />
              <span className="relative size-2.5 rounded-full bg-signal-violet" />
            </span>
            {hero.eyebrow}
          </p>

          <h1
            id="hero-title"
            style={{ animationDelay: "0.22s" }}
            className="reveal-up mt-6 text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.02em] uppercase sm:text-6xl lg:text-[5.25rem]"
          >
            {hero.title.lead} <span className="text-violet-glow">{hero.title.highlight}</span>
          </h1>

          <p
            style={{ animationDelay: "0.36s" }}
            className="reveal-up mt-7 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            {hero.text}
          </p>

          <div
            style={{ animationDelay: "0.5s" }}
            className="reveal-up mt-10 flex flex-wrap items-center gap-4"
          >
            <ButtonLink href={hero.primaryCta.href} arrow>
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="outline-light">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>

          {/* Mini node line: Strategy → Targeting → Campaigns → Results */}
          <ol
            style={{ animationDelay: "0.66s" }}
            aria-label="How we work"
            className="reveal-up mt-14 flex max-w-lg items-center justify-between text-[11px] font-semibold tracking-[0.16em] text-white/60 uppercase sm:justify-start sm:text-xs"
          >
            {hero.highlights.map((h, i) => (
              <li key={h} className="flex items-center sm:flex-1 sm:last:flex-none">
                <span className="flex flex-col items-start gap-2">
                  <span
                    aria-hidden
                    className="size-2 rounded-full bg-signal-violet ring-4 ring-signal-violet/20"
                  />
                  {h}
                </span>
                {i < hero.highlights.length - 1 && (
                  <span aria-hidden className="mx-2 mb-5 hidden h-px flex-1 bg-white/20 sm:block" />
                )}
              </li>
            ))}
          </ol>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <div
        aria-hidden
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-eyebrow text-white/50 uppercase md:flex"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-white/20">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-white motion-safe:animate-[scroll-cue_1.8s_ease-in-out_infinite]" />
        </span>
      </div>
    </section>
  );
}
