import type { Heading } from "@/content/home";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

/**
 * Section title in the cinematic style: small numbered eyebrow, then a bold uppercase
 * title with one phrase in violet (before or after the rest), then an optional intro.
 */
export function SectionHeading({
  heading,
  index,
  id,
  align = "center",
  className = "",
  children,
}: {
  heading: Heading;
  index?: number;
  id?: string;
  align?: "left" | "center";
  className?: string;
  children?: React.ReactNode;
}) {
  const hl = heading.highlight ? (
    <span className="text-violet-glow">{heading.highlight}</span>
  ) : null;
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : ""} max-w-4xl ${className}`}>
      <Eyebrow index={index} tone="light">
        {heading.eyebrow}
      </Eyebrow>
      <h2 id={id} className="title-display mt-4 text-white">
        {heading.highlightFirst ? (
          <>
            {hl} {heading.lead}
          </>
        ) : (
          <>
            {heading.lead} {hl}
          </>
        )}
      </h2>
      {heading.intro && (
        <p
          className={`mt-5 text-base leading-relaxed text-white/70 sm:text-lg ${
            align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {heading.intro}
        </p>
      )}
      {children}
    </Reveal>
  );
}
