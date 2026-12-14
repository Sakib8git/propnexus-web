"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { headerCta } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialIcons";
import { SiteMenu } from "./SiteMenu";

/**
 * Cinematic header: socials left, logo centred, CTA + menu button right.
 * The menu button opens a full-screen menu with every page and service.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on route change
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <header
        className={`on-dark fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-ink-deep/80 backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-ink-deep/70 to-transparent"
        }`}
      >
        <div className="grid h-[72px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-8 lg:h-[84px] lg:px-10">
          {/* Left: menu button on mobile, "Follow us" on desktop */}
          <div className="flex items-center">
            <MenuButton open={open} onClick={() => setOpen(true)} className="lg:hidden" />
            <div className="hidden items-center gap-3 lg:flex">
              <span className="text-sm font-semibold text-white">Follow us</span>
              <SocialLinks
                size="size-3.5"
                itemClassName="size-8! text-white/60 hover:text-white hover:bg-white/10"
              />
            </div>
          </div>

          <Logo
            variant="white"
            height={32}
            preload
            className="justify-self-center max-sm:[&_img]:w-[108px]!"
          />

          <div className="flex items-center justify-end gap-4 pl-2">
            <ButtonLink
              href={headerCta.href}
              className="px-3! py-2! text-[10px]! tracking-[0.06em]! sm:px-5! sm:py-2.5! sm:text-xs! sm:tracking-[0.12em]!"
            >
              {headerCta.label}
            </ButtonLink>
            <MenuButton open={open} onClick={() => setOpen(true)} className="hidden lg:flex" />
          </div>
        </div>
      </header>

      <SiteMenu open={open} onClose={close} pathname={pathname} />
    </>
  );
}

function MenuButton({
  open,
  onClick,
  className = "",
}: {
  open: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls="site-menu"
      aria-label="Open menu"
      className={`group flex size-11 flex-col items-center justify-center gap-[7px] rounded-full ${className}`}
    >
      <span className="h-[2.5px] w-7 rounded bg-white transition-all group-hover:w-5" />
      <span className="h-[2.5px] w-7 rounded bg-white" />
      <span className="h-[2.5px] w-7 rounded bg-white transition-all group-hover:w-5" />
    </button>
  );
}
