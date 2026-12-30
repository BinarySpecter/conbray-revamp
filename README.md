# Conbray — Creators × Brands

A ground-up revamp of [Conbray](https://conbray.com/), an India-based influencer marketing agency running influencer campaigns, creator programmes and live commerce for brands including HyugaLife, Gritzo, Flipkart, HealthKart, MuscleBlaze, MyProtein and PURPLE.

**Live site:** [https://conbray-revamp.vercel.app](https://conbray-revamp.vercel.app)  
**Repository:** [https://github.com/BinarySpecter/conbray-revamp](https://github.com/BinarySpecter/conbray-revamp)

---

## The idea

> **Creators × Brands. We make it click.**

The new site is built as an editorial **Campaign Desk**: a poster-grade typographic hero, real creator × brand match cards drawn from Conbray's own Instagram collabs, **five** distinct case files (HyugaLife, **Gritzo**, Mosaic Wellness, Flipkart, MuscleBlaze), a playable HyugaLife client-testimonial film paired with a Gritzo client message, an interactive services ledger, a gender-balanced six-cell verticals bento, five playable creator reels, a cobalt creator chapter, and a footer carrying the official Conbray lockup.

### Official brand logo

The supplied Conbray lockup (cream, charcoal wordmark, orange CO/AY blocks and the orange `creators X brands` bar) is used **as supplied**, with only empty surrounding padding trimmed. It renders in the header, footer (on a cream card against the dark footer), OG image and structured data. The site paper token is matched to the logo cream `#EFEBDA`, and favicons/apple icon use the original Conbray C-block marks. The earlier custom typographic wordmark and giant footer watermark were removed.

- Full design rationale and system: [`docs/DESIGN.md`](docs/DESIGN.md)
- Research, content audit, copy deck and references: [`research/`](research)

---

## Stack

- **Next.js 16.5** (App Router, fully static output)
- **React 19.3**
- **Tailwind CSS v4** + a small token/component layer in `app/globals.css`
- **Motion** (`motion/react`) for the hero match-card swaps, service panel state, scroll-linked process thread and reduced-motion handling. Hero load choreography, marquee and hover states are CSS
- **Phosphor Icons** (`@phosphor-icons/react`)
- **next/font** self-hosting Bricolage Grotesque, Manrope and DM Mono
- TypeScript 5.9

No analytics, cookies, database, or page-load third-party iframes.

### Video

All six videos are self-hosted, web-optimised H.264/AAC MP4s:

- **HyugaLife client testimonial** (`public/videos/hyugalife-testimonial.mp4`, 5.1 MB, 54.7 s, 720×1280) — original Google Drive master downloaded, transcoded with ffmpeg (`+faststart`, CRF 26), poster extracted at 00:06, played through a native `<video>` element with a custom play facade.
- **Five creator reels** (`public/videos/reels/*.mp4`, 47 MB total, 720×1280, CRF 28) — downloaded from the five public Instagram reels on the original Conbray site with `yt-dlp` and transcoded locally. Reels use `preload="none"`, so nothing downloads until a visitor presses Play; `Watch on Instagram` on each card opens its exact source reel in a new tab.
- **Hero creator cards are playable too:** press **Play reel** on the front match card to play that creator's actual video inline with sound and native controls. The **Up next** card brings the next match forward; the orange **CLICK** disc cycles matches and automatically pauses the current video.
- **Scroll-aware auto-pause:** every video (hero card, each reel card, and the HyugaLife testimonial) pauses as soon as its section or card leaves the viewport, so audio never keeps playing from a previous section. Returning to it shows the poster/play button again; pressing Play resumes where it left off.
- The Google Drive embed is no longer used. No YouTube/Instagram iframe can fail to load.

**Lighthouse (mobile, local production build):**

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 100 |
| `/work/gritzo` | 100 | 100 | 100 | 100 |

Homepage LCP 1.1 s (0.9 s on Gritzo), CLS 0, TBT 20–70 ms. No horizontal overflow at 1440 / 1024 / 768 / 390 px on home and case pages. All six self-hosted videos, hash navigation and mobile menu were verified in a real browser.

**Mobile scroll stability:** no section is hidden behind a scroll-triggered reveal. Every section is present and visible in the server-rendered HTML, and the eight brand cards are eager-loaded. The proof-band numbers keep their count-up animation, but it runs **in place, once**, when the stats enter view: sections never go blank, numbers never reset when scrolling back, updates bypass React re-renders, and screen readers get the final value immediately. The hero uses `100svh` (not `100dvh`) so mobile browser-bar show/hide does not resize and shift the page. Simulated mobile smooth scroll to the proof band recorded **0 layout shifts** and a stable scroll position.

---

## Routes

| Route | Purpose |
|---|---|
| `/` | Homepage: hero, proof band, work, **HyugaLife client testimonial**, services, verticals, why Conbray, process, **playable creator reels**, creator CTA, contact |
| `/work/hyugalife` | HyugaLife case file (500+ creators gone live, 12+ months) + the native client testimonial film |
| `/work/gritzo` | **New:** Gritzo Gujarat campaign case file (30+ creators live, ₹0.20 CPV, live in 2 weeks) + client message |
| `/work/mosaic-wellness` | Mosaic Wellness GLP-1 campaign case file |
| `/work/flipkart` | Flipkart live-commerce case file |
| `/work/muscleblaze` | MuscleBlaze fitness micro-creator campaign case file |
| `/privacy` | Privacy Policy (updated for the mailto brief builder and self-hosted video) |
| `/terms` | Terms of Use (migrated from the original site) |
| `/sitemap.xml`, `/robots.txt` | Generated from `NEXT_PUBLIC_SITE_URL` (default `https://conbray.com`) |

---

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run build      # production build + static generation
npm run start      # serve production build
```

Node 22+ is recommended (`.nvmrc`).

### Environment

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://conbray.com` | Canonical origin used for metadata, sitemap, robots and JSON-LD |

No secrets are required.

---

## Content integrity

All business claims come from the original Conbray site and the newer **Conbray Deck (2)** (`research/deck-2-update.md`). Where the deck updates earlier numbers, the deck wins. Key guardrails:

- **HyugaLife:** 500+ creators gone live, 12+ months working together, long-term creator partnership built campaign by campaign. The old 100+ / six-month figures are superseded.
- **Gritzo:** regional campaign across Gujarat, 30+ creators live, ₹0.20 cost per view, live in two weeks; client message "Nice work on taking the campaign live on time."
- **Flipkart:** 100+ creators went live on the Flipkart app through the live creator programme; ongoing, long-term and still hands-on today.
- **1,000+ vetted creators** in the network; fresh outreach is used when a brief needs someone outside it.
- **MuscleBlaze** always carries "via a partner agency."
- **Brand wall:** HyugaLife, Gritzo, Flipkart, HealthKart, MuscleBlaze, MyProtein, PURPLE and Mosaic Wellness. Separate brand conversations: Amazon and The Whole Truth (per deck). Remaining mix brands Alpino, Pintola, Rareism, Bear House and Brillare stay labelled as consults / one-off collabs / conversations in motion.
- The **Dr. Abhinav Garg GLP-1 reel** is credited as a health explainer, not as a Mosaic Wellness deliverable.
- **Why Conbray** uses the deck's three current principles: The Right Creators, Deadlines Mean Deadlines, We Show Up.
- **Process & reporting** use the deck's copy, including spend, views, reach, engagement, CPM and recommendations.
- **No invented quotes, metrics, awards, team, founding year, social links or addresses.**
- **Stock photography is disclosed:** the footer notes that some licensed stock is used for illustration and people shown are models, not Conbray clients, creators or staff. Real creator posts and the real HyugaLife testimonial are used wherever possible.
- The **HyugaLife video testimonial** is the original Google Drive master (54.6 s, 4K portrait), compressed to a 720×1280 H.264 MP4 and self-hosted so it plays natively on the homepage and the HyugaLife case page. The original neutral framing is kept; speaker identity and written quotes remain unconfirmed. The "In this video" summary bullets are paraphrased from the recording.
- "More case studies coming soon" from the old site was intentionally removed.

See [`docs/DESIGN.md` §7](docs/DESIGN.md) and [`research/content-audit.md`](research/content-audit.md) for the full rules.

---

## Contact form behaviour

The site is fully static, so the contact form works as a **pre-filled brief builder**:

1. Client-side validation with inline errors, `aria-invalid` / `aria-describedby`, and focus management.
2. On valid submit, the brief is composed into a `mailto:` draft to `connect@conbray-net.com` and the visitor sees a confirmation panel.
3. The panel offers **Open email draft**, **Copy brief**, **Edit brief**, and direct email/phone links.

To switch to server-side delivery, replace `handleSubmit` in `components/home/contact.tsx` with a `fetch` to your form endpoint or Vercel Function and update the success panel copy. Validation and states are already in place.

---

## Project structure

```
app/
  layout.tsx, page.tsx, globals.css
  work/[slug]/page.tsx          # statically generated case files
  privacy/page.tsx, terms/page.tsx, not-found.tsx
  sitemap.ts, robots.ts
components/
  site-header.tsx, site-footer.tsx, wordmark.tsx
  reveal.tsx, count-up.tsx, legal-page.tsx, hash-link.tsx
  testimonial-player.tsx        # native HyugaLife video player with play facade
  home/                         # homepage chapters + testimonial-band.tsx
lib/content.ts                  # single source of truth for all site copy + case data
public/
  images/brand/                 # official Conbray lockup + full logo (supplied artwork)
  images/clients/               # client logos + 600×250 brand-wall cards (incl. Gritzo)
  images/reels/                 # real stills from Conbray's five Instagram collabs
  images/site/                  # sourced Pexels photography (verticals, services, cases)
  images/testimonials/          # HyugaLife testimonial poster
  images/work/                  # Gritzo results graphic
  videos/                       # self-hosted testimonial + reel MP4s
  og.jpg, favicon.ico, favicon-32.png, favicon-192.png, apple-touch-icon.png
docs/DESIGN.md                  # design philosophy + system + QA notes
research/                       # research tracks (see below)
```

---

## Research tracks

Nine specialist agents worked in parallel before and during the build:

1. **Content & brand audit** → [`research/content-audit.md`](research/content-audit.md)
2. **Design reference synthesis** (from the two X threads) → [`research/design-references.md`](research/design-references.md)
3. **UX, motion & conversion blueprint** → [`research/ux-motion-blueprint.md`](research/ux-motion-blueprint.md)
4. **Copy & SEO deck** → [`research/copy-deck.md`](research/copy-deck.md)
5. **Interaction lab & reduced-motion specs** → [`research/interaction-lab.md`](research/interaction-lab.md)
6. **Visual asset sourcing & curation** → [`research/assets-manifest.md`](research/assets-manifest.md)
7. **Representation audit (whole site)** → [`research/representation-audit.md`](research/representation-audit.md)
8. **Male + mixed creator image sourcing** → [`research/gender-balance-manifest.md`](research/gender-balance-manifest.md)
9. **Reference library pack** → separate [`references`](https://github.com/BinarySpecter/references) repo

Reference threads supplied by the client:

- [@RealMarvelX — better design references](https://x.com/RealMarvelX/status/2137427025379864670): Landing Love, React Bits, Huemint, Haikei, Land-book, Regards Design footers.
- [@maxinspo — tools that kill AI slop](https://x.com/maxinspo/status/2137138320056476066): Hallmark, Affect UI, Emil Kowalski skills, no-slop-ui, moodboard-first, Impeccable, Anthropic skills, UI UX Pro Max, Design Anti-Slop, Taste Skill.

---

## Image credits

- **Client logos:** HyugaLife, Mosaic Wellness, Flipkart and MuscleBlaze, carried over from the original site and used only to describe work Conbray has done with them. All marks belong to their respective owners; no endorsement is implied.
- **Creator reel stills:** cropped from the five public Instagram posts linked on the homepage and original site. Full links and handles are on each card.
- **Editorial photography:** 18 photos were sourced from [Pexels](https://www.pexels.com/license/) under the free Pexels License (commercial use, no attribution required); 15 are wired into production pages and the full set is kept in `research/assets-sourced/` with source URLs. Photographers include Sayantan Dhar, upender photography, THEMRSINGH, Aman Bakshi, Harsh Photographer, ALOK DAS, Rohit Sharma, Anurag Jamwal, Divya Modi, Rajib Ahmed, Sanket Mishra, Zura Modebadze, Anil Sharma, Satyam Pixels and George Milton. Full source URLs and per-file usage notes are in [`research/assets-manifest.md`](research/assets-manifest.md).
- **Conbray logo:** official supplied lockup used as supplied in header, footer, OG and structured data (`public/images/brand/`). No custom redraw or recolour. Favicons use the original Conbray C-block assets.
- **Client logos:** Gritzo, HealthKart, MyProtein and PURPLE marks are cropped from the supplied Conbray Deck (2); HyugaLife, Flipkart, MuscleBlaze and Mosaic assets came from the original site.
- **Deck:** Conbray Deck (2), supplied by the client on 30 December 2026; extraction and mapping documented in [`research/deck-2-update.md`](research/deck-2-update.md), source in `research/deck-2/`.

---

## Deployment

Deployed on Vercel at **https://conbray-revamp.vercel.app** and linked to this GitHub repository (`BinarySpecter/conbray-revamp`, branch `main`), so future pushes can deploy automatically.

- Vercel project: `conbray-revamp` (team `chetanchittoris-projects`)
- Production env: `NEXT_PUBLIC_SITE_URL=https://conbray-revamp.vercel.app` (used for canonical URLs, OG image URLs, sitemap and robots)
- Manual deploy: `vercel --prod`

When the site moves to Conbray's own domain, change `NEXT_PUBLIC_SITE_URL` in Vercel project settings to `https://conbray.com` (or the chosen primary domain), redeploy, and decide whether `conbray-net.com` should 301 to it. The email `connect@conbray-net.com` is independent of the website domain and remains unchanged in the code.
