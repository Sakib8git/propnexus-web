"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Mail, Menu, Phone } from "lucide-react";
import { headerCta, mainNav, site } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialIcons";
import { MegaMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaWrapRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
  }

  // Escape closes the mega menu and returns focus to its trigger
  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        megaWrapRef.current?.querySelector<HTMLButtonElement>("button[aria-controls]")?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const closeMegaSoon = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 160);
  };

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const solid = scrolled || megaOpen;

  return (
    <>
      <header className="on-dark fixed inset-x-0 top-0 z-50">
        {/* Slim top bar: collapses once the page scrolls */}
        <div
          className={`hidden overflow-hidden bg-midnight-ink text-white/70 transition-[max-height,opacity] duration-500 ease-calm md:block ${
            scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
          }`}
        >
          <div className="container-site flex h-10 items-center justify-between text-xs">
            <div className="flex items-center gap-6">
              <a
                href={`mailto:${site.contact.email}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Mail aria-hidden className="size-3.5" />
                {site.contact.email}
              </a>
              <a href={site.contact.phoneHref} className="flex items-center gap-2 hover:text-white">
                <Phone aria-hidden className="size-3.5" />
                {site.contact.phone}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] tracking-eyebrow text-white/50 uppercase">
                Follow us
              </span>
              <SocialLinks size="size-3.5" itemClassName="size-7! text-white/60 hover:text-white" />
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div
          className={`relative transition-colors duration-500 ease-calm ${
            solid
              ? "border-b border-white/10 bg-midnight-ink/85 backdrop-blur-xl"
              : "border-b border-transparent bg-transparent"
          }`}
        >
          <div className="container-site flex h-[76px] items-center justify-between gap-6 lg:h-[84px]">
            <Logo variant="white" height={34} preload />

            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {mainNav.map((item) =>
                  item.mega ? (
                    <li
                      key={item.href}
                      ref={megaWrapRef}
                      onMouseEnter={openMega}
                      onMouseLeave={closeMegaSoon}
                      className="flex items-center"
                    >
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={navLinkClass(isActive(item.href))}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={megaOpen}
                        aria-controls="mega-services"
                        aria-label={`${megaOpen ? "Hide" : "Show"} services menu`}
                        onClick={() => setMegaOpen((o) => !o)}
                        className="-ml-2 inline-flex size-8 items-center justify-center rounded-full text-white/80 hover:text-white"
                      >
                        <ChevronDown
                          aria-hidden
                          className={`size-4 transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                    </li>
                  ) : (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={navLinkClass(isActive(item.href))}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <div className="hidden sm:block">
                <ButtonLink href={headerCta.href} className="px-5! py-3!">
                  {headerCta.label}
                </ButtonLink>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label="Open menu"
                className="inline-flex size-11 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/10 lg:hidden"
              >
                <Menu aria-hidden className="size-5" />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {megaOpen && (
              <motion.div
                id="mega-services"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={openMega}
                onMouseLeave={closeMegaSoon}
                className="absolute inset-x-0 top-full hidden lg:block"
              >
                <MegaMenu onNavigate={() => setMegaOpen(false)} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={closeMobile} isActive={isActive} />
    </>
  );
}

function navLinkClass(active: boolean) {
  return `relative inline-flex px-3 py-2 text-[14px] font-medium transition-colors after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:origin-left after:bg-signal-violet after:transition-transform after:duration-300 ${
    active
      ? "text-white after:scale-x-100"
      : "text-white/75 hover:text-white after:scale-x-0 hover:after:scale-x-100"
  }`;
}
