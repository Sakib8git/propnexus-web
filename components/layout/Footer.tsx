import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footer, legalNav, mainNav, site } from "@/content/site";
import { services } from "@/content/services";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialIcons";
import { NodePattern } from "@/components/graphics/NodePattern";
import { CookieSettingsButton } from "./CookieSettingsButton";

export function Footer() {
  const { contact } = site;
  return (
    <footer className="on-dark relative overflow-hidden bg-midnight-ink text-white/70">
      <NodePattern
        inView
        className="absolute -top-16 -right-40 w-[760px] opacity-[0.22] max-md:hidden"
      />

      <div className="container-site relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.1fr_1.1fr] lg:py-20">
        <div>
          <Logo variant="white" height={38} />
          <p className="mt-6 max-w-xs text-sm leading-relaxed">{footer.blurb}</p>
          <p className="mt-6 font-display text-sm font-semibold text-white">{footer.signOff}</p>
          <SocialLinks
            className="mt-5 -ml-2"
            itemClassName="text-white/60 hover:text-white hover:bg-white/10"
          />
        </div>

        <FooterCol title="Explore">
          {mainNav.map((item) => (
            <li key={item.href}>
              <FooterLink href={item.href}>{item.label}</FooterLink>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Services">
          {services.slice(0, 7).map((s) => (
            <li key={s.slug}>
              <FooterLink href={`/services/${s.slug}`}>{s.title}</FooterLink>
            </li>
          ))}
          <li>
            <FooterLink href="/services" className="text-soft-lavender">
              All services →
            </FooterLink>
          </li>
        </FooterCol>

        <FooterCol title="Contact">
          <li>
            <a
              href={contact.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-3 text-sm leading-relaxed hover:text-white"
            >
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-soft-lavender" />
              <span>
                {contact.address.street}
                <br />
                {contact.address.city}, {contact.address.country}
              </span>
            </a>
          </li>
          <li>
            <a href={`mailto:${contact.email}`} className="flex gap-3 text-sm hover:text-white">
              <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-soft-lavender" />
              {contact.email}
            </a>
          </li>
          <li>
            <a href={contact.phoneHref} className="flex gap-3 text-sm hover:text-white">
              <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-soft-lavender" />
              {contact.phone}
            </a>
          </li>
        </FooterCol>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-site flex flex-col gap-4 py-6 text-xs md:flex-row md:items-center md:justify-between">
          <p>{footer.copyright}</p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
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

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xs font-semibold tracking-eyebrow text-white uppercase">{title}</h2>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`text-sm transition-colors hover:text-white ${className}`}>
      {children}
    </Link>
  );
}
