"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Mail, MapPin, Phone, X } from "lucide-react";
import { headerCta, mainNav, site } from "@/content/site";
import { services } from "@/content/services";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialIcons";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { NodePattern } from "@/components/graphics/NodePattern";

type Props = { open: boolean; onClose: () => void; pathname: string };

/** Full-screen menu (desktop and mobile): pages left, services with icons right. */
export function SiteMenu({ open, onClose, pathname }: Props) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  // Lock scroll, close on Escape, keep focus inside
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const opener = document.activeElement as HTMLElement | null;
    requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>("button")?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      const f = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [open, onClose]);

  const item = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="site-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
          exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="on-dark fixed inset-0 z-[60] overflow-y-auto bg-ink-deep text-white"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 -right-40 size-[620px] rounded-full bg-signal-violet/25 blur-[160px]"
          />
          <NodePattern className="pointer-events-none absolute right-0 bottom-0 w-[900px] opacity-20 max-lg:hidden" />

          <div className="relative grid h-[72px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-8 lg:h-[84px] lg:px-10">
            <span />
            <Logo variant="white" height={32} className="justify-self-center" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex size-11 items-center justify-center justify-self-end rounded-full border border-white/25 hover:bg-white/10"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>

          <div className="container-site relative grid gap-14 pt-10 pb-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:pt-16">
            <nav aria-label="Main">
              <ul>
                {mainNav.map((n, i) => (
                  <motion.li key={n.href} {...item(i)}>
                    <Link
                      href={n.href}
                      onClick={onClose}
                      aria-current={isActive(n.href) ? "page" : undefined}
                      className={`group flex items-baseline gap-5 py-2 font-display text-4xl font-bold uppercase transition-colors sm:text-5xl lg:text-6xl ${
                        isActive(n.href) ? "text-violet-glow" : "text-white hover:text-violet-glow"
                      }`}
                    >
                      <span className="w-8 text-xs font-semibold tracking-eyebrow text-white/40">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="transition-transform duration-500 group-hover:translate-x-2">
                        {n.label}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div {...item(mainNav.length)} className="mt-10">
                <ButtonLink href={headerCta.href} onClick={onClose} arrow>
                  {headerCta.label}
                </ButtonLink>
              </motion.div>
            </nav>

            <div>
              <motion.p
                {...item(1)}
                className="text-xs font-semibold tracking-eyebrow text-white/50 uppercase"
              >
                Services
              </motion.p>
              <ul className="mt-6 grid gap-1 sm:grid-cols-2">
                {services.map((s, i) => (
                  <motion.li key={s.slug} {...item(2 + i * 0.5)}>
                    <Link
                      href={`/services/${s.slug}`}
                      onClick={onClose}
                      className="group flex items-center gap-3 rounded-xl p-3 text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/5 text-violet-glow ring-1 ring-white/10 transition-colors group-hover:bg-signal-violet group-hover:text-white">
                        <ServiceIcon icon={s.icon} className="size-[18px]" />
                      </span>
                      <span className="text-[15px] font-medium">{s.title}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                {...item(8)}
                className="mt-12 grid gap-4 border-t border-white/10 pt-8 text-sm text-white/70 sm:grid-cols-2"
              >
                <a
                  href={site.contact.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 hover:text-white"
                >
                  <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-violet-glow" />
                  <span>
                    {site.contact.address.street}, {site.contact.address.city}
                  </span>
                </a>
                <div className="space-y-3">
                  <a href={`mailto:${site.contact.email}`} className="flex gap-3 hover:text-white">
                    <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-violet-glow" />
                    {site.contact.email}
                  </a>
                  <a href={site.contact.phoneHref} className="flex gap-3 hover:text-white">
                    <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-violet-glow" />
                    {site.contact.phone}
                  </a>
                </div>
                <SocialLinks
                  className="-ml-2 sm:col-span-2"
                  itemClassName="text-white/70 hover:text-white ring-1 ring-white/20 hover:ring-violet-glow"
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
