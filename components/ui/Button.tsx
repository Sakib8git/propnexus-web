import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "outline" | "outline-light";

const base =
  "group inline-flex shrink-0 items-center whitespace-nowrap justify-center gap-2 rounded-full px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ease-calm disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  solid: "bg-signal-violet text-white hover:bg-violet-hover",
  // For light backgrounds
  outline:
    "border border-nexus-purple/40 text-nexus-purple hover:border-signal-violet hover:bg-signal-violet hover:text-white",
  // For dark / photo backgrounds
  "outline-light": "border border-white/40 text-white hover:border-white hover:bg-white/10",
};

type CommonProps = {
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

function Inner({ children, arrow }: { children: ReactNode; arrow?: boolean }) {
  return (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-300 ease-calm group-hover:translate-x-1"
        />
      )}
    </>
  );
}

export function ButtonLink({
  href,
  variant = "solid",
  arrow = false,
  className = "",
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      <Inner arrow={arrow}>{children}</Inner>
    </Link>
  );
}

export function Button({
  variant = "solid",
  arrow = false,
  className = "",
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      <Inner arrow={arrow}>{children}</Inner>
    </button>
  );
}
