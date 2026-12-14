# PropNexus Global website

Marketing website for PropNexus Global, a property-focused performance marketing and lead-generation agency in the UAE. Custom-coded, no CMS or page builder.

**Status:** the homepage is complete, in a dark, cinematic layout modelled on the reference site's structure: full-screen hero, intro, two blocks of full-width service cards that stack on scroll, process + stats, portfolio, testimonials, contact form with a wave banner, FAQ, and a footer with newsletter sign-up. The header opens a full-screen menu; a cookie consent banner and WhatsApp button are site-wide. Inner pages (About, Services, Portfolio, Blog, Careers, Contact, legal) come next, so links to them return 404 for now.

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

Create `.env.local` (never commit it) or set these in Vercel:

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | API key from resend.com, used to email form submissions |
| `CONTACT_TO_EMAIL` | Inbox that receives contact enquiries and newsletter sign-ups |
| `CONTACT_FROM_EMAIL` | Verified sender, e.g. `PropNexus Website <web@propnexusglobal.com>` |

In development, if these are missing, submissions are logged to the terminal instead of emailed, so the forms can be tested. In production, missing variables make the form show an error (so leads are never silently dropped). To use SMTP instead of Resend, replace `sendEmail()` in `lib/mailer.ts`.

The newsletter provider (Mailchimp, Brevo, etc.) is still to be chosen; see the TODO in `app/api/newsletter/route.ts`.

## Editing content

All copy lives in `content/`, not inside components:

| File | Holds |
|---|---|
| `content/site.ts` | Company name, taglines, contact details, social links, main nav, footer text |
| `content/services.ts` | The service list. Nav mega menu, footer and service pages all read from it. Add or remove a service by adding or removing one object |
| `content/home.ts` | All homepage copy: hero, branding rows, performance cards, process + stats, portfolio, testimonials, contact form, newsletter |
| `content/faqs.ts` | FAQ questions and answers (also output as FAQPage structured data) |

Replace anything listed in `PLACEHOLDERS.md` with real client data.

## Brand rules in code

- Colours: `deep-nexus`, `nexus-purple`, `signal-violet`, `soft-lavender`, `cloud-white`, `midnight-ink` (exact hex from the brand guide). Use them as Tailwind classes, e.g. `bg-deep-nexus`, `text-signal-violet`.
- `violet-glow` (#A68BFA) is a lighter tint of Signal Violet, used **only** for highlighted words on dark backgrounds, because Signal Violet on Midnight Ink is 2.3:1 contrast (fails WCAG). Buttons always use the exact Signal Violet.
- Logo: `components/ui/Logo.tsx`. White logo on dark/photo backgrounds, purple on light. Never stretched (width follows the 2048×453 ratio), never boxed.
- Connected-node motif: `components/graphics/NodePattern.tsx` (decorative SVG, lines draw in, nodes pulse). Keep it away from headlines and the logo.
- Cards: `.card-brand` gives the 14px radius and thin violet top border from the guide's Mission/Vision cards.
- `ink-deep` (#0D0A24) is a deeper shade of Midnight Ink used as the page background for the dark layout. Note: the brand guide suggests 60% light neutrals; this homepage is intentionally dark to match the reference site, as requested.
- Motion respects `prefers-reduced-motion`.

## Project structure

```
app/                 routes, layout, global styles
app/api/             contact and newsletter route handlers
components/
  forms/             ContactForm, CountryCodeSelect, NewsletterForm
  graphics/          NodePattern, WaveBanner
  layout/            Header, SiteMenu (full-screen), Footer, CookieBanner, WhatsAppButton
  sections/          homepage sections, in page order
  ui/                Button, Logo, Eyebrow, SectionHeading, Reveal, Counter, icons
content/             editable copy and data
lib/                 schemas (zod, shared by forms and API), countries, mailer, SEO helpers
public/assets/       logos, hero image, placeholders/ (generated stand-in artwork)
```

## Deploying (Vercel)

1. Push the repo to GitHub/GitLab and import it in Vercel (framework preset: Next.js, defaults are fine).
2. Add the environment variables above once the contact form is wired up.
3. Point the domain's DNS to Vercel and set it as the production domain. Update `site.url` in `content/site.ts` to match.
