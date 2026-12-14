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

## Homepage copy (`content/home.ts`, `content/faqs.ts`)

All homepage copy was written from the brand guide and needs client approval. These items are **invented and must be replaced**, not just approved:

| Item | Where | Notes |
|---|---|---|
| Stats: 120+ campaigns, 45k+ leads, 38% lower CPL, 12 markets | `processBlock.stats` | Must be real, verifiable figures. A visible note on the page says they are placeholders; remove `statsNote` once replaced |
| Portfolio: 6 project titles, locations and categories | `portfolioBlock.projects` | Replace with real case studies (with client permission) |
| Portfolio result line "Project result placeholder" | `portfolioBlock.projects[].result` | One measurable result per project |
| Testimonials: 3 quotes, "Client name", roles | `testimonialsBlock.items` | Real, approved quotes only |
| Client logos: 6 "Client logo" tiles | `testimonialsBlock.logos` | Swap to logo images (transparent PNG/SVG) with permission; the tile component will need an `<Image>` |
| Contact promises: reply within one working day, free campaign review, no lock-in | `contactBlock.intro`, `contactBlock.points` | Confirm these are real commitments |
| FAQ answers (8) | `content/faqs.ts` | Client to check every claim, e.g. launch timelines |
| Hero supporting paragraph and process line | `hero.text`, `hero.highlights` | Client to approve |
| Service one-liners (11 services) | `content/services.ts` → `short` | Service list itself still to be confirmed in the client meeting |
| Footer blurb | `content/site.ts` → `footer.blurb` | Client to approve |
| Mega menu card line "One partner for every stage of property growth." | `components/layout/MegaMenu.tsx` | Move to content when the Services page is built |

## Images

All files in `public/assets/placeholders/` are generated stand-in artwork (stylised night architecture in the brand palette). Replace each with real photography or renders, same 4:3 ratio, about 1600×1200 px.

| File | Used for |
|---|---|
| `placeholder-branding.jpg` | Branding row: Branding |
| `placeholder-cgi-animation.jpg` | Branding row: CGI & Animation |
| `placeholder-out-of-home.jpg` | Branding row: Out-of-Home |
| `placeholder-event-marketing.jpg` | Branding row: Event Marketing |
| `placeholder-real-estate-pr.jpg` | Branding row: Real Estate PR |
| `placeholder-project-1.jpg` … `placeholder-project-6.jpg` | Portfolio cards (shown at 4:5, centre-cropped) |

Other image items:

| Item | Current | Notes |
|---|---|---|
| Hero background | `public/assets/hero-city-night.jpg` (client supplied) | Optionally replace with a background video + this image as poster |
| Favicon / app icon | Default Next.js `app/favicon.ico` | Needs an approved icon-only PropNexus mark (brand guide p.7: don't shrink the full wordmark) |
| Open Graph image | Uses the hero image | A 1200×630 branded OG image would be better |

## Integrations

| Item | Notes |
|---|---|
| Contact form email delivery | Needs `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (see README). Without them, production submissions show an error |
| Newsletter provider | Not chosen yet. Sign-ups are currently emailed to `CONTACT_TO_EMAIL`. See `app/api/newsletter/route.ts` |
