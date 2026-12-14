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
| Intro paragraph and headline under the hero | `intro` | Client to approve |
| Cookie banner text | `content/site.ts` → `cookieBanner` | Must match the final Privacy Policy and the tools actually used |

## Images

All files in `public/assets/placeholders/` are generated stand-in artwork (stylised night scenes in the brand palette). The cinematic layout depends on strong photography, so replacing these with real photos or renders is the single biggest visual upgrade. Keep the same file names and it just works.

Service cards (full-width, shown at about 16:9; supply 1920×1080 or larger, subject in the upper/right part since copy sits bottom-left):

| File | Card |
|---|---|
| `placeholder-branding.jpg` | Brand Identity Development |
| `placeholder-real-estate-pr.jpg` | Real Estate PR |
| `placeholder-event-marketing.jpg` | Event Marketing |
| `placeholder-cgi-animation.jpg` | CGI & Animation |
| `placeholder-out-of-home.jpg` | Out-of-Home Advertising |
| `placeholder-social-media.jpg` | Social Media Marketing |
| `placeholder-performance-marketing.jpg` | Performance Marketing |
| `placeholder-lead-generation.jpg` | Lead Generation |
| `placeholder-paid-media.jpg` | Paid Media Advertising |
| `placeholder-seo.jpg` | Real Estate SEO / AI SEO |
| `placeholder-ai-marketing.jpg` | AI Marketing |

Portfolio cards (4:5, supply 1200×1500): `placeholder-project-1.jpg` … `placeholder-project-6.jpg`.

Tip for a consistent look: grade every photo the same way (deep navy shadows, restrained violet highlights), as the brand guide's image direction asks.

Other image items:

| Item | Current | Notes |
|---|---|---|
| Hero background | `public/assets/hero-city-night.jpg` (client supplied) | The reference site uses a background video here. A 10–20 s muted loop of the skyline (MP4/WebM, under ~4 MB) can be added with this image as its poster |
| Favicon / app icon | Default Next.js `app/favicon.ico` | Needs an approved icon-only PropNexus mark (brand guide p.7: don't shrink the full wordmark) |
| Open Graph image | Uses the hero image | A 1200×630 branded OG image would be better |

## Integrations

| Item | Notes |
|---|---|
| Contact form email delivery | Needs `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (see README). Without them, production submissions show an error |
| Newsletter provider | Not chosen yet. Sign-ups are currently emailed to `CONTACT_TO_EMAIL`. See `app/api/newsletter/route.ts` |
