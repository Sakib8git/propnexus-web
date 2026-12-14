import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

type LogoProps = {
  /** "white" on dark or photo backgrounds, "purple" on light backgrounds. */
  variant: "white" | "purple";
  className?: string;
  /** Rendered height in px; width follows the artwork ratio (never stretched). */
  height?: number;
  preload?: boolean;
};

// Master artwork is 2048 x 453 (transparent PNG). Keep the ratio intact.
const RATIO = 2048 / 453;

export function Logo({ variant, className, height = 36, preload = false }: LogoProps) {
  const width = Math.round(height * RATIO);
  return (
    <Link
      href="/"
      aria-label={`${site.name}, home`}
      // Clear space: padding roughly equal to the "GLOBAL" descriptor height
      className={`inline-flex shrink-0 items-center py-1 ${className ?? ""}`}
    >
      <Image
        src={`/assets/propnexus-logo-${variant}.png`}
        alt={site.name}
        width={width}
        height={height}
        preload={preload}
        sizes={`${width}px`}
        style={{ width, height: "auto" }}
      />
    </Link>
  );
}
