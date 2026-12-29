# Conbray — Creators × Brands

A ground-up revamp of [Conbray](https://conbray.com/), an India-based influencer marketing agency connecting brands with vetted creators across fitness, beauty, lifestyle, D2C, finance and consumer tech.

**Live site:** [https://conbray-revamp.vercel.app](https://conbray-revamp.vercel.app)  
**Repository:** [https://github.com/BinarySpecter/conbray-revamp](https://github.com/BinarySpecter/conbray-revamp)

---

## The idea

> **Creators × Brands. We make it click.**

The new site is built as an editorial **Campaign Desk**: a poster-grade typographic hero, real creator × brand match cards drawn from Conbray's own Instagram collabs, four distinct case files, an interactive services ledger, a six-cell verticals bento, a cobalt creator chapter, and a footer that ends on the brand rather than a sitemap.

- Full design rationale and system: [`docs/DESIGN.md`](docs/DESIGN.md)
- Research, content audit, copy deck and references: [`research/`](research)

---

## Stack

- **Next.js 16.5** (App Router, fully static output)
- **React 19.3**
- **Tailwind CSS v4** + a small token/component layer in `app/globals.css`
- **Motion** (`motion/react`) for hero load choreography, card swaps, reveals, count-up and scroll-linked process line
- **Phosphor Icons** (`@phosphor-icons/react`)
- **next/font** self-hosting Bricolage Grotesque, Manrope and DM Mono
- TypeScript 5.9

No analytics, cookies, database, or runtime third-party scripts.

**Lighthouse (mobile, local production build):**

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 100 |
| `/work/mosaic-wellness` | 100 | 100 | 100 | 100 |

LCP 1.0 s on the homepage, CLS 0, TBT 60 ms. No horizontal overflow at 1440 / 1024 / 768 / 390 px.

---

## Routes

| Route | Purpose |
|---|---|
| `/` | Homepage: hero, proof band, work, services, verticals, why Conbray, process, creator reels, creator CTA, contact |
| `/work/hyugalife` | HyugaLife case file + client testimonial (click-to-load Google Drive player) |
| `/work/mosaic-wellness` | Mosaic Wellness GLP-1 campaign case file |
| `/work/flipkart` | Flipkart live-commerce case file |
| `/work/muscleblaze` | MuscleBlaze fitness micro-creator campaign case file |
| `/privacy` | Privacy Policy (updated for the mailto brief builder and click-to-load embed) |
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

All business claims come from the original Conbray site. Key guardrails:

- **100+ creators** is always tied to HyugaLife's ongoing six-month creator program, never described as total network size.
- **MuscleBlaze** always carries "via a partner agency".
- **"Also in the mix"** brands (HealthKart, Alpino, Pintola, Rareism, Bear House, Purple, Brillare) are described as consults, one-off collabs and conversations in motion, not retained clients.
- The **Dr. Abhinav Garg GLP-1 reel** is credited as a health explainer, not as a Mosaic Wellness deliverable.
- **No invented quotes, metrics, awards, team, founding year, social links or addresses.**
- The **HyugaLife video testimonial** is the original Google Drive asset, kept with neutral on-page framing and a click-to-load player.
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
  reveal.tsx, count-up.tsx, legal-page.tsx
  home/                         # one component per homepage chapter
  case/testimonial-video.tsx
lib/content.ts                  # single source of truth for all site copy + case data
public/
  images/clients/               # original Conbray client logos
  images/reels/                 # real stills from Conbray's five Instagram collabs
  images/site/                  # wordmark, sourced Pexels photography
  og.jpg, favicon.svg, favicon.ico, apple-touch-icon.png
docs/DESIGN.md                  # design philosophy + system + QA notes
research/                       # six research tracks (see below)
```

---

## Research tracks

Six specialist agents worked in parallel before and during the build:

1. **Content & brand audit** → [`research/content-audit.md`](research/content-audit.md)
2. **Design reference synthesis** (from the two X threads) → [`research/design-references.md`](research/design-references.md)
3. **UX, motion & conversion blueprint** → [`research/ux-motion-blueprint.md`](research/ux-motion-blueprint.md)
4. **Copy & SEO deck** → [`research/copy-deck.md`](research/copy-deck.md)
5. **Interaction lab & reduced-motion specs** → [`research/interaction-lab.md`](research/interaction-lab.md)
6. **Visual asset sourcing & curation** → [`research/assets-manifest.md`](research/assets-manifest.md)

Reference threads supplied by the client:

- [@RealMarvelX — better design references](https://x.com/RealMarvelX/status/2137427025379864670): Landing Love, React Bits, Huemint, Haikei, Land-book, Regards Design footers.
- [@maxinspo — tools that kill AI slop](https://x.com/maxinspo/status/2137138320056476066): Hallmark, Affect UI, Emil Kowalski skills, no-slop-ui, moodboard-first, Impeccable, Anthropic skills, UI UX Pro Max, Design Anti-Slop, Taste Skill.

---

## Image credits

- **Client logos:** HyugaLife, Mosaic Wellness, Flipkart and MuscleBlaze, carried over from the original site and used only to describe work Conbray has done with them. All marks belong to their respective owners; no endorsement is implied.
- **Creator reel stills:** cropped from the five public Instagram posts linked on the homepage and original site. Full links and handles are on each card.
- **Editorial photography:** 18 photos were sourced from [Pexels](https://www.pexels.com/license/) under the free Pexels License (commercial use, no attribution required); 15 are wired into production pages and the full set is kept in `research/assets-sourced/` with source URLs. Photographers include Sayantan Dhar, upender photography, THEMRSINGH, Aman Bakshi, Harsh Photographer, ALOK DAS, Rohit Sharma, Anurag Jamwal, Divya Modi, Rajib Ahmed, Sanket Mishra, Zura Modebadze, Anil Sharma, Satyam Pixels and George Milton. Full source URLs and per-file usage notes are in [`research/assets-manifest.md`](research/assets-manifest.md).
- **Conbray logo:** original 1600×1600 asset preserved at `public/images/site/conbray-logo.png` for structured data/legacy reference; header/footer wordmark rebuilt in type/CSS.

---

## Deployment

Deployed on Vercel at **https://conbray-revamp.vercel.app** and linked to this GitHub repository (`BinarySpecter/conbray-revamp`, branch `main`), so future pushes can deploy automatically.

- Vercel project: `conbray-revamp` (team `chetanchittoris-projects`)
- Production env: `NEXT_PUBLIC_SITE_URL=https://conbray-revamp.vercel.app` (used for canonical URLs, OG image URLs, sitemap and robots)
- Manual deploy: `vercel --prod`

When the site moves to Conbray's own domain, change `NEXT_PUBLIC_SITE_URL` in Vercel project settings to `https://conbray.com` (or the chosen primary domain), redeploy, and decide whether `conbray-net.com` should 301 to it. The email `connect@conbray-net.com` is independent of the website domain and remains unchanged in the code.
