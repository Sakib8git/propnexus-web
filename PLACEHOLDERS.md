# Placeholders to replace with real client data

Keep this list updated. Everything here is currently filler and must be confirmed or replaced before launch.

## Contact & business details (`content/site.ts`)

| Item | Current value | Notes |
|---|---|---|
| Production domain | `https://propnexusglobal.com` | Used for canonical URLs, sitemap, JSON-LD |
| Email | `hello@propnexusglobal.com` | Taken from the brand guide mockups; confirm it is live |
| Phone | `+971 00 000 0000` | Also update `phoneHref` |
| WhatsApp number | `971000000000` | Digits only, used by the floating WhatsApp button |
| Office address | `Office 000, Business Bay, Dubai` | Also used in LocalBusiness JSON-LD |
| Google Maps link | Generic Business Bay search | Replace with the office pin |
| Instagram / LinkedIn / Facebook / YouTube URLs | Platform home pages | Replace with the real profile URLs |

## Copy

| Item | Where | Notes |
|---|---|---|
| Hero supporting paragraph | `content/home.ts` → `hero.text` | Written from the brand guide; client to approve |
| Hero process line (Strategy / Targeting / Campaigns / Results) | `content/home.ts` → `hero.highlights` | From the guide's campaign mockup |
| Footer blurb | `content/site.ts` → `footer.blurb` | Client to approve |
| Service one-liners (11 services) | `content/services.ts` → `short` | Service list itself still to be confirmed in the client meeting |
| Mega menu card line "One partner for every stage of property growth." | `components/layout/MegaMenu.tsx` | Move to content when the Services page is built |

## Images

| Item | Current | Notes |
|---|---|---|
| Hero background | `public/assets/hero-city-night.jpg` (client supplied) | Optionally replace with a background video + this image as poster |
| Favicon / app icon | Default Next.js `app/favicon.ico` | Needs an approved icon-only PropNexus mark (brand guide p.7: don't shrink the full wordmark) |
| Open Graph image | Uses the hero image | A 1200×630 branded OG image would be better |

## Still to come (later steps)

Stats numbers, portfolio projects, testimonials, client logos and blog posts will be added here as those sections are built.
