# Conbray — UX, Motion & Conversion Blueprint

**Prepared for:** the build agent implementing the new Conbray site (Next.js on Vercel)
**Date:** 2026-12-30
**Sources inspected:** `research/original/index.html` (1,610 lines, all CSS/HTML inline), `research/original/script.js`, `sitemap.xml`, `robots.txt`, `privacy-policy.html`, `terms.html`, `headers.txt`, `research/original/assets/images/*`, plus a live render of `https://conbray.com/` at 1440×900 and 390×844 (headless Chromium) and a HEAD check of the three domains.

**How to use this document:** Sections 1–2 are the audit and narrative; Sections 3–7 are the build contract. Every number, label and contact detail in this document is either taken from the original site or explicitly marked **[COPY TO CONFIRM]** — do not invent client metrics, testimonials, or case outcomes.

---

## 0. TL;DR — the ten decisions that matter most

1. **Keep the brand DNA** (cream `#EFEBDA`, vermilion, charcoal, gold, Anton + Work Sans, the "creators X brands" block wordmark) — it is distinctive. Fix the execution, not the identity. Deepen orange for small text/buttons so contrast passes AA.
2. **One domain, decided up front.** The live HTML is served from `conbray.com`, but its `canonical`/`og:url`/JSON-LD all point to `conbray-net.com`, which is a **noindex Squarespace "Coming Soon" page**. This is the single highest-impact SEO bug. Build with `NEXT_PUBLIC_SITE_URL` defaulting to `https://conbray.com`, and fix the email/domain inconsistency with the client.
3. **Cut the page from 11 blocks to 9**, in this order: Hero → Proof → Selected work (index) → Featured case (HyugaLife, pinned) → Services (accordion) → Verticals (horizontal strip) → Process (stacking cards) → Creators band → Contact. **One layout family per section, no repeated zigzag, no repeated 3-up cards.**
4. **Hero sells one action.** "Start a campaign" is the only primary CTA label for brands everywhere; "Get a proposal" survives only as the hero's button text if desired — pick one and enforce it. Stats move out of the hero into their own Proof band.
5. **Proof before detail.** The `50+ / 6 / 100+ / 01` numbers animate immediately under the hero, followed by the client logo marquee, so a media buyer has confirmation before reading a single case study.
6. **Every case study gets a real detail page** (`/work/hyugalife`, `/work/mosaic-wellness`, `/work/flipkart`, `/work/muscleblaze`). Remove "more case studies coming soon." Never publish a dead end.
7. **Four signature motion moments** — hero word-reveal, scroll-velocity ticker, Proof counter band, and the pinned HyugaLife case reveal — plus two accents (magnetic primary CTA, stacking Process cards). All transform/opacity only, all gated by `prefers-reduced-motion`, all with static fallbacks.
8. **The contact form cannot post to `contact.php` on Vercel.** Make the mailto handoff the zero-config primary path (validated in-browser, opens a prefilled draft, always shows copyable brief + direct email/phone), with an optional `NEXT_PUBLIC_FORM_ENDPOINT` for a real POST when the client supplies one.
9. **Reels and the video testimonial become click-to-load facades.** No third-party Instagram/Google Drive iframes on initial load. Five Instagram iframes and a blank Drive player are the biggest performance and reliability liabilities in the original.
10. **Stack:** Next.js 15 App Router + TypeScript + Tailwind v4 + `motion` (Framer Motion) + `next/font` (Anton, Work Sans, DM Mono) + `react-hook-form`/`zod`. Fully static output, zero env vars required, no backend, no CMS. Lighthouse mobile targets: 90+ / 100 / 100 / 100.

---

## 1. Audit of the current site

### 1.1 What exists today

| Attribute | Current state |
|---|---|
| Stack | Hand-written single HTML file with inline `<style>` and `<script src="script.js">`, hosted on Hostinger (`server: hcdn`, PHP available: `/contact.php` returns 405 to GET) |
| Title / description | "Conbray — Creators X Brands \| Influencer Marketing Agency, India" / mentions 50+ brands incl. HyugaLife, Mosaic Wellness, Flipkart |
| Canonical / OG / JSON-LD URL | `https://conbray-net.com/` — **serves a noindex "Coming Soon" Squarespace page** |
| Fonts | Google Fonts stylesheet: Anton (400) + Work Sans (400/500/600/700), render-blocking, no preload |
| Colors | `--cream #efebda`, `--cream-soft #f7f4e9`, `--cream-line #ddd7bd`, `--orange #f14c2f`, `--orange-dark #c93d22`, `--charcoal #262422`, `--charcoal-soft #4a4642`, `--gold #e8a33d` |
| Breakpoints | 900 px (nav collapses, grids → 1–2 col), 760 px (testimonial), 700 px (zigzag), 560 px (verticals/process/stats → 1 col) |
| Homepage blocks (in order) | 1 Hero + stat row · 2 Vertical marquee · 3 Case studies ×4 (one with embedded testimonial) · 4 Logo wall · 5 Past collabs (5 Instagram iframes) · 6 Services (2×2 cards) · 7 Why Conbray (dark) · 8 Verticals (3×2 cards) · 9 Process (4-up) · 10 Creators CTA (orange) · 11 Contact (dark) · Footer |
| Pages | `/`, `/privacy-policy.html`, `/terms.html` (the two legal pages are fetched live but are not in the local snapshot) |
| Contact | `mailto:connect@conbray-net.com`, `tel:+917428064683`, form POST → `contact.php` |
| Creator CTA | External Google Form (`docs.google.com/forms/d/e/1FAIpQLSfq8HsYBpY2YUfk9p4xqU7b6ypQ9HCW9Mvg6YhTkLIdfWzJKw/viewform?usp=header`) |
| Media | 1 testimonial (Google Drive preview iframe), 5 Instagram reel embeds (`Dbvvk-XCyKx`, `Dd32RKdyREJ`, `DZKCQaqJqJb`, `Daw4UEapNFK`, `DUVphIrDFtP`) |
| Assets | `logo.png` 1600×1600 (RGB, opaque cream bg, 87 KB, displayed at 34 px height), `favicon-32/192.png`, `og-image.jpg` 1200×630, client logos: hyugalife 512×513 PNG, mosaic-wellness 200×200 JPG, flipkart 900×900 JPG, muscleblaze 512×512 PNG |

### 1.2 Structural weaknesses (ranked by impact)

**A. Narrative & pacing**

1. **Case studies arrive before the offer is explained.** After the hero and a marquee, the visitor hits four case studies (~4,000 px) before learning what Conbray actually sells (Services is block #6). A cold media buyer has to scroll past 60% of the page to find "what we do."
2. **Flat rhythm.** Every block uses the same padding (`clamp(3.5rem, 8vw, 6rem)`), the same `.section-head` (kicker + Anton title + 40 ch note), and the same large Anton heading scale (2–3.1 rem) except case names (up to 4.3 rem). Nothing varies density, so the page reads as one long list; the 1440×5000 px capture only reaches the logo wall (~half the page).
3. **The hero hides the proof.** The stat row sits below the fold at 1440×900 and stacks into three tall rows on mobile, pushing the first evidence ~2 viewport heights down.
4. **Repetition instead of progression.** "Vetted network," "no account managers," "six verticals," and "end-to-end" each appear 3–4 times (hero side notes → Why Conbray → Services → Process → Verticals). The page says the same five things repeatedly in different containers.
5. **"Why Conbray" is a dark interruption** that re-states hero claims and could be absorbed into Services/Process.
6. **Weak proof section.** "Also in the mix: Brands we've talked shop with" (HealthKart, Alpino, Pintola, Rareism, Bear House, Purple, Brillare, +more) reads as name-dropping without context and undercuts the 50+ claim. The logo wall is rendered as plain Anton text, spans full viewport width (misaligned with the 1180 px wrap), and isn't clickable.
7. **Dead ends and unfinished copy.** "More case studies — with full campaign recaps and creator testimonials — coming soon" tells buyers the site is incomplete. Nothing on the page links to more detail: case visuals aren't links, services can't expand, client logos don't go anywhere.
8. **Creator CTA is off-site and opaque.** One orange band with a Google Form link and four bullets; no expectations, no timeline, no fallback contact, and "Consumer Tech" is missing from the creator list even though it's one of the six verticals.

**B. Layout & repeated section families**

9. **Four identical zigzag case blocks** (`.case-grid`, alternating with `direction: rtl`) — each is text-left/logo-tile-right or reversed, with the same tag + Anton name + paragraph + two stats. The logo tile is a 300 px square logo sitting in a 600 px column: visually thin.
10. **Section header ×6** (cases, logo wall, collabs, services, verticals, process) all identical.
11. **Card grids ×4** (services 2×2, verticals 3×2, process 4×1, logo wall 4×2) — all flat, no hierarchy or interaction.
12. **Six dark blocks** (marquee strip, 2 of 4 cases, Why, Collabs, Contact) alternate unpredictably with the cream foundation.
13. **Hero highlight collision** — at 1440 px the orange `BUDGET` highlight box visually touches/clips the line below and above because heading line-height is 0.98 with no vertical padding compensation.
14. **Logo bug** — the wordmark is a 1600×1600 square PNG with baked cream margin; displayed at `height: 34px` the actual wordmark is ~30 px wide and unreadable (confirmed in the screenshot). It's also 87 KB of largely empty pixels.
15. **"Direct" as a stat** breaks the numeric grid, and its label wraps awkwardly ("No layers between brief and execution").

**C. Mobile behavior (confirmed at 390 px)**

16. **Hero on mobile is cramped and heavy.** `clamp(2.6rem, 6.4vw, 5.4rem)` bottoms out at 41.6 px; forced `<br>` breaks give four dense lines, and the two CTAs stack full-width before any proof. Hero + side notes + 3 stacked stats ≈ 1,400 px before the first proof point.
17. **Hero side column is second in DOM on mobile**: after the CTAs ("Get a proposal", "See what we do"), the visitor reads two more paragraphs before reaching anything concrete.
18. **Mobile nav** drops a plain list below the sticky header with no backdrop, no scroll lock, no Escape, no focus trap; toggle is 24×16 px bars inside ~36 px padding (below 44 px target).
19. **Case blocks on mobile put the logo tile above the text** (`order: -1`), so the first thing seen is a square logo with no context.
20. **Testimonial phone** stacks under the copy; the Google Drive iframe rendered as a **black box** in headless Chromium (no poster, unreliable third-party preview) with only a small text fallback link.
21. **Instagram embeds** are five fixed 9:16 cards in a `float`-based zigzag with `width: 78%` and alternating margins; each iframe is a heavy third-party document with no reliable fallback (a `.collab-fallback` class exists in CSS but is never used in markup).
22. **Verticals, services, process** all collapse to single-column lists — the page becomes ~15,000 px of same-width text.
23. **No sticky mobile CTA** — once the nav's "Start a campaign" scrolls away, there is no persistent path to conversion and no click-to-call anywhere near the thumb zone.
24. **Small type**: `.collabs-hint`, `.zz-label`, `.footer-legal` at 0.75–0.82 rem (~12–13 px) and low-opacity cream text (0.55–0.6 alpha) on charcoal, which falls below 4.5:1.

**D. Conversion**

25. **Generic, mismatched CTA labels**: "Start a campaign" (nav), "Get a proposal" (hero), "Send brief" (form), "Join as a creator" (off-site). No single dominant action; no low-commitment CTA anywhere.
26. **The form is a dead end on a static host.** `action="contact.php"` + `fetch` POST; Vercel has no PHP. There are no inline validation messages (only native `required`), no pending state on the button, no focus management, and the error state relies on the user copying the email manually.
27. **No form field help for budget** and no "not sure yet" option, so budget — the most common reason Indian SMB/enterprise forms get abandoned — is a forced guess.
28. **No click-to-call on mobile** in the nav or a sticky bar; phone number only appears at the very bottom in Contact.
29. **Hero secondary CTA "See what we do"** anchors to Services, which is below four case studies — the anchor works but the destination is mid-page, skipping the section's own context.

**E. Engineering, SEO, performance, accessibility**

30. **Canonical domain points to a placeholder.** `conbray.com` renders the real site (200, `server: hcdn`); `conbray-net.com` renders `noindex` "Coming Soon" (Squarespace, 1,084 bytes) — and that is the canonical, `og:url`, JSON-LD `url`, sitemap and robots host. Search engines are being told the real site is a duplicate of an unavailable placeholder.
31. **Email on a different domain** (`connect@conbray-net.com`) than the live site — flag for the client to confirm which domain is permanent before launch.
32. **JSON-LD is minimal** (`MarketingAgency`, email, phone, url, areaServed, `sameAs: []`) — no `logo`, `address`, `foundingDate`, `sameAs` socials, `serviceType`, `makesOffer`, `contactPoint`, `foundingLocation`; no BreadcrumbList, WebSite, or FAQ schema.
33. **No OG/Twitter image dimensions** (`og:image:width/height/alt`, `twitter:image:alt`), no `twitter:site`, favicon set lacks SVG and `manifest`.
34. **Images lack `width`/`height`** on every `<img>` (CLS risk), the logo PNG is 87 KB for a 30 px wordmark, `.case-visual` relies on `:has()` (fine in modern browsers, but a fragile styling hook), heros carry `alt="HyugaLife logo"` on decorative-in-context tiles.
35. **Third-party weight**: Google Fonts stylesheet (render-blocking), 5 Instagram iframes, 1 Google Drive iframe, all loaded on initial view (lazy, but still instantiated as the user scrolls).
36. **No analytics or tag manager**; footer year script is fine but `script.js` calls `.addEventListener` on `#navToggle`, `#contactForm` unguarded (breaks on any page that doesn't include them).
37. **Accessibility gaps**: heading-level skip (`h3` case → `h4` testimonial), bare `✉`/`☎` glyphs as icons with no `aria-hidden`, marquee `aria-hidden` with no equivalent announcement of verticals (verticals appear later, so acceptable, but the strip is purely decorative weight), no skip-to-content link, `html { scroll-behavior: smooth }` with no `scroll-margin-top` so anchor targets land under the ~72 px sticky header, keyboard focus not managed in the mobile menu, small low-contrast helper text, `text` color `#4a4642` on `#efebda` (~7.2:1, fine) but cream at 55–65% opacity on charcoal for body copy lands around 4.0–4.4:1.
38. **Contrast on the primary action**: cream `#f7f4e9` text on orange `#f14c2f` = **3.45:1**; orange `#f14c2f` text on cream `#efebda` = **3.32:1** (both fail 4.5:1 for normal-size text; the 0.85 rem `.eyebrow-label` in `#c93d22` on cream = 4.3:1, also just under).
39. **Existing `prefers-reduced-motion` handling** kills all four+ animations globally by forcing 0.01 ms durations — correct in spirit, but needs explicit per-motion static fallbacks in the new build.
40. **No contact form consent/privacy note** beyond "We reply within one business day"; no link to the privacy policy from the form.

---

## 2. Brand direction & design tokens

### 2.1 Direction: "Editorial poster meets campaign desk"

The current identity already has a point of view: cream paper, poster-weight Anton caps, vermilion highlight blocks, charcoal ink. The redesign leans into that as a **contemporary editorial system** — think a print campaign cover with kinetic type, rigorous grid, restrained color blocks, and real client artifacts (reels, video testimonial) — rather than adding gradients, glassmorphism, or generic SaaS cards.

Three rules the build must follow:

- **Anton is for statements**, not paragraphs. Use it at poster scale (`clamp(3rem, 9vw, 8.5rem)` for hero, `clamp(2.2rem, 5.5vw, 5rem)` for section titles) with `line-height: 0.9–0.94`, `letter-spacing: 0.005em`, and **no highlight-box collision** (see 2.3).
- **One accent moment per viewport.** Orange is either a headline highlight, a full band, or a CTA — never all three at once. Gold is reserved for small labels on dark and the creator band's ticker.
- **Everything aligns to one 12-column grid** (max 1280 px, gutter 24 px, page padding `clamp(20px, 4vw, 56px)`), including the logo marquee and hairline rules.

### 2.2 Color tokens (WCAG-checked)

| Token | Hex | Use | Contrast notes |
|---|---|---|---|
| `--cream` | `#EFEBDA` | Page background | — |
| `--cream-soft` | `#F7F4E9` | Cards, form surface | — |
| `--paper-line` | `#DAD3BA` | Hairlines on cream | decorative |
| `--ink` | `#262422` | Text, dark sections | 13.9:1 on cream |
| `--ink-soft` | `#4A4642` | Secondary body on cream | 7.2:1 on cream |
| `--ink-mute` | `rgba(38,36,34,0.68)` | Meta text on cream | ≥ 4.6:1, verify at build |
| `--orange` | `#F14C2F` | **Large display highlights only** (≥ 24 px bold / 40 px regular) | 3.3:1 on cream — passes only as large text |
| `--vermilion` | `#DE3A1E` | Buttons, small accent text, focus rings on cream | cream-soft text ≥ 4.6:1; **replaces** `--orange-dark` for small text |
| `--gold` | `#E8A33D` | Labels/accents **on ink only** | 7.1:1 on ink; never on cream for text |
| `--gold-on-ink` | `#F0B45A` | Hover/ticker accent on ink | ≥ 8:1 |
| `--cream-on-ink` | `rgba(239,235,218,0.86)` | Body copy on ink | ≥ 8:1 (do **not** go below 0.8 alpha for body) |
| `--cream-on-ink-mute` | `rgba(239,235,218,0.70)` | Meta on ink | ≥ 5.2:1 |

Rules: text on `--orange` bands is always `--ink` (5.0:1+) or large cream display type; helper text never uses alpha below 0.7 on ink. Buttons: primary = `--vermilion` bg + `--cream-soft` text (semibold ≥ 15 px) or `--ink` text; verify with a contrast script in CI (see §7).

### 2.3 Typography

| Role | Font | Spec |
|---|---|---|
| Display | **Anton** 400 (Latin + Latin-ext for ₹) | `clamp(3.2rem, 10.5vw, 9rem)` hero, `clamp(2rem, 5vw, 4.5rem)` section titles, `clamp(3.5rem, 12vw, 11rem)` ticker/case numbers, line-height 0.9–0.94, uppercase, `text-wrap: balance` on titles; hero words split into per-word inline-block spans (`padding-block: 0.06em` so highlighted words never clip) |
| Body | **Work Sans** 400/500/600 | 16–18 px body (never below 15 px), line-height 1.55, max 62–68 ch; lead paragraphs `clamp(1.05rem, 1.4vw, 1.25rem)` |
| Label / mono | **DM Mono** 400/500 | Eyebrows, indices, stat labels, tags: 12–13 px uppercase, letter-spacing 0.12em, `font-variant-numeric: tabular-nums` for all numerals |
| Highlight boxes | `.hl` | `background: var(--orange); color: var(--cream-soft); padding: 0.02em 0.14em 0.06em; margin-inline: -0.02em; box-decoration-break: clone;` with parent `line-height: 1.02` where a highlight exists |

Load fonts with `next/font/google` (`Anton({ weight: '400', subsets: ['latin','latin-ext'], variable: '--font-display' })`, Work Sans with 400/500/600, DM Mono 400/500). Total font payload target ≤ 110 KB. Do not load unused Work Sans weights (drop 700 — use 600 for bold labels, or keep 700 only if design needs it).

### 2.4 Wordmark & logo assets

- Rebuild the wordmark as an inline **React SVG component** (`Wordmark.tsx`, text-based with `currentColor` + two orange blocks on the C and Y, and the small "creators X brands" bar) so it is crisp at any size, inherits cream/ink, and weighs ~1 KB. Keep `logo.png` only as fallback/favicon source. Keep the `<img>`-free SVG accessible with `role="img" aria-label="Conbray — creators X brands"`.
- Also export a **transparent cropped PNG** (e.g., 720×180) if a raster is needed for OG images.
- Do not place the 1600×1600 square logo in the header.

### 2.5 Asset rules

| Asset | Original | New handling |
|---|---|---|
| Wordmark | `logo.png` 1600×1600 opaque | `Wordmark` SVG component; favicon derived; `apple-icon` 180×180; `icon.svg` |
| OG image | `og-image.jpg` 1200×630, baked cream bg | New 1200×630 (static or `app/opengraph-image.tsx` with Anton via `next/font`) showing wordmark + "Influencer marketing, end to end."; add `width/height/alt` metadata |
| Case logos | PNG/JPG squares, mixed quality (mosaic 200×200) | Re-encode to WebP at 2× display size (≤ 360 px, ≤ 12 KB each); always inside a uniform `Tile` (cream-soft or ink surface, 8 px radius, `object-fit: contain`, padding 18%); Mosaic displayed ≤ 120 px to stay crisp |
| Creator reels | 5 Instagram iframes on load | `ReelCard` facade: poster (local WebP, 9:16, 360×640, captured from each reel or a branded poster if thumbnails can't be licensed) + play button; iframe injected on click with `loading="lazy"`, `allowfullscreen`, `title="Instagram reel — <brand> — <creator>"`; visible "Watch on Instagram ↗" fallback link under every card |
| Testimonial | Google Drive preview iframe (blank in test) | `VideoTestimonial` facade: 9:16 poster (capture a still if possible, else branded poster with play glyph) + duration badge; opens a modal iframe on click with fallback link + visible pull quote beside it so the section never depends on the embed |
| Any new imagery | — | Prefer responsive WebP/AVIF via `next/image`, explicit dimensions, `sizes` set; no stock photography; if none available, ship the typographic system alone (it does not need photos to look finished) |

---

## 3. Information architecture & narrative sequence

### 3.1 Route map

| Route | Purpose | Rendering |
|---|---|---|
| `/` | Homepage — full narrative (below) | Static |
| `/work/hyugalife` | Case study: Creator Program · Wellness | Static (`generateStaticParams`) |
| `/work/mosaic-wellness` | Case study: Influencer Campaign · Health & Wellness (GLP-1) | Static |
| `/work/flipkart` | Case study: Long-Term Partnership · Live Commerce | Static |
| `/work/muscleblaze` | Case study: Micro-Creator Campaign · Fitness | Static |
| `/creators` | Creator application + expectations + FAQ | Static |
| `/privacy-policy`, `/terms` | Legal (port existing copy, restyle) | Static |
| `sitemap.ts`, `robots.ts`, `manifest.ts`, `not-found.tsx` | SEO & polish | Static |
| Optional Phase 2 (only if content exists) | `/services/[slug]`, `/work` index | — |

No `/services/*` pages in Phase 1 — services are explained on the homepage with links to the proof. Every `#anchor` in nav must exist on `/` and every detail page must link back with context.

### 3.2 Homepage narrative (9 content sections)

| # | Section | Job in the narrative | Layout family | Surface | Approx. height (desktop) |
|---|---|---|---|---|---|
| 0 | **Sticky nav** | Orientation + persistent conversion | Slim 72 px bar → 60 px compact; overlay mobile menu | Cream (transparent at top) | 72 |
| 1 | **Hero** | Declare the promise; single action | **Typographic poster**: full-width 3–4 line Anton statement, 7/5 text row underneath, ticker strip anchored at bottom | Cream | ~92–100 svh (min 680 px) |
| 2 | **Proof band** | Substantiate immediately | **Inverted full-bleed band**: 4-cell stat grid (2×2 on mobile) + client wordmark marquee row, gold mono labels | Ink | ~540–640 |
| 3 | **Selected work (index)** | Choose your own proof | **Editorial index**: sticky left title rail + 4 ruled list rows; hover (pointer: fine) reveals a cursor-following logo/image preview; mobile = stacked thumbnails | Cream | ~760 |
| 4 | **Featured case (HyugaLife)** | Show the flagship in depth; human proof | **Pinned media split** (desktop ≥ 1024 px): sticky 45% media column (logo tile → testimonial card → play) + scrolling content column (label, title, summary, 3 stats, pull quote, CTA pair) | Ink | 220–260 vh scroll region (pin) |
| 5 | **Services** | Explain the offer | **Accordion ledger**: sticky left heading rail + 4 numbered ruled rows, first open; each row ends with "Start a campaign →" and a proof link | Cream | ~900 |
| 6 | **Verticals** | Show depth where it matters | **Horizontal snap strip**: 6 edge-peeking panels, color-blocked, arrow buttons + progress bar, no scroll-jacking | Cream → panels | ~560 |
| 7 | **Process** | Reduce perceived risk | **Stacking cards**: full-width tinted cards (cream-soft, cream, gold-tint, ink) that pin and stack with scale; numbered 01–04 with step duration expectations **[COPY TO CONFIRM]** | Cream-soft base | ~260 vh scroll region |
| 8 | **Creators band** | Serve the supply side | **Orange full-bleed band** with giant outline marquee line "CREATOR? WE SHOULD TALK." and a 2-column info + CTA row | Orange (ink text) | ~460 |
| 9 | **Contact** | Convert | **Split stage**: left oversized headline + direct contact rails (email, phone, response promise); right cream form card; below it, compact footer | Ink | ~720 |
| 10 | **Footer** | Navigation + trust | 3-row footer: wordmark/statement, link columns (Work, Company, Connect, Legal), bottom bar (© year, domain, motion toggle) | Ink (extended) | ~260 |

Background rhythm: cream → **ink** → cream → **ink** → cream → cream (colored panels) → cream-soft → **orange** → **ink**. The orange band and ink contact merge visually into one dark finale after the creators moment.

Removed from the homepage: the standalone "Why Conbray" block (its three points move into Services row footnotes and the Proof band's subline), the "Also in the mix" text logo wall (replaced by a single honest marquee line in the Proof band), and the standalone "Past collabs" block as a page section (reels are distributed: 2–3 selected reels open the Work index or appear in the HyugaLife featured case as "Campaign outputs", and the rest live on case pages or a `/work` index if added later). If the client wants all five reels visible on the homepage, place them **inside the Featured Case section as a "Outputs" strip below the pinned area** — still on ink, still facade-loaded — never as a separate iframe zigzag.

### 3.3 Section-by-section build spec

#### 0. Sticky nav
- **Desktop (≥ 1024 px):** left = `Wordmark` (SVG, height 26 px). Center = links: `Work`, `Services`, `Verticals`, `Process`, `Creators`, `Contact` (in narrative order, not the old order). Right = primary button **"Start a campaign"** (→ `#contact`) + tiny phone icon link `tel:+917428064683` with `aria-label="Call Conbray"`.
- Behavior: at scrollY < 48 px, transparent on hero cream, height 76 px. Past 48 px: `background: rgba(239,235,218,0.86)`, `backdrop-filter: blur(12px)`, 1 px bottom border, height 60 px. Scrolling down past 480 px hides on translateY(-100%) (180 ms); scrolling up reveals. Never hides within the last viewport or while the mobile menu is open. `scroll-margin-top: 84px` on all anchored sections.
- Active link: IntersectionObserver (`rootMargin: -40% 0px -55% 0px`) underlines current section with a 2 px vermilion bar (`aria-current="location"`).
- **Tablet/mobile (< 1024 px):** wordmark + compact "Start a campaign" button (hidden < 380 px) + 44×44 menu button (`aria-expanded`, `aria-controls="mobile-menu"`). Menu opens a full-screen ink panel (`position: fixed; inset: 0; z-index: 80`) with: close button (44×44), oversized Anton links (Work, Services, Verticals, Process, Creators, Contact) staggered 40 ms, each ≥ 56 px tall; then a contact block (email, phone, "Replies within 1 business day"); then "Start a campaign" full-width primary button. Body scroll locked (`overflow: hidden` on `documentElement`), focus moves to first link, trapped, Escape closes and returns focus to the toggle, clicking a link closes then scrolls.
- **Mobile sticky CTA bar:** fixed bottom bar (safe-area padded) appears after the hero leaves the viewport and hides when `#contact` is ≥ 25% visible or the menu is open. Two segments: `Call` (icon + `tel:` link, 30%) and `Start a campaign` (70%, `--vermilion`). Respect `env(safe-area-inset-bottom)`.

#### 1. Hero — "poster"
- DOM: `<section id="top" class="hero">` with `h1` split into 4 line groups (each line = flex-wrap of word spans, `overflow: hidden` wrapper for the reveal):
  - Line 1: `Creators have the reach.` (ink)
  - Line 2: `Brands have the` (ink) `budget.` (orange highlight block, cream text)
  - Line 3: `We make it click.` (ink)
- On viewports < 720 px, allow natural wrap with `text-wrap: balance` and remove `<br>`-style forcing; hero size `clamp(2.9rem, 13.5vw, 5rem)`; highlight stays inline and never overlaps (line-height 1.04 when `.hl` present).
- Under the `h1`: a 12-col row — left 7 cols: subline ("Conbray plugs brands into a vetted network of creators across fitness, beauty, lifestyle, D2C, finance and consumer tech — and runs the campaign end to end, not just the intro email."), then CTAs: **"Get a proposal"** (primary, → `#contact`, magnetic) + **"See the work"** (text link with down arrow, → `#work`). Right 5 cols (`hidden` below 1024 px? No — keep a condensed one-line version on mobile): two proof notes with mono indices:
  - `A` — **Straight to execution.** Your brief goes to whoever is running the campaign — no game of telephone.
  - `B` — **Vetted, not listed.** Every creator is screened for audience quality before a brand sees the name.
- **Bottom ticker strip** (inside hero, full-bleed, ink background, 56–64 px tall): two counter-moving rows or one row with items separated by `✳`-style asterisk glyph: `FITNESS & NUTRITION · LIFESTYLE · BEAUTY · D2C · FINANCE · CONSUMER TECH · 50+ BRANDS · 100+ CREATORS`; scroll-velocity reactive (Moment 2).
- Do **not** put the stat row here; it moves to Proof.
- Mobile order: h1 → subline → CTAs → proof notes (condensed) → ticker. Hero min-height: `min(100svh, 860px)` on ≥ 1024 px; auto on mobile with top/bottom padding 48/40 px.

#### 2. Proof band
- Ink background, cream text, full-bleed. Top row (within wrap): left mono label `THE SHORT VERSION` (gold); right a single sentence: "No layers, no telephone game — the person you brief is the person running the campaign."
- 4-cell stat grid, 1 px `rgba(239,235,218,0.16)` dividers, each cell: index (`01`–`04`, gold mono), value (Anton, `clamp(3.2rem, 7vw, 6.4rem)`, cream; animated counter for numeric cells), label (Work Sans 15–16 px, cream-on-ink 0.86) and a one-line qualifier (mono 12 px, 0.7):
  1. `50+` — **Brands we've worked with** — "Since 2023, across 6 categories" **[COPY TO CONFIRM dates]**
  2. `6` — **Verticals, deep not wide** — "Fitness, beauty, lifestyle, D2C, finance, consumer tech"
  3. `100+` — **Creators managed** — "In HyugaLife's ongoing program alone" (sourced to Featured Case)
  4. `01` — **Line from brief to execution** — "The person who takes your brief runs the campaign" (value `01` or static word `Direct` — prefer `01` for numeral rhythm)
- Below the grid: a **logo marquee** row inside the same ink band, top hairline, 76 px tall: wordmarks set in Anton uppercase, cream at 0.78 opacity, hover 1.0: `HYUGALIFE · MOSAIC WELLNESS · FLIPKART · MUSCLEBLAZE · HEALTHKART · ALPINO · PINTOLA · RAREISM · BEAR HOUSE · PURPLE · BRILLARE`. Caption below in mono 12 px: "A selection of brands we've worked with or partnered alongside." (This replaces the old "talked shop with" section with honest framing.) If using logo image files for the four case brands, use uniform tiles; text wordmarks for the rest so quality stays consistent.
- Mobile: 2×2 stat grid (cells min 150 px tall), labels 15 px, marquee pauses on `prefers-reduced-motion` and becomes a wrapped static list (no clipping).

#### 3. Selected work — editorial index
- Cream. 12-col grid: left rail (cols 1–4) `position: sticky; top: 100px` containing label `SELECTED WORK` (vermilion mono), title "Work that moved the numbers." — use the client's own safer framing **[COPY TO CONFIRM]** or keep original "Brands who've put us to work." as Anton `clamp(2.2rem, 4.2vw, 3.6rem)`, and a short note ("Four partnerships, four different jobs: building a creator program from zero, running a regulated-category campaign, supporting live commerce, and activating micro-creators.").
- Right (cols 5–12): 4 rows (`<ul>`), each an `<a>` covering the full row with:
  - mono index `01`–`04`, client name in Anton `clamp(2rem, 4.6vw, 4.2rem)` (ink; hover → vermilion), meta line (mono, e.g. `CREATOR PROGRAM · WELLNESS`), headline stat cluster on the right (`100+ creators / 6 months` etc.), arrow `↗`.
  - Row structure: 3-line stack (meta / name / one-line outcome) + right stat + arrow; border-top 1 px ink; last row border-bottom; padding 28–34 px 0.
  - Hover/focus (pointer: fine only): row background `--cream-soft` expands with negative inline margin (`-20px`, padding-inline 20 px), arrow translates 6 px; a **floating preview card** (260×195, rounded 6 px, logo tile on ink/cream with the stat overlaid) follows the cursor with spring smoothing (`stiffness 220, damping 28`), constrained to the list bounds. On `pointer: coarse`, each row shows a 64×64 logo tile at right instead.
  - Data mapping: HyugaLife (Featured — row links to `#featured`), Mosaic Wellness → `/work/mosaic-wellness`, Flipkart → `/work/flipkart`, MuscleBlaze → `/work/muscleblaze`, plus a 5th line "Read the HyugaLife story →" linking to `/work/hyugalife` beneath the featured section. Preferred: all 4 rows link to their `/work/[slug]` page; the featured section also links to `/work/hyugalife`.
- Mobile: title block on top; rows become 2-line list items with 56 px logo tile, name `clamp(1.8rem, 8vw, 2.4rem)`, meta, stat chip; entire row tappable (min-height 96 px).

#### 4. Featured case — HyugaLife (pinned media split, ≥ 1024 px)
- Ink. Outer section `min-height: 240vh`; inner sticky stage `height: 100svh; top: 0; display: grid; grid-template-columns: 5fr 7fr` (or 45/55).
- **Left media column** (sticky within stage): a 4:5 panel (max-height 78svh) with three layered states driven by scroll progress `p` (see Moment 4):
  1. `p 0–0.33`: HyugaLife logo tile (cream-soft surface, orange logo) with mono caption `Creator Program · 100+ creators`.
  2. `p 0.33–0.66`: testimonial card — pull quote (below) + `VideoTestimonial` facade (9:16 poster, play button, "0:48" badge) + link "Watch on Google Drive ↗".
  3. `p 0.66–1`: reel output stack — two `ReelCard` facades fanned and labeled `Campaign outputs`.
- **Right content column** (scrolls normally through the 240vh): 
  - Label mono gold: `FEATURED CASE · CREATOR PROGRAM · WELLNESS`
  - `h2` Anton `clamp(3rem, 7vw, 6.5rem)` cream: `HyugaLife` — with a small orange block accent on `HYUGA` or the full word in cream (keep it clean; one accent).
  - Summary (cream-on-ink 0.86, 17–18 px, max 52 ch): "We built HyugaLife's creator program from the ground up — sourcing, vetting and managing a roster that's grown to 100+ creators over an ongoing six-month partnership."
  - Stat row (3 cells, hairline top, mono labels): `100+` Creators managed · `6 mo` Ongoing partnership · `Referred` Another brand introduced by HyugaLife.
  - Testimonial module: kicker `CLIENT TESTIMONIAL` (gold mono), a visible pull quote — **[COPY TO CONFIRM with HyugaLife]** placeholder for build only: "Hear it straight from the HyugaLife team…" stays as the original line, plus the video facade; attribution row (logo, "HyugaLife", "Creator Program · 6-month partnership").
  - CTA pair: **"Start a campaign"** (primary, vermilion) + **"Read the full case →"** (text link to `/work/hyugalife`).
- **Below the pinned stage:** an "Outputs from the campaign" strip with remaining reels (facades) if the client wants all five on the homepage.
- **< 1024 px fallback:** no pin. Order: label → title → summary → logo tile (16:9-ish, max 320 px) → stats → testimonial card with video facade → reels strip (horizontal snap, 2.2 cards visible) → CTAs. All reveal with simple in-view fade-up.

#### 5. Services — accordion ledger
- Cream. Sticky left rail (cols 1–4): label `WHAT WE DO` (vermilion mono), `h2` "Four ways in, no hand-offs." + note ("Whatever the brief looks like on day one, it moves through the same hands the whole way through.") + small link "Not sure which one fits? Tell us the goal →" (→ `#contact`).
- Right (cols 5–12): 4 `<details>`-style accordion rows built with accessible buttons (`aria-expanded`, `aria-controls`, panel `role="region"`). Row header: mono index `01`, Anton title `clamp(1.6rem, 3vw, 2.6rem)`, plus a 32 px `+`/`×` glyph that rotates 45°. First row open by default. 250 ms height + opacity transition (grid-template-rows `0fr → 1fr`).
  1. **Creator sourcing & matching** — body: original paragraph ("We shortlist creators against the brief, not a generic follower count — audience fit, content quality, and past brand performance all factor in before a name reaches you.") + "What you get" chips: `Curated shortlist` · `Rationale per creator` · `Audience-quality screening` + proof link: "See it: HyugaLife built a roster of 100+ →".
  2. **Campaign management** — original paragraph + chips `Briefing & negotiation` · `Content approvals` · `Posting schedule` · `Usage rights` + proof link "See it: Flipkart live commerce →".
  3. **Performance tracking** — original paragraph + chips `Reach & engagement` · `Post-campaign report` + proof link "See it: a GLP-1 campaign that needed care →" (Mosaic Wellness).
  4. **Ambassador programs** — original paragraph + chips `Ongoing creator roster` · `Monthly cadence` · `Single point of contact` + proof link "See it: 6 months and counting with HyugaLife →".
- Each open panel ends on one line: small text "Brief us on this →" linking to `#contact` and preselecting the closest category (via URL hash/query e.g. `#contact` + context store; simplest: set a React state lifted to the page or `?service=creator-sourcing#contact`).
- Mobile: rail becomes a normal header; rows full-width; titles `clamp(1.5rem, 6.5vw, 2rem)`; tap target ≥ 64 px; panel text 16 px.

#### 6. Verticals — horizontal snap strip
- Cream section with header row (label `WHERE WE PLAY`, `h2` "Six verticals. Deep, not wide.", note, and arrow buttons `←` `→` on the right, disabled at ends, `aria-label="Previous vertical"` / `"Next vertical"`).
- Track: `display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; padding-inline: max(24px, calc((100vw - 1280px)/2));` with `scroll-padding-inline` matching. Each panel: `flex: 0 0 clamp(280px, 31vw, 420px); aspect-ratio: 4/5; scroll-snap-align: start; padding: 28px; display: flex; flex-direction: column; justify-content: space-between;` Content: mono index `01`–`06`, Anton title `clamp(2rem, 3.4vw, 3.2rem)`, one-sentence description (original copy), and a bottom link "Brief us in <vertical> →" that scrolls to `#contact` and **preselects the category** in the form `<select>`.
- Panel surfaces (one accent each, ink text everywhere):
  1. Fitness & Nutrition — `--cream-soft` with vermilion index
  2. Lifestyle — `--ink` with cream text + gold index
  3. Beauty — `--gold` tint `#EBC17E`*(softened so ink text ≥ 7:1)* with ink text
  4. D2C — `--orange` with ink text (large title passes)
  5. Finance — `--cream-soft` with ink border
  6. Consumer Tech — `--ink` with cream text + vermilion index
- Progress: 2 px track below the strip with an ink fill driven by `scrollLeft / (scrollWidth - clientWidth)`; drag with native overscroll; keyboard: track is focusable (`tabIndex=0`, `role="region"`, `aria-label="Verticals"`) and arrow keys scroll by one panel. No scroll-jacking, no GSAP pin.
- Mobile: panels `flex-basis: 82vw`, aspect 3/4, full-bleed padding removed so next panel peeks 14%; arrows hidden (swipe + progress bar remain); links remain tappable.

#### 7. Process — stacking cards
- Base background `--cream-soft`. Header: label `HOW IT RUNS`, `h2` "Brief to report, in four steps.", note: "One person owns your account from first call to final report." (reinforces the "direct" promise without a separate Why section).
- Four cards, each `position: sticky; top: calc(96px + var(--i) * 18px)` (desktop), `min-height: 62svh` (or auto with min 420 px), `border-radius: 14px`, padding `clamp(28px, 5vw, 72px)`; inner layout: left 5 cols = giant Anton step number (`01`–`04`, `clamp(6rem, 16vw, 14rem)`, stroke or solid) + step name; right 7 cols = description + a "you get" line (deliverable) + duration hint **[COPY TO CONFIRM]**.
  - 01 **Brief** — "We get clear on goals, budget and category before a single creator name comes up." → *You get:* a scoped one-page brief. *(Call: 30 min)*
  - 02 **Shortlist** — "You get a curated set of creators matched to the brief, with rationale for each pick." → *You get:* shortlist with audience rationale. **[TURNAROUND TO CONFIRM — don't publish a number without client approval]**
  - 03 **Execute** — "We manage negotiation, briefing, content approvals and posting from our side." → *You get:* approvals in one thread, a posting calendar.
  - 04 **Report** — "A clear performance report lands after go-live — reach, engagement, and what to do next." → *You get:* post-campaign report + next-step recommendation.
- Card surfaces: 01 `--cream-soft` w/ ink border, 02 `--gold` tint, 03 `--ink` (cream text), 04 `--vermilion`-deep or `--orange` with ink text. Each card scales down slightly as the next covers it (`scale = 1 - 0.04 * stacksAbove`, driven by progress).
- Sticky stacking is **desktop/tablet only** (≥ 768 px). Below 768 px, render a plain vertical timeline with a left rule and numbered nodes (sticky stacking on small screens eats screen space and causes scroll trapping). Reduced motion → timeline on all viewports.

#### 8. Creators band
- Full-bleed `--orange` surface, `--ink` text. Top: oversized single-line outline/solid marquee `CREATOR? WE SHOULD TALK. ✳ CREATOR? WE SHOULD TALK. ✳` (Anton, `clamp(3rem, 9vw, 8rem)`, ink; 40 s linear loop, pauses on hover and when off-screen; static single line under reduced motion).
- Below: 2-column row (stack on mobile): left `h2` "Creator? We should talk." (visually hidden if the marquee line already acts as the heading—use the marquee's first instance as the real `h2` and `aria-hidden` the duplicates) + paragraph ("We're always looking to add creators across fitness, beauty, lifestyle, D2C, finance and consumer tech. No follower minimum obsession — we care more about who's actually watching you.") + CTAs: **"Join as a creator"** (ink button, cream text → `/creators`) and text link "Or email your media kit →" (`mailto:connect@conbray-net.com?subject=Creator%20application`).
- Right: a compact "What you get" ruled list (Paid brand campaigns · Long-term partnerships · No spam, no random DMs · A real person replying) and a "Who we're looking for" mono line listing all six verticals including Consumer Tech (fixes the original omission).

#### 9. Contact
- Ink, cream text. Grid 5/7: 
  - **Left:** label `START A CAMPAIGN` (gold mono), `h2` Anton `clamp(2.6rem, 5.4vw, 5rem)` "Let's put your brand in front of the right people." with orange highlight on `the right people` (cream text, large-size so contrast is fine — or ink on orange for safety; choose ink text for AA). Paragraph: "Tell us about the campaign and we'll come back with a creator shortlist and a plan — or just email or call us directly, no form required." Direct rails (each a full row, 56 px, hover underline + arrow): `connect@conbray-net.com` (mailto + copy button) · `+91 74280 64683` (tel) · "Replies within one business day, Monday–Friday." Form privacy line: "We only use these details to reply. See Privacy Policy."
  - **Right:** form card on `--cream-soft`, ink text, radius 10 px, padding `clamp(22px, 3vw, 40px)`. Details in §5.
- Footer: wordmark, one-line statement ("Creators X brands. Influencer marketing, run end to end."), columns: Work (4 cases), Company (Services, Verticals, Process, Creators), Connect (email, phone, Instagram/LinkedIn if they exist **[COPY TO CONFIRM — no socials currently in source]**), Legal (Privacy, Terms). Bottom bar: `© <year> Conbray. All rights reserved.`, `conbray.com`, and a small "Reduce motion" toggle (persists in `localStorage`, sets `data-motion="reduced"` on `<html>`).

### 3.4 Case detail pages (`/work/[slug]`)

Same shell (nav + footer). Content blocks:

1. **Case header** (ink): breadcrumb `Home / Work / HyugaLife` (visual + `BreadcrumbList` JSON-LD), mono label (category), Anton title (client), one-line outcome, then a 3-cell stat bar built **only from known facts** (see table below). If a "Read next" case exists, show a single next-case card at the bottom (never a dead end).
2. **Context** (cream): "Where they were" — 2 short paragraphs distilled from the original case description; no invented data.
3. **What we did** (cream): 3–4 steps mapped to the service rows, each with a mono index.
4. **Outputs** (ink): reel facades for that brand if available; for HyugaLife also the video testimonial.
5. **Numbers** (cream): repeat the 3 stat cells with plain-language definitions; explicitly label anything unverified as omitted.
6. **CTA band** (vermilion/orange with ink type): "Have a brief like this? → Start a campaign" + "More work" links.

Known-facts matrix (do not fill blanks with invented numbers):

| Case | Tag | Summary (source-faithful) | Stats available | Extras |
|---|---|---|---|---|
| HyugaLife | Creator Program · Wellness | Built creator program from scratch; sourcing, vetting, managing roster; ongoing 6-month partnership | `100+` creators managed · `6 mo` ongoing partnership · `Referred` another brand | Testimonial video (Drive ID `1PHeZCULVDzrQVajLHFxU_BvNYBbBj3LX`), logo |
| Mosaic Wellness | Influencer Campaign · Health & Wellness | Multi-creator campaign for GLP-1 weight-loss line; credibility & careful messaging | `Multi-creator` · `GLP-1` category (no numeric results published) | Logo |
| Flipkart | Long-Term Partnership · Live Commerce | Helping build live-commerce program; ongoing, still hands-on | `Live` commerce program · `Ongoing` partner | Logo |
| MuscleBlaze | Micro-Creator Campaign · Fitness | Via partner agency; outreach & execution across 15+ micro-creators | `15+` micro-creators · `Fitness` focus | Logo |

Editorial guardrails: the MuscleBlaze page must keep the "via a partner agency" disclosure; Mosaic Wellness copy must not imply medical claims; no page may show fabricated reach, engagement, ROAS, or sales numbers.

### 3.5 Creators page (`/creators`)

- Hero (cream): label `FOR CREATORS`, `h2` "Creators X brands. You're the first X." — or keep original "Creator? We should talk."; paragraph from original; primary CTA scrolls to the application block.
- Three ruled columns (not cards): **What we look for** (audience quality over follower count; one of six verticals; consistent posting; clear niche), **What you get** (paid campaigns, long-term partnerships, no spam, a real person), **How it works** (Apply → We review & reply **[TURNAROUND TO CONFIRM]** → Get matched to a brief → Paid, briefed, credited).
- **Application block:** short form (Name, Instagram/YouTube handle URL, Primary vertical select, Follower range select, Email, "Anything else?") with the same mailto handoff as the contact form (`subject=Creator application — <handle>`); plus a secondary link: "Prefer Google Forms? Apply here ↗" pointing to the existing form URL, preserving the client's current workflow. This gives creators two working paths with no backend.
- FAQ (4–5 `<details>`; optional FAQPage JSON-LD): "Do I need 100k followers?" (No — audience quality matters more), "Are campaigns paid?", "Who pays and when?" **[COPY TO CONFIRM]**, "What niches?", "How do I hear back?".
- Footer CTA: back to brand side ("Brand looking for creators? Start a campaign →").

---

## 4. Motion system

### 4.1 Principles

- Animate only `transform` and `opacity`; animate `grid-template-rows` only for the services accordion. Never animate `top/left/width/height`.
- Easing: standard `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out-expo-ish); UI hovers `150–200 ms`; reveals `450–650 ms`; no bounces except the tiny magnetic spring.
- Everything below the fold uses `whileInView` + `viewport={{ once: true, margin: '0px 0px -12% 0px' }}`. Above-the-fold hero uses **CSS keyframe animations** (not JS) so it starts before hydration.
- Breakpoint gate for all scroll-scrubbed/pinned effects: **enabled only at `min-width: 1024px`**; between 768–1023 px reduce to simple reveals; below 768 px simple reveals + native horizontal scroll.
- `prefers-reduced-motion: reduce` **or** `data-motion="reduced"` on `<html>`: all transforms/scrubs/tickers/auto-marquees/counters are replaced by static end states; pinned sections become normal flow; durations effectively 0 for opacity-only fades. Implement one hook `useMotionPrefs()` returning `{ reduced, finePointer, isDesktop }` via `useReducedMotion()` + `matchMedia`.
- Pause every loop when its element is off-screen (`useInView`) and when `document.hidden`.
- Loading states: there is **no spinner or preloader**. The page is static; first paint shows final text immediately with the hero reveal playing over it (so with JS disabled or reduced motion, the hero is simply visible — never `opacity: 0` in server HTML unless animated by CSS with a `no-js`/reduced-motion override).

### 4.2 Signature moments

#### M1 — Hero word-reveal (load, above the fold)
- **Markup:** each line is a `span.line` (`display: block; overflow: clip; padding-block: 0.04em; margin-block: -0.04em`); each word is a `span.word` (`display: inline-block; will-change: transform`). `.hl` block sits inside its word span so the orange box rises with the word.
- **Sequence:** words within a line stagger `45 ms`; line 1 starts at `t = 120 ms`; line 2 starts at `t = 300 ms`; line 3 at `t = 480 ms`; highlight `.hl` background wipe (scaleX 0→1 from left, 260 ms, `cubic-bezier(0.65,0,0.35,1)`) starts at `t = 780 ms`; subline fades/rises 16 px at `t = 620 ms`; CTAs at `720 ms`; proof notes at `820 ms`; ticker strip slides in from bottom at `t = 300 ms` (500 ms).
- **Word animation:** `from { transform: translate3d(0, 108%, 0) rotate(2deg) } to { none }`, 720 ms, easing above. CSS keyframes `word-rise` with `animation-delay: calc(var(--d) * 1ms)` set inline per word. No JS measurement needed.
- **Scroll hand-off (desktop only):** over scrollY `0 → 60vh`, the `h1` translates up by ≤ 12% and fades to 0.35; the hero ticker strip stays. Implement with `useScroll({ target: heroRef, offset: ['start start', 'end start'] })` + `useTransform` + `useSpring({ stiffness: 120, damping: 30 })`.
- **Reduced motion:** no transforms; words visible at `opacity: 1` immediately; highlight box present from first paint. Guard the CSS animation with `@media (prefers-reduced-motion: no-preference)`.
- **Fallback:** if fonts load late, `font-display: swap` may cause a reflow of word spans once; sizes are set in `rem`/`vw` only so the layout shift is minimal. Do not hide text waiting for JS.

#### M2 — Scroll-velocity ticker (hero strip + creators marquee)
- **Implementation (`useVelocityTicker` hook):** one `requestAnimationFrame` loop per ticker, paused via `useInView`. State: `offsetRef`, `dirRef`, `lastVelocityRef`.
  - Base speed `base = 36 px/s` (hero) / `48 px/s` (creators, opposite direction). `speed = clamp(base + velocityBoost, 12, 220)`; `velocityBoost = clamp(scrollVelocity * 0.18, -160, 160)`, where `scrollVelocity` is px/ms smoothed with exponential damping `0.88` per frame. Scroll direction sign flips a row's direction multiplier for 400 ms before easing back to +1 (or keep direction constant and only modulate speed — simpler and calmer; **recommended: modulate speed only**).
  - Translate a track containing 2 identical copies of the item list by `-(offset % halfWidth)`; track is `aria-hidden="true"`; accessible list of items exists in the DOM (Proof band or Verticals section).
  - On `pointerdown`/hover, lerp speed toward `0.25 × base`; on release resume. Optional drag (`drag="x"`) omitted for the hero to keep it purely decorative.
- **Reduced motion:** animation loop never starts; items render as a static, wrapping flex row (hero strip becomes a single-line wrapped list of verticals; creators marquee becomes one static line).
- **Perf:** single `transform: translate3d()` per frame on one element; duplicate list only once; total track width ≤ 6,000 px.

#### M3 — Proof counter band (scroll-linked counters)
- **Trigger:** Proof section `whileInView` once, `amount: 0.4`. Each numeric stat uses `useMotionValue(0)` → `animate(mv, target, { duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: index * 90 })`; render via `useMotionValueEvent` + `useTransform(v => Math.round(v))`. Targets: `50` → displays `50+`; `6`; `100` → `100+`; `01` stays static (don't count to 1). Honor a `prefix/suffix` field in data.
- **Layout stability:** reserve width with `font-variant-numeric: tabular-nums` and fixed `min-width` per value or an invisible final-value sizer (`visibility: hidden` copy in the same grid cell) so the number never jitters.
- **Optional scroll-linked variant (if it feels better in review):** numbers count with `useScroll({ target: bandRef, offset: ['start 85%', 'start 35%'] })` → `useTransform(progress, [0, 1], [0, target])`; pick **one** implementation, not both. Recommendation: time-based on first view (more legible, less dependent on scroll speed).
- **Reduced motion:** render final values directly (SSR markup already contains the final number; JS only overrides when motion is enabled). This also guarantees the numbers are in the HTML for SEO/crawlers.
- **Sub-motion:** 1 px dividers draw in (`scaleY 0→1`, 400 ms, stagger 60 ms).

#### M4 — Featured case pinned reveal (desktop ≥ 1024 px)
- **Structure:** `caseRef` outer section (height `240vh`), inner sticky stage. `const { scrollYProgress } = useScroll({ target: caseRef, offset: ['start start', 'end end'] })` wrapped in `useSpring(..., { stiffness: 150, damping: 30, restDelta: 0.001 })`.
- **Mapped ranges:**
  - Media panel scale: `p 0 → 0.15` from `0.94 → 1`; `p 0.08 → 0.35` media panel `y: 0 → -8%` and border-radius `14px → 4px` (skip radius animation if it costs perf; use opacity crossfades).
  - Layer 1 (logo tile) opacity `1 → 0` over `p 0.26–0.36`; `scale 1 → 1.06`.
  - Layer 2 (testimonial/video facade) opacity `0 → 1` over `p 0.30–0.40`, `y: 28px → 0`.
  - Layer 3 (reel stack) opacity `0 → 1` over `p 0.62–0.72`, `y: 28px → 0`.
  - Right column content blocks (`CaseText`): each block uses its own `useScroll` with `offset: ['start 78%', 'start 46%']` for opacity `0→1` and `y: 24→0` (no scrub needed — in-view once is fine; keep the scrub only for the media layers).
  - Progress hairline on the stage's left edge or bottom: `scaleX = p`.
- **End state (`p ≥ 0.92`):** stage unpins normally; ensure no blank gap below (the extra 140vh of scroll height is intentional; test on 1440×900 and 1280×720).
- **Mobile/reduced motion fallback:** static stacked layout (§3.3 #4) with `whileInView` fade-ups; the media layers become three consecutive blocks (logo tile → testimonial video facade → outputs).
- **LCP note:** the featured case is below the fold; no image in it may be `priority`.

#### Accents (not signature moments, but specified)

- **A1 — Magnetic primary CTA** (`MagneticButton`): wraps primary buttons in nav, hero, featured case, contact. Pointer move within a `120 px` radius of the button center: offset = `(dx, dy) × 0.22`, clamped to `±10 px`, applied to inner span via `useMotionValue` + `useSpring({ stiffness: 260, damping: 22, mass: 0.5 })`; arrow icon gets an extra `+4 px` toward the pointer. Disabled on `pointer: coarse` and reduced motion. On hover (all devices with hover): background shifts `--vermilion → #C93217`, arrow translates 4 px. No scale on `:active` below 0.98 (avoid layout shift).
- **A2 — Process stacking cards:** cards are CSS sticky; JS only sets `scale` of each covered card (`1 - 0.035 × cardsStuckAbove`, from `useScroll` per card) and optional opacity of a card's number as the next card covers it. Disabled < 768 px and reduced motion. Keep `will-change: transform` only while section in view.
- **A3 — Work index hover preview:** cursor-following preview card on pointer: fine devices; `translate` spring (`stiffness 220, damping 28, mass 0.4`); appears 120 ms after row hover, crossfades content per row; hidden when pointer leaves the list. On keyboard focus, show the 64 px logo inline in the row instead (no floating card follows keyboard focus). Disabled on coarse pointers and reduced motion (inline tiles shown instead).

### 4.3 Interaction & route states

| State | Spec |
|---|---|
| Hover (links) | Underline draws left→right `scaleX 0→1`, 200 ms; arrows nudge 4 px. Buttons: background color change 150 ms + arrow nudge. |
| Hover (rows/cards) | Background tint or inset border, 180 ms; no lift/scale on cards (keeps editorial feel). |
| Focus-visible | `outline: 2px solid var(--vermilion); outline-offset: 3px; border-radius: 2px` — on ink surfaces use `--gold-on-ink` via `:where(.on-ink) :focus-visible`. |
| Mobile menu | Overlay opacity 0→1 180 ms; links translateY 18px→0 + opacity, 420 ms, stagger 45 ms; close instant-ish 140 ms. Reduced motion: appear/disappear. |
| Accordion (Services) | `grid-template-rows: 0fr → 1fr` 260 ms + panel opacity 200 ms; glyph rotates 45°; only one open at a time; opened panel scrolls into view if its header is above the fold edge. |
| Work index preview | Fade 0→1 120 ms, translate spring; hide 100 ms. |
| Form pending | Button label → "Sending…", spinner (12 px ring, 900 ms linear rotate; static "Sending…" under reduced motion), button disabled, `aria-busy="true"`. Minimum visible 500 ms to avoid flicker; if truthful mailto-only handoff, label "Preparing your brief…". |
| Form success | Height-stable swap to success panel: check-mark stroke draw 400 ms (skipped under reduced motion) + heading "Your brief is ready to send."; the panel is focused (`tabIndex=-1`) so SR users land on it. |
| Form error | Status region updates; panel shake is **not** used; error box gets a 2 px vermilion left border; focus moves to first invalid field. |
| Route transitions (detail pages) | Only a 200 ms `opacity` fade-in on page content via `template.tsx`; scroll position resets to top on `pathname` change; no exit animations (keeps navigation instant). |
| Scroll reveals | `Reveal` component: opacity 0→1, y 24px→0, 560 ms, `cubic-bezier(0.22,1,0.36,1)`; `delay` stagger 60 ms for siblings, max 3 siblings staggered. Headings mask-reveal line by line (same `word-rise`-style clip, 600 ms) only for section `h2`s — optional, keep to ≤ 6 total on page. |

---

## 5. Conversion system

### 5.1 CTA vocabulary (locked strings)

| Context | Label | Destination |
|---|---|---|
| Nav (desktop + mobile menu), mobile sticky bar | `Start a campaign` | `#contact` |
| Hero primary | `Get a proposal` | `#contact` |
| Hero secondary | `See the work` | `#work` |
| Service rows, verticals panels, case pages, contact-adjacent links | `Start a campaign` (or `Brief us in <vertical> →` / `Have a brief like this? Start a campaign`) | `#contact` (+ preselect category) |
| Featured case secondary | `Read the full case` | `/work/hyugalife` |
| Work rows | (row itself) + arrow `↗` | `/work/[slug]` |
| Creators primary | `Join as a creator` | `/creators` |
| Creators secondary | `Or email your media kit` | `mailto:` with subject |
| Form submit | `Send brief` | see 5.4 |
| Form mailto action | `Open email draft` (primary) / `Copy brief` (secondary) | mailto / clipboard |
| Banned labels | `Learn more`, `Submit`, `Click here`, `Get in touch` (as a button label without context), `Explore` without object | — |

Microcopy rules: every primary button gets 2–4 word action + object; every CTA section states what happens next and when ("Replies within one business day, Monday–Friday.").

### 5.2 Sticky nav & mobile behavior (summary of contract)

Covered in §3.3 #0. Acceptance checks: (1) transparent at top, compact + blurred after 48 px, hides down / shows up after 480 px; (2) always reachable by keyboard; skip link is first tab stop; (3) mobile menu locks scroll, traps focus, closes on Escape/route/anchor click and restores focus; (4) sticky mobile CTA bar appears only after the hero, hides over `#contact`, respects safe-area insets, and never overlaps the cookie/status region; (5) `scroll-margin-top: 84px` on `#work`, `#featured`, `#services`, `#verticals`, `#process`, `#creators`, `#contact`.

### 5.3 Contact form UX

**Fields** (all visible labels above inputs, never placeholder-only):

| Field | Type | Required | Rules / notes |
|---|---|---|---|
| Full name | text | yes | 2–80 chars, `autocomplete="name"` |
| Work email | email | yes | RFC-lite regex + typo hints for `.con`/`.cmo`; `autocomplete="email"`, `inputmode="email"` |
| Brand / company | text | yes | 2–80 chars, `autocomplete="organization"` |
| Phone | tel | no | 7–15 digits after stripping spaces/+/-; `autocomplete="tel"`, `inputmode="tel"`; helper "Optional — faster if we need to clarify the brief." |
| Category | select | yes (default `Select…`) | options: Fitness & Nutrition, Lifestyle, Beauty, D2C, Finance, Consumer Tech, Something else |
| Budget range | select | no (default `Not sure yet`) | `Under ₹1 Lakh`, `₹1L – ₹5L`, `₹5L – ₹20L`, `₹20L+`, `Not sure yet`. Never block submission for budget. |
| Campaign brief | textarea | yes | 20–1,500 chars, counter appears past 1,200, helper "Goals, timeline, and what success looks like — two or three lines is plenty." |
| Honeypot | hidden text | — | name `website`, `tabIndex=-1`, `autoComplete="off"`, wrapped in `aria-hidden`; if filled, silently show success without sending |

Consent line under the button: "We'll only use these details to reply about your campaign. No lists, no spam." with Privacy Policy link. (Client to confirm if a formal consent checkbox is needed under India's DPDP Act — not blocking for a B2B mailto workflow, but flag it.)

**Validation behavior:**
- Validate on blur; after first error on a field, re-validate on change. On submit, validate all and move focus to the first invalid field + announce error summary via `role="alert"`.
- Error markup: input `aria-invalid="true"` + `aria-describedby="<id>-error"`; message below field in `--vermilion` 14 px with a 12 px warning glyph; 2 px vermilion border on input.
- Never rely on the browser's native validation bubble alone (`noValidate` on the form).
- Keyboard: Enter submits from inputs; textarea Enter adds newline; selects open natively.

**Submission flow (no backend):**

```
submit → validate → build plain-text brief →
  if NEXT_PUBLIC_FORM_ENDPOINT is set: POST JSON (fetch, 10s timeout, AbortController)
     ├─ 2xx → success state "Brief received" (no mailto needed)
     └─ error/timeout → error state with retry + mailto fallback
  else (default): success handoff state:
     heading "Your brief is ready to send."
     body  "We've prepared an email to connect@conbray-net.com. Open it in your email app and hit send — or copy the brief into an email yourself."
     primary: [Open email draft]  → mailto:connect@conbray-net.com?subject=Campaign brief — <Company> (<Category>)&body=<encoded brief>
     secondary: [Copy brief]      → clipboard.writeText(brief); label → "Copied ✓" for 2 s; announce via live region
     tertiary: connect@conbray-net.com (mailto link) · +91 74280 64683 (tel link)
     "Start over" text button resets the form
```

- The mailto body includes: Name, Company, Email, Phone, Category, Budget, Brief, and a `Sent from conbray.com` line. Keep total URL under 2,000 chars: if the encoded body exceeds ~1,700 chars, route through the Copy brief path with a note and cap the textarea at 1,200 chars. Subject is prefilled; no recipient guessing.
- `form` has `action="mailto:connect@conbray-net.com" method="post" enctype="text/plain"` only as a **no-JS native fallback**; with JS the button is `type="submit"` handled above.
- Pending state: disabled button, "Preparing your brief…" + spinner, `aria-busy`. If endpoint POST is active, label is "Sending brief…".
- Success state uses `role="status"` live region already in DOM; move focus to the panel heading. Error state uses `role="alert"`, keeps all entered values, shows retry and direct email/phone.
- Analytics: `brief_submit` (method: `mailto` | `endpoint`), `brief_success`, `brief_error`, `copy_brief_click`, `open_email_draft_click`, `form_field_error` (field name only).
- **No auto-opening `window.location = mailto:`** on submit — pop-up blockers and webmail users get confused; the explicit "Open email draft" button is the primary action in the success panel. (Exception: if the endpoint is unset, we could attempt auto-open once and still show the panel; recommended to keep it explicit and test both — the explicit button is the safer default.)

**Real backend option (documented, off by default):** set `NEXT_PUBLIC_FORM_ENDPOINT` to a Formspree/Web3Forms/Basin URL or a Vercel Function/Route Handler that emails via Resend. The README documents this in 10 lines; no code change required.

### 5.4 Direct contact rails

- `connect@conbray-net.com` — `mailto:` link with `?subject=Campaign%20enquiry` + copy button (clipboard + "Copied" state). If the client confirms a `@conbray.com` mailbox, update `siteConfig.email` in one place.
- `+91 74280 64683` — `tel:+917428064683`, displayed as `+91 74280 64683`; `aria-label="Call Conbray at +91 74280 64683"`.
- Persist these in `lib/site.ts` (`siteConfig`) and consume in nav, contact, footer, JSON-LD, mailto builders, and creators page. Never hardcode twice.
- WhatsApp: not in the original — do not add without client confirmation.

### 5.5 Creator flow

- Primary: `/creators` (application + Google Form fallback link). Secondary: `mailto:connect@conbray-net.com?subject=Creator%20application` prefilled from the creator form. Preserve the existing Google Form URL as `siteConfig.creatorFormUrl`.
- The creators page must set expectations honestly: what happens after applying (review → reply → matched to a brief), and only mention things Conbray can stand behind. **[COPY TO CONFIRM: reply window, payment terms.]**

---

## 6. Technical architecture

### 6.1 Recommendation: Next.js App Router, fully static

| Option | Verdict |
|---|---|
| **Next.js 15 (App Router) + TypeScript, static rendering, Vercel** | **Recommended.** `next/font` self-hosts fonts with zero layout shift; `next/image` handles case logos/OG; metadata API + `sitemap.ts`/`robots.ts`/`opengraph-image` are first-class; detail pages via `generateStaticParams`; future server actions/Route Handlers for the form are a 20-line addition; zero-config Vercel deploys with preview URLs. |
| Vite + React static | Viable and lighter, but requires hand-rolling metadata-per-route (no native per-route head for static HTML without extra plugins), image pipeline, font self-hosting, and sitemap. Saves little for a 9-route marketing site. |
| Astro | Great for content sites, but the team/agent already builds React + Motion and the form/case interactivity is React-shaped. Not needed. |

**Rendering:** all routes statically generated at build (`output` default). No ISR, no middleware, no database, no server code required. The only client components are those that need interactivity (nav, hero ticker, counters, featured case pin, accordion, verticals strip, reels/video facades, forms, motion toggle).

### 6.2 Dependencies (keep it short)

| Package | Why |
|---|---|
| `next` (15.x), `react`, `react-dom`, `typescript` | Framework |
| `tailwindcss` v4 + `@tailwindcss/postcss` | Styling with tokens in `@theme`; keep global CSS for keyframes and base rules |
| `motion` (v12+, `motion/react`) | Framer Motion successor — `useScroll`, `useTransform`, `useSpring`, `useInView`, `useReducedMotion`, `AnimatePresence`, `MotionConfig reducedMotion="user"`. One animation library only. |
| `next/font` (built in) | Anton, Work Sans, DM Mono |
| `react-hook-form` + `zod` + `@hookform/resolvers` | Typed validation; ~14 KB gz combined; no hand-rolled form state bugs |
| `clsx` (optional) | Class merging |
| Dev: `eslint` (next config), `@playwright/test` (or manual QA), `@axe-core/playwright` | A11y/smoke checks in CI |

Not needed: GSAP, Lenis/smooth-scroll libraries (native scroll + `scroll-behavior` is enough; scroll-jacking is explicitly avoided), Lottie, animation CSS frameworks, icon packages (inline 5–6 SVGs: arrow, play, phone, mail, copy, close, menu, check), CMS, analytics SDK beyond optional Vercel Analytics.

### 6.3 File structure

```
app/
  layout.tsx                 # fonts, metadataBase, JSON-LD, MotionProvider, skip link
  template.tsx               # 200ms opacity enter for route changes
  page.tsx                   # homepage (server component composing sections)
  globals.css                # tokens, base, keyframes, reduced-motion guards
  work/[slug]/page.tsx       # case detail (generateStaticParams, generateMetadata)
  creators/page.tsx
  privacy-policy/page.tsx
  terms/page.tsx
  not-found.tsx
  opengraph-image.tsx        # optional dynamic OG (or static /public/og/*.jpg)
  sitemap.ts, robots.ts, manifest.ts
components/
  layout/Navbar.tsx (client), MobileMenu.tsx, StickyMobileCta.tsx, Footer.tsx, MotionProvider.tsx
  home/Hero.tsx (server + HeroTicker client), ProofBand.tsx, WorkIndex.tsx (client preview),
       FeaturedCase.tsx (client pin), Services.tsx (client accordion), Verticals.tsx (client strip),
       Process.tsx (client stack), CreatorsBand.tsx (client marquee), Contact.tsx (client form)
  ui/Wordmark.tsx, Button.tsx, MagneticButton.tsx, Eyebrow.tsx, SectionTitle.tsx, Reveal.tsx,
     ReelCard.tsx, VideoTestimonial.tsx, StatNumber.tsx, VideoModal.tsx, CopyButton.tsx
  forms/ContactForm.tsx, CreatorForm.tsx
  seo/JsonLd.tsx
lib/
  site.ts                    # siteConfig: url, email, phone, creatorFormUrl, socials?
  cases.ts                   # CaseStudy[] typed data (slug, name, tag, summary, stats, logo, reels?, video?)
  services.ts, verticals.ts, process.ts, stats.ts, faqs.ts
  brief.ts                   # buildBrief(values), mailtoHref(subject, body), char limits
  analytics.ts               # track(event, props) no-op without provider
  motion.ts                  # easings, durations, useMotionPrefs
public/
  images/clients/*.webp, images/og/*.jpg, images/posters/*.webp, icon.svg, favicon.ico, apple-icon.png
```

Data lives in `lib/*.ts` typed modules — the homepage, detail pages, JSON-LD, and sitemap all read from one source so numbers never drift. **No copy is duplicated between homepage and detail pages.**

### 6.4 Fonts, images, embeds

- **Fonts:** `next/font/google` in `layout.tsx`; variables `--font-display`, `--font-body`, `--font-mono`; `display: 'swap'`; `preload: true` for Anton + Work Sans; DM Mono can be `preload: false` (labels only) or preload if above-the-fold (hero uses mono eyebrow → preload it too; total 3 preloads). Subset `latin` and `latin-ext` (Anton/Work Sans) for ₹ and typographic quotes.
- **Images:** local files in `/public/images/...`; use `next/image` with explicit `width`/`height`, `sizes`, and WebP sources; case logos: `sizes="(max-width: 768px) 64px, 160px"`. Pre-convert source assets once (`sharp`) to WebP and trim the transparent/cream padding off the wordmark. The hero contains **no raster image**, so LCP is text — the fastest possible LCP.
- **OG images:** one per route type (home, case default, creators); generated via `ImageResponse` with brand colors and Anton (load font file via `fetch(new URL(...))` at build) or static exports. Always set `openGraph.images` width/height/alt.
- **Reels/Drive video:** facades only. `ReelCard` state `idle → playing`; on click render `<iframe src="https://www.instagram.com/reel/<id>/embed" loading="lazy" title="..." allowFullScreen />` inside the 9:16 frame; always show `Watch on Instagram ↗` (`https://www.instagram.com/reel/<id>/`) beneath. `VideoTestimonial` opens a modal `<dialog>` with the Drive preview iframe (`https://drive.google.com/file/d/<id>/preview`), autoplay not required; modal traps focus, closes on Escape/backdrop, returns focus; fallback link `https://drive.google.com/file/d/<id>/view`. Verify reel URLs load before launch; replace any removed reel with a static poster + link.
- **Headers/security (`next.config.ts`):** `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `X-Frame-Options: SAMEORIGIN` (or CSP `frame-ancestors 'self'`), plus a report-only CSP allowing `frame-src https://www.instagram.com https://drive.google.com https://www.google.com`, `img-src 'self' data: https://*.cdninstagram.com https://*.fbcdn.net`, `script-src 'self' 'unsafe-inline' https://www.instagram.com` (report-only first; tighten after verifying embeds).
- **Performance:** no `framer-motion` in server components; import only what's used (`motion/react` is tree-shakeable); keep client component boundaries at the section level so static text remains server-rendered (important for SEO and LCP). Target first-load JS ≤ 130 KB gzip on `/` (Motion ~34 KB, RHF+zod ~14 KB, React+Next runtime ~90 KB).

### 6.5 SEO, metadata, domain

- **Domain:** set `siteConfig.url` from `process.env.NEXT_PUBLIC_SITE_URL ?? 'https://conbray.com'` and use it for `metadataBase`, canonical, `og:url`, sitemap, robots, JSON-LD. Add `vercel.json` 301 redirects if the client chooses `conbray-net.com` instead. **Action for client:** (a) confirm permanent domain; (b) point the other domain with a 301 to the chosen one (the current noindex Squarespace placeholder on `conbray-net.com` must go); (c) reconcile the mailbox domain (`connect@conbray-net.com` vs `@conbray.com`); (d) move Google Search Console to the chosen domain; (e) update Google Business Profile if it exists.
- **Per-route metadata:** `title` (≤ 60 chars), `description` (140–160 chars, unique per route), canonical, `openGraph` (`type: website|article`, locale `en_IN`, siteName, images), `twitter` (`summary_large_image`, title/description/image/alt), `alternates.canonical`. Homepage title: `Conbray — Influencer Marketing Agency in India | Creators X Brands`; description: keep the original's content ("Conbray is an India-based influencer marketing agency connecting brands with a vetted network of creators across fitness, beauty, lifestyle, D2C, finance and consumer tech. 50+ brands and counting.").
- **JSON-LD (single `@graph` per page via `<JsonLd>`):**
  - `Organization`/`ProfessionalService`: `@id` `${url}/#org`, name, alternateName "Creators X Brands", url, logo (webp/png), email, telephone `+91-7428064683`, `areaServed: { "@type": "Country", name: "India" }`, `address: { "@type": "PostalAddress", addressCountry: "IN" }` (locality/street only if the client provides them **[COPY TO CONFIRM]**), `sameAs` (socials if provided), `knowsAbout` six verticals, `contactPoint` (telephone, email, contactType "sales", availableLanguage ["en","hi"]).
  - `WebSite` (`@id` `${url}/#website`, publisher → org, inLanguage `en-IN`).
  - Homepage: `ItemList` of the four case studies; case pages: `CreativeWork`/`Article` with `creator` → org, `about` brand, `BreadcrumbList`, plus `Service` items matching the four services (`serviceType`, `provider` → org, `areaServed`). Creators page: `FAQPage` from the visible FAQ `<details>`. Only mark up content that is visible on the page.
- **sitemap.ts:** `/`, 4 case pages, `/creators`, `/privacy-policy`, `/terms` with `lastModified` and sensible `changeFrequency`/`priority` (1.0 home, 0.7 work, 0.6 creators, 0.2 legal). `robots.ts`: allow all, sitemap + host. `manifest.ts`: name, short_name, theme `#EFEBDA`, icons. Favicon set: `icon.svg` (new mark or cropped wordmark glyph), `apple-icon.png` (180), `favicon.ico`.
- **Internal linking:** footer "Work" column links all 4 case pages (crawl depth 1 from home); each case page links to 2 others + home sections; anchors use real `id`s.
- **Semantics:** exactly one `h1` per page (hero on home; case name on case pages), sections use `h2` and `h3` in order; `header/nav/main/section/footer` landmarks with `aria-labelledby` pointing at section `h2`s.

### 6.6 Analytics hooks (optional, cookieless by default)

- `lib/analytics.ts`: `track(name, props?)` → no-op unless `NEXT_PUBLIC_VERCEL_ANALYTICS=1` (mount `<Analytics />` from `@vercel/analytics`) or `window.gtag` exists via `@next/third-parties/google` (`NEXT_PUBLIC_GA_ID`). Never block render; load GA with `strategy="afterInteractive"` only when the ID is set.
- Event map: `cta_click {label, location}` (nav, hero, sticky_mobile, service_row, vertical_panel, featured_case, contact, footer), `case_open {slug, location}`, `reel_play {id}`, `video_play`, `vertical_scroll {index}`, `service_open {index}`, `nav_mobile_open`, `brief_submit {method}`, `brief_success`, `brief_error`, `copy_brief_click`, `open_email_draft_click`, `copy_email_click`, `call_click`, `creator_apply_click {method}`, `outbound_click {host}`, `motion_toggle {state}`, `scroll_depth {percent: 25|50|75|100}`.
- No session recording, no ad pixels, no cookie banner needed with cookieless Vercel Analytics; if GA4 is enabled, add a minimal consent note to the privacy policy (client/legal task).

### 6.7 Accessibility checklist (WCAG 2.2 AA)

- [ ] Skip link ("Skip to content") as first focusable element; visible on focus.
- [ ] Landmarks: `header`, `nav aria-label="Primary"`, `main id="main"`, each section `aria-labelledby`, `footer`.
- [ ] Heading order: one `h1`; `h2` per section; `h3` for rows/cards; no skips (fixes original `h3 → h4` skip).
- [ ] Color contrast verified by token table §2.2 (run `axe` on `/`, `/work/hyugalife`, `/creators`); no text below 4.5:1; large display ≥ 3:1; non-text UI (inputs, focus rings, icons) ≥ 3:1.
- [ ] Keyboard: every interactive element reachable in DOM order; visible `:focus-visible` on cream (vermilion 2 px, offset 3 px) and on ink (gold-on-ink); no keyboard traps except modal/menu (with Escape).
- [ ] Mobile menu: `aria-expanded`, `aria-controls`, focus moved in, trapped, Escape closes + restores focus, background `inert` while open.
- [ ] Accordion: `<button aria-expanded aria-controls>` + panel `role="region" aria-labelledby`; arrow keys optional, Enter/Space work.
- [ ] Verticals strip: focusable scroll region with label; arrow buttons have `aria-label`s and `disabled` at ends; progress bar has `role="progressbar"` with `aria-valuenow` or is `aria-hidden` if decorative.
- [ ] Forms: visible labels, `autocomplete`, correct `type`/`inputmode`, `aria-describedby` for helper + error, `aria-invalid`, error summary `role="alert"`, success panel receives focus, required fields marked in text ("Required" or `*` with legend, not color alone).
- [ ] Iframes: every iframe has a descriptive `title`; facades are `<button aria-label="Play Instagram reel by …">`; external links `target="_blank" rel="noopener noreferrer"` with an accessible "(opens in new tab)" cue via `aria-label` or visually-hidden text.
- [ ] Media: no autoplaying video/audio; marquees pause on hover/focus and stop under reduced motion; nothing flashes > 3 times/sec.
- [ ] Reduced motion + in-app "Reduce motion" toggle persisted; honored on first paint (inline script sets `data-motion` before hydration to avoid flash).
- [ ] Touch targets ≥ 44×44 px with ≥ 8 px spacing (nav toggle, mobile links, copy button, reel buttons, select chevrons).
- [ ] Text zoom 200% and 320 px reflow: no horizontal page scroll; strip scrolls internally; hero does not clip highlighted words.
- [ ] `prefers-contrast: more` optional bonus: strengthen hairlines and muted text.
- [ ] Decorative SVGs `aria-hidden="true"`; icons that are the only label get `aria-label` on the control.
- [ ] Language: `<html lang="en-IN">`; `hreflang` not needed (single locale).
- [ ] Testing: axe (0 serious/critical), keyboard-only pass, VoiceOver/NVDA spot check of menu, accordion, form, modal; `@axe-core/playwright` in CI if CI is set up.

### 6.8 Performance & Lighthouse targets

| Metric | Target (mobile, Slow 4G, 4× CPU) |
|---|---|
| Lighthouse Performance | ≥ 90 (stretch 95) |
| Lighthouse Accessibility / Best Practices / SEO | 100 / 100 / 100 |
| LCP | ≤ 2.5 s (text hero — should land ~1.2–1.8 s) |
| CLS | ≤ 0.03 (ideally 0) |
| INP | ≤ 200 ms (field), TBT ≤ 200 ms lab |
| First-load JS (`/`) | ≤ 130 KB gzip |
| Fonts | 3 families, subset, self-hosted, total ≤ 110 KB |
| Images above the fold | none (text LCP) |
| Third-party requests on load | 0 (embeds load on click only) |
| Requests on load | ≤ 14 |

Budget enforcement: `next build` output reviewed for route sizes; Lighthouse CI or manual run against the Vercel preview before handoff; check reduced-motion and 360 px width in the same pass.

### 6.9 QA / acceptance checklist

**Functional**
- [ ] Every CTA string resolves to the right target; all nav/footer anchors work from `/` and from detail pages (anchor links from detail pages should navigate to `/#contact` etc., never to a missing `#contact` on the detail page).
- [ ] Contact form: empty submit → inline errors + focus on first invalid; valid submit without endpoint → success panel; mailto link and copy work; Start over resets; endpoint mode tested with a dummy URL.
- [ ] Creator form: same handoff; Google Form link intact.
- [ ] Mobile menu open/close/Escape/scroll-lock/anchor navigation.
- [ ] Reels and video open/close with keyboard; Escape closes modal; focus restored.
- [ ] `NEXT_PUBLIC_SITE_URL` unset → canonical is `https://conbray.com/...`; preview deploy override works.

**Visual breakpoints:** 360, 390, 430, 768, 1024, 1280, 1440, 1920 px; no horizontal overflow at 320 px; hero highlight never clips at any width; Wordmark crisp at 24–28 px height; process cards readable at 768 px; pinned case tested at 1280×720 and 1440×900.

**Motion:** audit with OS reduced-motion on; toggle in footer; verify loops stop off-screen (Performance tab: no rAF while scrolled away); scroll at 60 fps on a mid-tier laptop; no layout shifts when counters run.

**Content:** no "coming soon"; no lorem ipsum; no invented metrics; tags match the known-facts matrix; legal pages live and linked; "50+" claim and logos cleared by client.

---

## 7. Open questions for the client (do not block the build; use placeholders/mark as COPY TO CONFIRM)

1. **Permanent domain** — `conbray.com` or `conbray-net.com`? This decides canonical, sitemap, OG, JSON-LD, and mailboxes. (Default in code: `conbray.com`.)
2. **Email domain** — keep `connect@conbray-net.com` or move to `connect@conbray.com`?
3. **Founding year / "since" date** for the 50+ claim, and whether all 11 listed brands can be shown publicly as "worked with or partnered alongside." Logo usage rights for each brand mark.
4. **Testimonial pull quote** — exact approved wording from HyugaLife (and permission to host the video outside Google Drive, ideally as an optimized MP4/WebM in `/public`).
5. **Process timings** — shortlist turnaround and campaign cadence (only publish if the team can consistently meet them).
6. **Creator terms** — response window, payment terms to mention on `/creators`.
7. **Social handles** for `sameAs`/footer (none exist in the current source).
8. **Form backend** — is a hosted form endpoint (Formspree/Web3Forms/Vercel Function + Resend) desired at launch, or ship with mailto-only?
9. **Case depth** — any real results for Mosaic Wellness, Flipkart, MuscleBlaze (reach, engagement, sales, campaign dates) that can replace the qualitative stats. If yes, add them to `lib/cases.ts`; if no, keep the honest qualitative labels.
10. **Reel availability** — confirm the five Instagram reels are still public and can be embedded; confirm permission for posters.

---

## 8. Build order (suggested)

1. Scaffold Next.js + Tailwind v4 + fonts + tokens + `Wordmark` + `siteConfig`/`lib/*` data files.
2. Layout shell: Navbar + MobileMenu + StickyMobileCta + Footer + MotionProvider + reduced-motion toggle + metadata/JSON-LD/sitemap/robots.
3. Homepage sections in narrative order with static styling and mobile layouts first (no motion), verifying copy and hierarchy at 390/768/1440.
4. Convert assets (logo webp/wordmark, OG, posters), wire `next/image`, reel/video facades.
5. Add motion in this order: M1 hero → Reveal primitives → M3 counters → M2 tickers → M4 pinned case → A2 process stack → A1 magnetic → A3 work preview.
6. Contact + creator forms with validation and mailto/endpoint logic.
7. Case detail pages + `/creators` + legal pages + 404.
8. QA pass (§6.9), Lighthouse run, axe run, reduced-motion pass, broken-link crawl, deploy preview on Vercel.
