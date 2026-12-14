# PropNexus Global website

Marketing website for PropNexus Global, a property-focused performance marketing and lead-generation agency in the UAE. Custom-coded, no CMS or page builder.

**Status:** step 1 of the build. Project setup, design tokens, fonts, assets, header (with Services mega menu and mobile menu), footer, WhatsApp button and the homepage hero are done. The remaining homepage sections and inner pages come next.

## Stack

- Next.js 16 (App Router, Turbopack, Cache Components) + TypeScript
- Tailwind CSS v4 (design tokens live in `app/globals.css` under `@theme`; v4 has no `tailwind.config`)
- Motion (`motion/react`, the current name of Framer Motion) for scroll and micro-interactions
- `next/font` (Plus Jakarta Sans for headlines, Inter for body), `next/image`
- lucide-react for service icons; zod for form validation (contact form step)

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build (must pass before deploying) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |
| `npm run format` / `format:check` | Prettier (with Tailwind class sorting) |

## Environment variables

None are needed yet. The contact form step will add, for example:

```
CONTACT_TO_EMAIL=
RESEND_API_KEY=        # or SMTP_* if the client prefers SMTP
```

## Editing content

All copy lives in `content/`, not inside components:

| File | Holds |
|---|---|
| `content/site.ts` | Company name, taglines, contact details, social links, main nav, footer text |
| `content/services.ts` | The service list. Nav mega menu, footer and service pages all read from it. Add or remove a service by adding or removing one object |
| `content/home.ts` | Homepage copy (hero for now) |

Replace anything listed in `PLACEHOLDERS.md` with real client data.

## Brand rules in code

- Colours: `deep-nexus`, `nexus-purple`, `signal-violet`, `soft-lavender`, `cloud-white`, `midnight-ink` (exact hex from the brand guide). Use them as Tailwind classes, e.g. `bg-deep-nexus`, `text-signal-violet`.
- `violet-glow` (#A68BFA) is a lighter tint of Signal Violet, used **only** for highlighted words on dark backgrounds, because Signal Violet on Midnight Ink is 2.3:1 contrast (fails WCAG). Buttons always use the exact Signal Violet.
- Logo: `components/ui/Logo.tsx`. White logo on dark/photo backgrounds, purple on light. Never stretched (width follows the 2048×453 ratio), never boxed.
- Connected-node motif: `components/graphics/NodePattern.tsx` (decorative SVG, lines draw in, nodes pulse). Keep it away from headlines and the logo.
- Cards: `.card-brand` gives the 14px radius and thin violet top border from the guide's Mission/Vision cards.
- Motion respects `prefers-reduced-motion`.

## Project structure

```
app/                 routes, layout, global styles
components/
  graphics/          NodePattern
  layout/            Header, MegaMenu, MobileMenu, Footer, WhatsAppButton
  sections/          homepage sections (Hero, ...)
  ui/                Button, Logo, Eyebrow, SocialIcons, ServiceIcon
content/             editable copy and data
lib/                 helpers (SEO / JSON-LD)
public/assets/       logos and images
```

## Deploying (Vercel)

1. Push the repo to GitHub/GitLab and import it in Vercel (framework preset: Next.js, defaults are fine).
2. Add the environment variables above once the contact form is wired up.
3. Point the domain's DNS to Vercel and set it as the production domain. Update `site.url` in `content/site.ts` to match.
