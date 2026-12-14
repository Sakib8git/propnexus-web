import type { ReactNode } from "react";

/** Small uppercase, letter-spaced label above section titles, e.g. "01 / SERVICES". */
export function Eyebrow({
  children,
  index,
  tone = "violet",
  className = "",
}: {
  children: ReactNode;
  /** Optional section number, rendered as "01 / ". */
  index?: number;
  tone?: "violet" | "light";
  className?: string;
}) {
  const color = tone === "light" ? "text-soft-lavender" : "text-signal-violet";
  return (
    <p className={`text-xs font-semibold tracking-eyebrow uppercase ${color} ${className}`}>
      {index !== undefined && <span>{String(index).padStart(2, "0")} / </span>}
      {children}
    </p>
  );
}
