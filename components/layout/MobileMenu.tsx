"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Mail, Phone, X } from "lucide-react";
import { headerCta, mainNav, site } from "@/content/site";
import { services } from "@/content/services";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialIcons";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

type Props = { open: boolean; onClose: () => void; isActive: (href: string) => boolean };

export function MobileMenu({ open, onClose, isActive }: Props) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const [servicesOpen, setServicesOpen] = useState(false);

  // Lock scroll, close on Escape, trap focus inside the dialog
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const opener = document.activeElement as HTMLElement | null;
    panelRef.current?.querySelector<HTMLElement>("button")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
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

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="on-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-deep-nexus text-white lg:hidden"
        >
          <div className="container-site flex h-[76px] shrink-0 items-center justify-between">
            <Logo variant="white" height={30} />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/25 hover:bg-white/10"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>

          <nav aria-label="Mobile" className="container-site flex-1 pt-6 pb-10">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {mainNav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, duration: 0.4 }}
                >
                  {item.mega ? (
                    <>
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={onClose}
                          aria-current={isActive(item.href) ? "page" : undefined}
                          className="flex-1 py-4 font-display text-2xl font-bold"
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setServicesOpen((o) => !o)}
                          aria-expanded={servicesOpen}
                          aria-controls="mobile-services"
                          aria-label={`${servicesOpen ? "Hide" : "Show"} services`}
                          className="inline-flex size-11 items-center justify-center rounded-full hover:bg-white/10"
                        >
                          <ChevronDown
                            aria-hidden
                            className={`size-5 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                          />
                        </button>
                      </div>
                      <AnimatePresence initial={false}>
                        {servicesOpen && (
                          <motion.ul
                            id="mobile-services"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            {services.map((s) => (
                              <li key={s.slug}>
                                <Link
                                  href={`/services/${s.slug}`}
                                  onClick={onClose}
                                  className="flex items-center gap-3 py-2.5 text-white/80 hover:text-white"
                                >
                                  <ServiceIcon
                                    icon={s.icon}
                                    className="size-4 text-soft-lavender"
                                  />
                                  {s.title}
                                </Link>
                              </li>
                            ))}
                            <li className="h-3" aria-hidden />
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`block py-4 font-display text-2xl font-bold ${
                        isActive(item.href) ? "text-white" : "text-white/85"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </motion.li>
              ))}
            </ul>

            <ButtonLink href={headerCta.href} onClick={onClose} arrow className="mt-8 w-full">
              {headerCta.label}
            </ButtonLink>

            <div className="mt-10 space-y-3 text-sm text-white/70">
              <a
                href={`mailto:${site.contact.email}`}
                className="flex items-center gap-3 hover:text-white"
              >
                <Mail aria-hidden className="size-4" /> {site.contact.email}
              </a>
              <a href={site.contact.phoneHref} className="flex items-center gap-3 hover:text-white">
                <Phone aria-hidden className="size-4" /> {site.contact.phone}
              </a>
            </div>
            <SocialLinks className="mt-6 -ml-2" />
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
