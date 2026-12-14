import type { Heading } from "@/content/home";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

/**
 * Eyebrow ("01 / SERVICES") + sentence-case H2 with one highlighted phrase + optional intro.
 * tone="dark" for deep-nexus / midnight-ink sections.
 */
export function SectionHeading({
  heading,
  index,
  id,
  tone = "light",
  align = "left",
  className = "",
  children,
}: {
  heading: Heading;
  index?: number;
  id?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
  children?: React.ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <Eyebrow index={index} tone={dark ? "light" : "violet"}>
        {heading.eyebrow}
      </Eyebrow>
      <h2
        id={id}
        className={`mt-4 text-[2rem] leading-[1.1] font-bold tracking-[-0.02em] sm:text-[2.6rem] lg:text-[3.1rem] ${
          dark ? "text-white" : "text-midnight-ink"
        }`}
      >
        {heading.lead}
        {heading.highlight && (
          <>
            {" "}
            <span className={dark ? "text-violet-glow" : "text-signal-violet"}>
              {heading.highlight}
            </span>
          </>
        )}
      </h2>
      {heading.intro && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            dark ? "text-white/70" : "text-midnight-ink/70"
          } ${align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {heading.intro}
        </p>
      )}
      {children}
    </Reveal>
  );
}
