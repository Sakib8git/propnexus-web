import type { SocialIcon } from "@/content/site";
import { site } from "@/content/site";

// Simple hand-drawn brand glyphs (lucide no longer ships brand icons).
const paths: Record<SocialIcon, React.ReactNode> = {
  instagram: (
    <>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
    </>
  ),
  linkedin: (
    <path
      fill="currentColor"
      d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.6h.05c.53-1 1.83-1.95 3.77-1.95 4.03 0 4.78 2.55 4.78 5.87v5.48h-4v-4.86c0-1.16-.02-2.65-1.7-2.65-1.7 0-1.95 1.3-1.95 2.56v4.95h-4v-11Z"
    />
  ),
  facebook: (
    <path
      fill="currentColor"
      d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.87.25-1.46 1.5-1.46h1.6V4.36A21 21 0 0 0 14.27 4.2c-2.3 0-3.87 1.4-3.87 3.97v2.23H7.8v3H10.4V21h3.1Z"
    />
  ),
  youtube: (
    <path
      fill="currentColor"
      d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.73 19 12 19 12 19s6.27 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z"
    />
  ),
};

export function SocialGlyph({
  icon,
  className = "size-4",
}: {
  icon: SocialIcon;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      {paths[icon]}
    </svg>
  );
}

export function SocialLinks({
  className = "",
  itemClassName = "text-white/70 hover:text-white",
  size = "size-4",
}: {
  className?: string;
  itemClassName?: string;
  size?: string;
}) {
  return (
    <ul className={`flex items-center gap-1 ${className}`}>
      {site.socials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.name} on ${s.label} (opens in a new tab)`}
            className={`inline-flex size-9 items-center justify-center rounded-full transition-colors ${itemClassName}`}
          >
            <SocialGlyph icon={s.icon} className={size} />
          </a>
        </li>
      ))}
    </ul>
  );
}
