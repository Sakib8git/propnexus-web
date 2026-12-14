"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ChevronRight } from "lucide-react";
import type { ServiceCard } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";

/**
 * One full-width image card. Cards are sticky, so each new card slides over the last;
 * the covered card scales back and dims slightly, giving a stacked-deck effect.
 */
export function StackCard({
  card,
  cta,
  index,
  total,
}: {
  card: ServiceCard;
  cta: string;
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  // Progress from "card reaches its sticky spot" to "card has been scrolled past"
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const isLast = index === total - 1;
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce || isLast ? 1 : 0.92]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, reduce || isLast ? 0 : 0.55]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "10%"]);

  return (
    <li
      ref={ref}
      className="sticky mb-6 h-[78svh] max-h-[760px] min-h-[480px] last:mb-0"
      style={{ top: `calc(96px + ${index * 14}px)` }}
    >
      <motion.article
        style={{ scale }}
        className="glow-frame relative h-full origin-top overflow-hidden rounded-[22px] bg-midnight-ink"
      >
        <motion.div style={{ y: imgY }} className="absolute inset-x-0 -inset-y-[6%]">
          <Image
            src={card.image.src}
            alt={card.image.alt}
            fill
            sizes="(min-width: 1440px) 1440px, 100vw"
            className="object-cover"
          />
        </motion.div>
        {/* Readability: darken from bottom-left where the copy sits */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(20deg,rgba(13,10,36,0.95)_0%,rgba(13,10,36,0.6)_35%,rgba(13,10,36,0.05)_70%)]"
        />
        <motion.div
          aria-hidden
          style={{ opacity: dim }}
          className="pointer-events-none absolute inset-0 bg-ink-deep"
        />

        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-14">
          <span className="text-xs font-semibold tracking-eyebrow text-violet-glow">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <h3 className="mt-3 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {card.title}
          </h3>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/80 sm:text-base">
            {card.text}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={`/services/${card.slug}`}
              className="inline-flex items-center rounded-full border border-violet-glow/70 px-5 py-3 text-[12px] font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:border-white hover:bg-white/10"
            >
              Learn more<span className="sr-only"> about {card.title}</span>
            </Link>
            <ButtonLink href="/contact" className="py-3!">
              <span className="flex items-center gap-1.5">
                {cta}
                <ChevronRight aria-hidden className="size-4" />
              </span>
            </ButtonLink>
          </div>
        </div>
      </motion.article>
    </li>
  );
}
