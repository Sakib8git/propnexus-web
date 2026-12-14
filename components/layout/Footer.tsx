import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footer, legalNav, mainNav, site } from "@/content/site";
import { newsletterBlock } from "@/content/home";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialIcons";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { CookieSettingsButton } from "./CookieSettingsButton";

export function Footer() {
  const { contact } = site;
  return (
    <footer className="on-dark relative bg-ink-deep text-white/70">
      <div className="container-site">
        {/* Newsletter row */}
        <div
          aria-labelledby="newsletter-title"
          role="region"
          className="grid items-center gap-8 border-b border-violet-glow/30 py-14 lg:grid-cols-2 lg:gap-16"
        >
          <div>
            <h2
              id="newsletter-title"
              className="font-display text-2xl font-extrabold text-white uppercase sm:text-3xl"
            >
              {newsletterBlock.title}
            </h2>
            <p className="mt-2 max-w-md text-violet-glow">{newsletterBlock.text}</p>
          </div>
          <NewsletterForm />
        </div>

        {/* Nav + contact */}
        <div className="grid gap-12 py-14 lg:grid-cols-[1fr_auto]">
          <div>
            <Logo variant="white" height={36} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">{footer.blurb}</p>
            <nav aria-label="Footer" className="mt-8">
              <ul className="flex flex-wrap gap-x-8 gap-y-3">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[15px] font-medium text-white transition-colors hover:text-violet-glow"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="space-y-4 text-sm lg:min-w-[300px]">
            <a
              href={contact.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-3 text-white hover:text-violet-glow"
            >
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0" />
              <span>
                {contact.address.street}, {contact.address.city}
                <br />
                {contact.address.country}
              </span>
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="flex gap-3 text-white hover:text-violet-glow"
            >
              <Mail aria-hidden className="mt-0.5 size-4 shrink-0" />
              {contact.email}
            </a>
            <a href={contact.phoneHref} className="flex gap-3 text-white hover:text-violet-glow">
              <Phone aria-hidden className="mt-0.5 size-4 shrink-0" />
              {contact.phone}
            </a>
            <SocialLinks
              className="gap-2! pt-2"
              itemClassName="text-white ring-1 ring-violet-glow/60 hover:bg-signal-violet hover:ring-signal-violet"
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-xs md:flex-row md:items-center md:justify-between">
          <p>{footer.copyright}</p>
          <p className="font-display text-sm font-semibold text-white/80">{footer.signOff}</p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 font-semibold tracking-wide uppercase">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white hover:text-violet-glow">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton label={footer.cookieSettingsLabel} />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
