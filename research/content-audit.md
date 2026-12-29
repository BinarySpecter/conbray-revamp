# Conbray — Content & Brand Audit

**Audit date:** 29–30 December 2026 (UTC)  
**Primary source of truth:** [https://conbray.com/](https://conbray.com/) — live HTTP 200, `Last-Modified: Wed, 14 Oct 2026 06:26:19 GMT`. Byte-identical to the local snapshot at `research/original/index.html` (50,682 bytes).  
**Secondary check:** [https://conbray-net.com/](https://conbray-net.com/) — currently a Squarespace “Coming Soon / under construction” page (see §2.2).  
**Also crawled:** `/script.js`, `/styles.css`, `/privacy-policy.html`, `/terms.html`, `/robots.txt`, `/sitemap.xml`, `/404.html`, `/contact.php` (non-destructive GET/OPTIONS/empty POST only), every local image, all outbound links, all five Instagram embeds, the Google Drive testimonial, and the Google Form.  
**Rule used throughout:** anything marked **VERIFIED** means *“stated on the site or directly observable in the site’s own assets/pages.”* It does not mean independently audited. Anything not stated on the site is kept separate under **Missing / unknown** or **Off-site signals (not on site)**.

---

## Contents

1. [Executive summary — the 10 facts that matter most](#1-executive-summary--the-10-facts-that-matter-most)
2. [Crawl map & technical findings](#2-crawl-map--technical-findings)
3. [Brand system observed](#3-brand-system-observed)
4. [Complete content inventory (verbatim)](#4-complete-content-inventory-verbatim)
5. [Verified facts vs. missing / unknown data](#5-verified-facts-vs-missing--unknown-data)
6. [Inconsistencies, typos, broken & fragile data](#6-inconsistencies-typos-broken--fragile-data)
7. [Redesign guardrails](#7-redesign-guardrails)
8. [Copy bank — refined lines with no new facts](#8-copy-bank--refined-lines-with-no-new-facts)
9. [Method, limitations & source log](#9-method-limitations--source-log)

---

## 1. Executive summary — the 10 facts that matter most

1. **Conbray is an India-based influencer marketing agency** (“Creators X Brands” / logo tagline “creators X brands”) that plugs brands into a **vetted creator network across six verticals**: Fitness & Nutrition, Lifestyle, Beauty, D2C, Finance and Consumer Tech. It runs campaigns end to end and positions itself against agency layers and hand-offs.
2. **Headline proof points on the site are: “50+ brands we’ve worked with,” “6 verticals covered,”** and **“Direct — no layers between brief and execution.”** Only **11 brand names** are actually displayed on the page (4 case studies + 7 names in “Also in the mix” + “+ more”), so the “50+” claim needs client confirmation and a clear definition of “worked with.”
3. **Four case studies are published, with only three real numeric proof points between them:**
   - **HyugaLife** — creator program built from the ground up; roster grown to **100+ creators**; **ongoing six-month partnership**; badge: **“Referred us to another brand.”**
   - **Mosaic Wellness** — multi-creator influencer campaign for its **GLP-1 weight-loss line** (no metrics given).
   - **Flipkart** — ongoing, long-term help building its **live-commerce program** (no metrics given).
   - **MuscleBlaze** — contributed via a **partner agency**, running outreach and execution across **15+ micro-creators** in fitness (no metrics given).
4. **A real video testimonial exists, and it is richer than the page admits.** The page only says “Hear it straight from the HyugaLife team…” and embeds a Google Drive file (`IMG_2586.MP4`, 54.6 s, 4K portrait, 189 MB). The speaker identifies himself on camera as **Gaurav Ojha from HyugaLife**; he discusses creator scouting, **Tier 2 and Tier 3 cities**, fast turnaround, communication and recommends Conbray to early-stage startups. *(Name/title and quotes need client confirmation before publication; see §4.5 and §5.3.)*
5. **The five embedded Instagram reels are not five different clients.** They break down as: **two HyugaLife** reels (one co-authored by @thehyugalife), **one GLP-1 educational reel** co-authored by @theabsolutescience (Dr. Abhinav Garg), **one MuscleBlaze** reel, and **one Hkvitals** supplement reel — and **Hkvitals is not named anywhere else on the site**. Every reel is labelled only “Creator collab” with a number (01–05).
6. **The site’s second brand name is “conbray-net.com.”** Canonical URL, Open Graph/Twitter URLs, JSON-LD URL, sitemap, robots.txt, privacy policy and terms all point to **conbray-net.com**, while the actual live site is served at **conbray.com** (and `www.conbray.com`). `conbray-net.com` currently shows a Squarespace “under construction” page and returns HTML for `/images/og-image.jpg`, so **social share images, canonical signals and sitemap are broken**.
7. **Contact details are: `connect@conbray-net.com` and `+91 74280 64683`.** The contact form posts to `contact.php`, has four input fields, two dropdowns and a message box, and promises **“We reply within one business day.”** No social profile is linked anywhere on the site, and JSON-LD `sameAs` is empty.
8. **“Also in the mix” is deliberately soft proof, not a client logo wall.** Names are **HealthKart, Alpino, Pintola, Rareism, Bear House, Purple, Brillare, + more**, explicitly qualified as *“Consults, one-off collabs, and conversations still in motion.”* They must never be upgraded to “clients” or “trusted by” without permission and evidence.
9. **The creator funnel is an external Google Form titled “Being a Conbray creator is soo cool :)”** (sic), with four required fields and no description. It has no niche selector, city or follower-count field; it clashes in tone with the site; and the creator section lists **five** verticals (omitting Consumer Tech) vs. six everywhere else.
10. **The legal pages are out of date with the live experience.** Both are dated **September 2026**, name `conbray-net.com`, and the privacy policy says there are no cookies, tracking pixels or third-party analytics — while the homepage loads Google Fonts, Google Drive and Instagram embeds, which issue third-party requests. The policy also says form enquiries go “directly to our team email inbox,” while the live form posts to `contact.php` (delivery not verified).

**Most urgent pre-launch fixes:** domain/canonical/OG/sitemap; written confirmation of the “50+ brands” claim; testimonial identity/quote/captions + compressed video; reel attribution and Hkvitals decision; legal-page review; branded creator form.

---

## 2. Crawl map & technical findings

### 2.1 Pages and files on `conbray.com`

| URL | HTTP | Content-Type | Size | Notes |
|---|---|---|---|---|
| `https://conbray.com/` | 200 | HTML | 50,682 B | Homepage; byte-identical to `research/original/index.html`; inline `<style>` + `<script src="script.js">` |
| `https://www.conbray.com/` | 200 | HTML | 50,682 B | Serves same page, **no redirect** to apex |
| `https://conbray.com/index.html` | 200 | HTML | 50,682 B | Same page, no redirect to `/` |
| `https://conbray.com/privacy-policy.html` | 200 | HTML | 5,226 B | `noindex, follow`; loads external `styles.css?v=20261014` |
| `https://conbray.com/terms.html` | 200 | HTML | 5,177 B | `noindex, follow`; loads external `styles.css?v=20261014` |
| `https://conbray.com/404.html` | 200 | HTML | 1,582 B | Custom 404 content; missing URLs correctly return HTTP 404 with this document |
| `https://conbray.com/styles.css` | 200 | CSS | 25,286 B | Carries the same rules as the homepage’s inline CSS (stripped content identical; only leading/trailing newlines differ); linked only by legal and 404 pages with `?v=20261014` |
| `https://conbray.com/script.js` | 200 | JS | 1,427 B | Footer year, mobile nav toggle, contact-form AJAX submit |
| `https://conbray.com/robots.txt` | 200 | text/plain | 69 B | `Allow: /`; points Sitemap to `https://conbray-net.com/sitemap.xml` |
| `https://conbray.com/sitemap.xml` | 200 | XML | 506 B | Lists only `https://conbray-net.com/`, `https://conbray-net.com/privacy-policy.html`, `https://conbray-net.com/terms.html` |
| `https://conbray.com/contact.php` | GET 405 / empty POST 422 | text/plain | 18 B / 23 B | GET: “Method not allowed”; empty POST: “Missing required fields”; `X-Powered-By: PHP/8.2.37`. No live enquiry was submitted. |
| `https://conbray.com/images/...` | 200 | PNG/JPEG | see §4.15 | All eight local image paths resolve |
| `https://conbray.com/favicon.ico` | 404 | HTML | 1,582 B | Browser requests this automatically; no `.ico` exists |
| `https://conbray.com/manifest.json`, `site.webmanifest` | 404 | HTML | 1,582 B | No web manifest |

**Hidden-page check:** sitemap, robots.txt, nav, footer and legal links expose only `/`, `/privacy-policy.html`, `/terms.html` (plus the unlinked `/404.html` and `/contact.php`). Common-path probes (`/about`, `/team`, `/services`, `/work`, `/blog`, `/careers`, `/press`, `/thanks`, `/contact`, `/privacy`, `/cookie-policy`, `/sitemap_index.xml`, `/style.css`, `/.well-known/security.txt`, etc.) all return the 404 document. **No other pages, blogs, team pages or legal pages were found.**

### 2.2 The domain split-brain (`conbray.com` vs `conbray-net.com`)

| Check | `conbray.com` | `conbray-net.com` |
|---|---|---|
| Root | Live Conbray site (Hostinger) | Squarespace “Coming Soon” — title `Coming Soon`, `noindex`, text: “conbray-net.com / We’re under construction. Please check back for an update soon.” (3,009 bytes) |
| Images / arbitrary paths | Real assets | Same 3,009-byte HTML returned with HTTP 200 for `/images/og-image.jpg`, `/images/logo.png`, etc. — **no real image is served** |
| robots.txt | 200; allows all; Sitemap → `https://conbray-net.com/sitemap.xml` | 200; Squarespace robots; `Disallow: /` for all agents |
| sitemap.xml | 200; lists `conbray-net.com` URLs | 401; Squarespace “Private Site” HTML |
| Canonical in homepage | `https://conbray-net.com/` | — |
| OG/Twitter URLs & image | `og:url` → `conbray-net.com`; `og:image` → `https://conbray-net.com/images/og-image.jpg` | — |
| JSON-LD `url` | `https://conbray-net.com/` | — |
| Legal pages | Served on conbray.com, but text names `conbray-net.com` | — |
| Email | No `@conbray.com` address shown | All site emails use `connect@conbray-net.com` |
| DNS / mail (observed 29 Dec 2026) | Hostinger NS/A records; MX `mx1/mx2.hostinger.com`; SPF Hostinger | Google Cloud DNS; Squarespace A records; MX `smtp.google.com`; SPF Google |

**Effect:** search engines and social previews are pointed at a “Coming Soon” site; the OG image resolves to an HTML page, not a JPEG; the sitemap belongs to the wrong host; legal documents describe a different domain; and users who type the email’s domain land on an under-construction page. `conbray-net.com` mail is configured with Google Workspace MX, so `connect@conbray-net.com` may still receive mail — delivery was not tested beyond DNS.

### 2.3 How the homepage works

- **Head:** Anton + Work Sans loaded from Google Fonts; two PNG favicons + apple-touch-icon; all CSS inline; JSON-LD `MarketingAgency`.
- **Scripts:** one local script (`script.js`). It sets `#year` to the current year, toggles `.nav.open` on mobile and closes it on nav-link click, and intercepts `#contactForm` submit to POST `FormData` to `contact.php` with `X-Requested-With: XMLHttpRequest`.
  - Success (any 2xx): status becomes `"Thanks — we'll be in touch within one business day."`, class `form-status ok`, form reset.
  - Error: status becomes `"Something went wrong. Please email connect@conbray-net.com directly."`, class `form-status err`.
  - No client-side validation beyond native `required` on four fields; no spam protection visible; no privacy-consent control.
- **Legal pages:** load external `styles.css`; use an inline one-liner for the footer year; `privacy-policy.html` has no form.
- **No analytics, tag manager, pixels, cookie banner or first-party cookies** were found in the HTML/JS. Third-party requests observed in a headless browser came from Google Fonts, Google Drive preview and Instagram embeds (e.g. `fonts.googleapis.com`, `fonts.gstatic.com`, `drive.google.com`, `lh3.googleusercontent.com`, `gstatic.com`, `youtube.googleapis.com`, `play.google.com`, `instagram.com`, `cdninstagram.com`, `fbcdn.net`, `graph.instagram.com`).
- **No social profile links** exist in any page (only mentions of Instagram as the platform hosting reels, plus HTML comments in the head naming WhatsApp/LinkedIn/Facebook/Twitter as preview targets).
- **No custom imagery beyond the logo, favicons, OG image and four client logos.** No hero photos, team photos, office photos, illustrations or icon library. Emoji glyphs (`✉`, `☎`) are used as contact icons.
- **Accessibility/UX mechanics observed:** `aria-hidden="true"` on the looping vertical marquee (the same six verticals are available as real text below); repeated iframe title `"Instagram reel"` with no per-reel name; drive iframe title `"HyugaLife testimonial"`; focus-visible outlines; `prefers-reduced-motion` handling; nav toggle has `aria-label="Toggle menu"`. No skip link.

### 2.4 External endpoints

| Endpoint | Finding |
|---|---|
| **Google Drive testimonial** (`1PHeZCULVDzrQVajLHFxU_BvNYBbBj3LX`) | Public; preview + view URLs HTTP 200; file title `IMG_2586.MP4`; 54.64 s; 2160×3840 HEVC at 60 fps; AAC audio; 189,009,234 bytes (~180 MiB); ~27.7 Mbps. Thumbnail 1080×1920. The speaker and contents are summarized in §4.5. |
| **Google Form** (`1FAIpQLSfq8HsYBpY2YUfk9p4xqU7b6ypQ9HCW9Mvg6YhTkLIdfWzJKw`) | Live, accepting responses (no “not accepting responses” state); title, fields and required flags in §4.12. |
| **Instagram reels** (5) | All five embeds render public content in a real browser. Plain `curl` returned login-shell HTML (no post metadata) for all five, so metadata was read from rendered embed payloads and post pages. Details and snapshot metrics in §4.6. |
| **Google Fonts CSS** | HTTP 200; Anton + Work Sans 400/500/600/700. |

---

## 3. Brand system observed

### 3.1 Identity

- **Name:** Conbray (always one word, capital C; domain text sometimes appears as `conbray-net.com`).
- **Tagline / lockup line:** `Creators X Brands` in page title and OG title; `creators X brands` in the logo artwork and alt text. Capital “X,” lowercase supporting words.
- **Descriptor used in title/meta:** “Influencer Marketing Agency, India”; “India-based influencer marketing agency.”
- **Logo art:** stacked, heavy condensed charcoal wordmark `CONBRAY`; orange vertical blocks sit behind the `C` and `Y`; below it, an orange rectangle with `creators X brands` in charcoal. Background is cream, not transparent.
- **Favicon:** orange vertical block with a black `C` on cream.
- **Personality in one line:** a straight-talking, anti-agency-agency — editorial poster typography, high contrast, blunt claims, no corporate gloss.

### 3.2 Colour tokens (as defined in CSS)

| Token | Hex | Observed use |
|---|---|---|
| `--cream` | `#efebda` | Page background; light logo tile background; matches logo/OG background pixel |
| `--cream-soft` | `#f7f4e9` | Soft panels / alternate fills |
| `--cream-line` | `#ddd7bd` | Borders and divider rules on light sections |
| `--orange` | `#f14c2f` | Primary CTA buttons, highlighted hero word, chips, accents |
| `--orange-dark` | `#c93d22` | Kickers/eyebrows on light, links in legal copy, hover states |
| `--charcoal` | `#262422` | Body text, dark section backgrounds |
| `--charcoal-soft` | `#4a4642` | Secondary body copy / legal text |
| `--gold` | `#e8a33d` | Accent on dark sections (e.g. “MOSAIC WELLNESS”, “MUSCLEBLAZE”), alternate chips, kickers on dark |

*Asset note:* the pixels inside `logo.png`/`favicon` use a slightly lighter charcoal around `#393636` than the CSS `--charcoal` (`#262422`). Do not “correct” the logo artwork without brand approval; keep `#efebda` behind the lockup.

### 3.3 Typography

- **Display:** `Anton` (400), rendered uppercase, tight 0.98 line-height, 0.01em tracking; used for all headings and giant numbers. Fallback `"Arial Narrow", sans-serif`.
- **Body/UI:** `Work Sans` 400/500/600/700; fallback `"Segoe UI", sans-serif`; 16px base, 1.55 line-height.
- **Source case:** headings are typed in sentence/title case in HTML and uppercased by CSS; kickers and labels are small Work Sans semibold. Copy should therefore be written in natural sentence case, not ALL CAPS.
- **Loading:** Google Fonts (external). No self-hosted font files.

### 3.4 Layout & visual grammar (observed)

- Max content width `1180px`; cream base with alternating charcoal sections; thin 1px `cream-line`/charcoal rules; square-ish 2px button corners; generous spacing; heavy condensed poster headlines; orange highlight block on key words (“budget”, “the right”).
- Section formula: small coloured kicker → oversized uppercase H2 → short note in right column → content grid.
- Case studies alternate light/dark in a two-column split, with a rounded square logo tile and big stat pairs. Dark cases flip the layout.
- Instagram reels sit as cream phone cards on a charcoal section in an asymmetric zigzag; labels are small numbered lines (`01 CREATOR COLLAB`).
- A looping marquee lists the six verticals as `01 FITNESS & NUTRITION … 06 CONSUMER TECH` on a thin ticker strip.
- The contact block is charcoal, two-column, with a cream form card. The creators CTA is a full-bleed orange band.
- Case-study client logos are treated as framed tiles, not a continuous “trusted by” logo strip.

### 3.5 Voice

- **Direct, second-person, contraction-heavy:** “We make it click.” “Your brief goes straight to whoever’s running the campaign.” “You’re reviewing outputs, not chasing creators.”
- **Contrastive and a little combative:** “not just the intro email”; “no rotating cast of account managers, no game of telephone”; “Vetted, not just listed”; “Four ways in, no hand-offs”; “Deep, not wide”; “No account-layer telephone game.”
- **Honest qualifiers are part of the brand:** “via a partner agency” (MuscleBlaze), “Consults, one-off collabs, and conversations still in motion” (Also in the mix), “coming soon” (more case studies). These should survive the redesign — removing them would turn honest claims into overclaims.
- **Punctuation/length:** em dashes, short sentences, occasional fragments (“Straight to execution.” “Six verticals. Deep, not wide.”). Lists usually skip the Oxford comma. Currency is INR with `₹` and `Lakh`/`L` (inconsistent in the form: “₹1 Lakh” vs “₹1L”).
- **Avoid:** startup superlatives, stats without proof, jargon like “360° solutions”, “synergy”, “elevate”, invented founder mythology, fake familiarity.

### 3.6 Brand-asset gaps observed

- **Logo is a padded square.** `logo.png` is 1600×1600 with the lockup occupying a horizontal band in the middle. At the header’s `height: 34px` and footer’s `26px`, the wordmark is tiny and effectively illegible (confirmed in desktop render); only the orange blocks read. No SVG or horizontal lockup exists in the repo/site. Re-cut the existing lockup; do not invent a new mark unless brand work is commissioned.
- **OG image is just the logo lockup on cream** at 1200×630 — fine as a placeholder once its URL is fixed, not a campaign-specific share card.
- **Client logos are inconsistent assets:** see §4.15 — one is 200×200 px, two carry opaque white, one has a black background baked in, and none include usage-permission notes.
- **No brand guideline document, no vector logo, no social/campaign imagery, no team photos, and no product screenshots** are present on the site.

---

## 4. Complete content inventory (verbatim)

Everything in this section is copied from the live site as of 29 Dec 2026. Em dashes, middle dots (`·`), currency symbols, punctuation and capitalisation are preserved. Headings are shown in their source case (CSS uppercases most display headings at render time). Unless noted, copy lives in `research/original/index.html`.

### 4.1 Global metadata & document head

| Field | Exact value | Notes |
|---|---|---|
| `lang` / locale | `en` / `en_IN` | `<html lang="en">`; `og:locale` = `en_IN` |
| Title (64 chars) | `Conbray — Creators X Brands \| Influencer Marketing Agency, India` | |
| Meta description (246 chars) | `Conbray is an India-based influencer marketing agency connecting brands with a vetted network of creators across fitness, beauty, lifestyle, D2C, finance and consumer tech. Worked with 50+ brands including HyugaLife, Mosaic Wellness and Flipkart.` | Long for typical SERP display; contains “50+ brands” claim |
| Canonical | `https://conbray-net.com/` | **Wrong host for the live site** |
| OG type / site / locale | `website` / `Conbray` / `en_IN` | |
| OG title | `Conbray — Creators X Brands` | |
| OG description (183 chars) | `India-based influencer marketing agency connecting brands with a vetted network of creators across fitness, beauty, lifestyle, D2C, finance and consumer tech. 50+ brands and counting.` | |
| OG URL | `https://conbray-net.com/` | Wrong host |
| OG image | `https://conbray-net.com/images/og-image.jpg` | Returns HTML, not an image, today |
| Twitter card | `summary_large_image` | |
| Twitter title / description / image | Same as OG title / description / image | No `twitter:site` or creator handle |
| Icons | `images/favicon-32.png` (32×32), `images/favicon-192.png` (192×192, also apple-touch-icon) | No `favicon.ico` |
| Fonts | `https://fonts.googleapis.com/css2?family=Anton&family=Work+Sans:wght@400;500;600;700&display=swap` | Preconnects to `fonts.googleapis.com` and `fonts.gstatic.com` (crossorigin) |

**JSON-LD (verbatim):**

```json
{
  "@context": "https://schema.org",
  "@type": "MarketingAgency",
  "name": "Conbray",
  "description": "Influencer marketing agency connecting brands with vetted creators across fitness, beauty, lifestyle, D2C, finance and consumer tech.",
  "email": "connect@conbray-net.com",
  "telephone": "+91-7428064683",
  "url": "https://conbray-net.com/",
  "areaServed": "IN",
  "sameAs": []
}
```

Structured-data gaps: no `logo`, `address`, `founder`, `foundingDate`, `sameAs` profiles or `geo`; `url` is the wrong host. Do **not** add ratings/reviews or claims not supported by the site.

### 4.2 Header & navigation

**Logo link:** `#top` → `<img src="images/logo.png" alt="Conbray — creators X brands">`

| Order | Visible label | `href` | Target / notes |
|---|---|---|---|
| 1 | `Work` | `#casestudies` | Case studies section |
| 2 | `Collabs` | `#collabs` | Instagram reels section |
| 3 | `What we do` | `#services` | Services section |
| 4 | `Verticals` | `#verticals` | Verticals section |
| 5 | `Creators` | `#creators` | Creator CTA band |
| 6 | `Contact` | `#contact` | Contact section |
| CTA | `Start a campaign` | `#contact` | Orange `.btn-primary` |
| Mobile | hamburger button `#navToggle` | — | `aria-label="Toggle menu"`, `aria-expanded="false"`; toggles `.nav.open` |

**All anchor IDs in the homepage:** `top` (on `<main>`), `nav` (nav element), `navToggle`, `casestudies`, `collabs`, `services`, `verticals`, `process` (not linked in nav/footer), `creators`, `contact`, `contactForm`, `formStatus`, `year`.

**Legal-page header (privacy / terms):** logo → `index.html`; links: `Work` → `index.html#casestudies`, `What we do` → `index.html#services`, `Contact` → `index.html#contact`. No mobile toggle, no CTA.  
**404 header:** logo → `index.html` only.

### 4.3 Hero

**Kicker / eyebrow:** none.  
**H1 (with `budget` wrapped in `.hl` orange highlight):**

> Creators have the reach.  
> Brands have the budget.  
> We make it click.

**Subhead:**

> Conbray plugs brands into a vetted network of creators across fitness, beauty, lifestyle, D2C, finance and consumer tech — and runs the campaign end to end, not just the intro email.

**Buttons:**

| Label | `href` | Style |
|---|---|---|
| `Get a proposal` | `#contact` | Primary orange |
| `See what we do` | `#services` | Outline |

**Hero-side trust points (two stacked notes, separated by rules):**

> **Straight to execution.** Your brief goes directly to whoever's running the campaign — no rotating cast of account managers, no game of telephone.

> **Vetted, not just listed.** Every creator in the network is screened for audience quality before a brand ever sees the name.

**Stat row (3 columns):**

| Number / value | Label |
|---|---|
| `50+` | `Brands we've worked with` |
| `6` | `Verticals covered` |
| `Direct` | `No layers between brief and execution` |

**Vertical marquee strip** (`aria-hidden="true"`, list duplicated once for looping; starts on `01`):

| # | Label |
|---|---|
| `01` | `Fitness & Nutrition` |
| `02` | `Lifestyle` |
| `03` | `Beauty` |
| `04` | `D2C` |
| `05` | `Finance` |
| `06` | `Consumer Tech` |

### 4.4 Case studies

**Section header (id `casestudies`):**

- Kicker: `Selected work`
- Title: `Brands who've put us to work.`
- Note: `A few of the partnerships we're proudest of — across creator programs, campaigns and live commerce.`

Each case uses the **brand name** as its H3; there is no separate campaign title. The tag (`.case-tag`) and the logo-tile caption (`.brandmark-sub`) are the only labels.

#### Case 1 — HyugaLife (light card, copy left / logo tile right)

| Field | Exact content |
|---|---|
| Tag | `Creator Program · Wellness` |
| Name (H3) | `HyugaLife` |
| Description | `We built HyugaLife's creator program from the ground up — sourcing, vetting and managing a roster that's grown to 100+ creators over an ongoing six-month partnership.` |
| Stat 1 | `100+` / `Creators managed` |
| Stat 2 | `6 mo` / `Ongoing partnership` |
| Badge | `Referred us to another brand` (with a ✓ marker rendered via CSS) |
| Logo | `images/clients/hyugalife.png`, alt `HyugaLife logo` |
| Tile caption | `Creator Program · 100+ creators` |
| Extra | The client testimonial block is nested inside this case (see §4.5). |

#### Case 2 — Mosaic Wellness (dark card, logo tile left / copy right)

| Field | Exact content |
|---|---|
| Tag | `Influencer Campaign · Health & Wellness` |
| Name (H3) | `Mosaic Wellness` |
| Description | `Ran a multi-creator influencer campaign for Mosaic Wellness's GLP-1 weight-loss line — a category where creator credibility and careful messaging matter more than reach alone.` |
| Stat 1 | `Multi` / `Creator campaign` |
| Stat 2 | `GLP-1` / `Weight-loss category` |
| Logo | `images/clients/mosaic-wellness.jpg`, alt `Mosaic Wellness logo` |
| Tile caption | `GLP-1 Campaign · Multi-creator` |

#### Case 3 — Flipkart (light card, copy left / logo tile right)

| Field | Exact content |
|---|---|
| Tag | `Long-Term Partnership · Live Commerce` |
| Name (H3) | `Flipkart` |
| Description | `Partnered with Flipkart to help build out their live-commerce program — an ongoing, long-term collaboration where we're still hands-on today.` |
| Stat 1 | `Live` / `Commerce program` |
| Stat 2 | `Ongoing` / `Long-term partner` |
| Logo | `images/clients/flipkart.jpg`, alt `Flipkart logo` |
| Tile caption | `Live Commerce · Long-term` |

#### Case 4 — MuscleBlaze (dark card, logo tile left / copy right)

| Field | Exact content |
|---|---|
| Tag | `Micro-Creator Campaign · Fitness` |
| Name (H3) | `MuscleBlaze` |
| Description | `Contributed to a MuscleBlaze campaign via a partner agency, running outreach and execution across a roster of 15+ micro-creators in the fitness space.` |
| Stat 1 | `15+` / `Micro-creators` |
| Stat 2 | `Fitness` / `Category focus` |
| Logo | `images/clients/muscleblaze.png`, alt `MuscleBlaze logo` |
| Tile caption | `15+ Micro-Creators · Fitness` |

**Closing case note (below the four cases):**

> More case studies — with full campaign recaps and creator testimonials — coming soon.

### 4.5 HyugaLife testimonial — page copy, video & speaker

#### On-page copy

| Element | Exact content |
|---|---|
| Kicker | `Client testimonial` |
| Title | `Don't take our word for it.` |
| Description | `Hear it straight from the HyugaLife team on what it's been like building their creator program with Conbray.` |
| Byline logo | `images/clients/hyugalife.png`, alt `HyugaLife logo` |
| Byline name | `HyugaLife` |
| Byline sub | `Creator Program · 6-month partnership` |
| Embed iframe `src` | `https://drive.google.com/file/d/1PHeZCULVDzrQVajLHFxU_BvNYBbBj3LX/preview` |
| iframe `title` | `HyugaLife testimonial` |
| iframe attributes | `loading="lazy" allow="autoplay; fullscreen" allowfullscreen` |
| Fallback link | `https://drive.google.com/file/d/1PHeZCULVDzrQVajLHFxU_BvNYBbBj3LX/view` — `target="_blank" rel="noopener"` |
| Fallback link text | `Video not loading? Watch it here ↗` |

**There is no written quote, speaker name, speaker role, transcript or caption file on the page.** The only testimonial-specific copy on the page is the kicker, title, description and byline shown above.

#### Video file metadata (Google Drive, public)

| Property | Value |
|---|---|
| Drive title | `IMG_2586.MP4` |
| Duration | 54.64 s (54.641667 s) |
| Video | HEVC, 2160×3840 (4K portrait), 60 fps |
| Audio | AAC |
| File size / bitrate | 189,009,234 bytes (~180 MiB) / ~27.7 Mbps |
| Drive thumbnail | 1080×1920 JPEG; shows a young man in a dark shirt speaking to camera in an office |
| Playback on page | Renders inside the phone mockup; iframe does not expose captions/transcript controls |
| Link check (29 Dec 2026) | Both `/preview` and `/view` return HTTP 200 |

#### Who is speaking (auto-transcribed — needs client confirmation)

The speaker introduces himself as **Gaurav Ojha**, says he works at **HyugaLife** and handles content and influencer marketing. A public LinkedIn profile for a **Gaurav Ojha** lists him as **Digital Content Executive, HyugaLife, Mumbai** — this is an off-site corroboration, not on-site confirmation. Confirm exact name, title, permission and quote approval with the client before adding either to the site.

**Auto-transcript (machine-generated with Whisper `small.en`, lightly punctuated; words in `[brackets]` are uncertain — DO NOT publish as a verbatim quote without review):**

> Hi, I'm Gaurav Ojha. I work at HyugaLife. I handle content and influencer marketing there. We have worked with Conbray for influencer marketing services. The creators and influencer campaigns which we wanted to work on were across Tier 2 and Tier 3 cities and Conbray helped us with that, and it was really a great experience working with them because they are good enough to scout creators and get them. Overall, the process and communication was really good. There have been times when we required the deliverables within a very short period of time and they were able to do that, pull that off within like a day or [two]. This is something which stands apart from other agencies — [they help] us with getting the creators on very short notice and helping us execute the deliverables on the given timeline. We would recommend Conbray to startups in their early stages and who are really looking to do influencer campaigns and collabs in Tier 2, Tier 3 cities. We would recommend them.

**Working summary of the testimonial themes (not verbatim):**

- Conbray handled influencer-marketing services for HyugaLife.
- Conbray helped with creator campaigns across **Tier 2 and Tier 3 cities**.
- Praise for **scouting creators**, **process** and **communication**.
- Praise for **speed** — pulling off deliverables on very short notice “within like a day or two” and executing against a tight timeline.
- Recommendation directed at **early-stage startups** wanting influencer campaigns/collabs in Tier 2 and Tier 3 cities.

**Why this matters:** these are real, usable proof points that currently live only inside the video. They also introduce claims (Tier 2/3 focus, one-to-two-day turnaround, startup fit) that appear *nowhere else on the site* — treat them as pending verification and approval, not established positioning.

### 4.6 Past collabs — Instagram reels

**Section header (id `collabs`):**

- Kicker: `On camera`
- Title: `Past collabs, straight from Instagram.`
- Note: `A handful of creator posts from campaigns we've run — across brands and verticals.`
- Footer hint: `Hit play on any reel — they run right here on the page.`

**Markup pattern per reel:** `.zz-item` → `.collab-card` → `.collab-embed` → `<iframe src="https://www.instagram.com/reel/<shortcode>/embed" title="Instagram reel" loading="lazy" allowfullscreen></iframe>`, followed by `<span class="zz-label"><b>NN</b> Creator collab</span>`. There are **no direct `instagram.com` links** in the static HTML and **no names/brands/dates/captions** on the page.

| # | On-page label | Reel URL | Embed `src` |
|---|---|---|---|
| 01 | `Creator collab` | `https://www.instagram.com/reel/Dbvvk-XCyKx/` | `https://www.instagram.com/reel/Dbvvk-XCyKx/embed` |
| 02 | `Creator collab` | `https://www.instagram.com/reel/Dd32RKdyREJ/` | `https://www.instagram.com/reel/Dd32RKdyREJ/embed` |
| 03 | `Creator collab` | `https://www.instagram.com/reel/DZKCQaqJqJb/` | `https://www.instagram.com/reel/DZKCQaqJqJb/embed` |
| 04 | `Creator collab` | `https://www.instagram.com/reel/Daw4UEapNFK/` | `https://www.instagram.com/reel/Daw4UEapNFK/embed` |
| 05 | `Creator collab` | `https://www.instagram.com/reel/DUVphIrDFtP/` | `https://www.instagram.com/reel/DUVphIrDFtP/embed` |

#### Snapshot of metadata attached to those posts (observed 29 Dec 2026 — not on-page copy)

| # | Shortcode | Post date | Creator(s) shown in embed | Followers at audit | Likes (embed) | Comments (embed / post page) | Views in embed payload | Length | Audio | Embed `copyright_blocked` |
|---|---|---|---|---|---|---|---|---|---|---|
| 01 | `Dbvvk-XCyKx` | 7 Aug 2026 | `@vashu_jain_` | 100,804 (101K) | 881 | 27 / 22 | 17,695 | 44.8 s | `Jamaican (Bam Bam) (Extended Mix)` — HUGEL, SOLTO (FR) | **true** |
| 02 | `Dd32RKdyREJ` | 29 Sep 2026 | `@hardik.aroraa` and co-author `@thehyugalife` | 42,313 (42K) | 356 | 22 / 10 | 7,025 | 63.6 s | Original audio (`hardik.aroraa`) | false |
| 03 | `DZKCQaqJqJb` | 4 Jun 2026 | `@dr.abhi.nextgenmd` and co-author `@theabsolutescience` | 223,760 (224K) | 171 | 29 / 24 | 7,716 | 119.6 s | Original audio (`dr.abhi.nextgenmd`) | false |
| 04 | `Daw4UEapNFK` | 13 Jul 2026 | `@rachna.bijlani` | 26,943 (27K) | 371 | 29 / 27 | 4,537 | 59.1 s | Original audio (`rachna.bijlani`) | false |
| 05 | `DUVphIrDFtP` | 4 Feb 2026 | `@luckyflexx` | 61,329 (61K) | not shown (embed returns `0`) | 40 / not shown | `null` | 65.2 s | Original audio (`luckyflexx`) | false |

All five creator accounts were non-verified at audit. Metrics change; comment counts on post pages were read from their meta descriptions and already differ from the embed payload (luckyflexx’s meta omits both likes and comments); luckyflexx’s likes are not publicly shown (do not report “0 likes”). None of these numbers are stated on the site and none should be hard-coded without a fresh check and approval.

#### Reel-by-reel detail

##### 01 — `Dbvvk-XCyKx` — `@vashu_jain_` — HyugaLife cue

- **URL:** `https://www.instagram.com/reel/Dbvvk-XCyKx/`
- **Brand cue:** caption tags `@thehyugalife`; thumbnail shows a gym floor, no visible HyugaLife branding. Not explicitly attributed to a Conbray campaign on the page.
- **Caption (verbatim):**

  > App that brings health to life💫  
  > .  
  > .  
  > @thehyugalife  
  > #freedomflexsale

- **Thumbnail frame:** man seen from behind on a gym floor.
- **Flags:** commercial music is used; the embed’s context payload sets `copyright_blocked: true`, so playback/embedding may be restricted in some contexts. The “Watch on Instagram” overlay appears in the embed.

##### 02 — `Dd32RKdyREJ` — `@hardik.aroraa` + `@thehyugalife` — HyugaLife

- **URL:** `https://www.instagram.com/reel/Dd32RKdyREJ/`
- **Brand cue:** co-authored by the HyugaLife brand account; discount code `HARDIK10`.
- **Caption (verbatim):**

  > I miss those days so much  
  >
  > Use HARDIK10 on @thehyugalife to get extra 10% off

- **Thumbnail frame:** man in a blue T-shirt sitting on a sofa, talking to camera; on-screen text “for every gym bro”.

##### 03 — `DZKCQaqJqJb` — `@dr.abhi.nextgenmd` + `@theabsolutescience` — GLP-1 education

- **URL:** `https://www.instagram.com/reel/DZKCQaqJqJb/`
- **Brand cue:** co-authored by `@theabsolutescience`; thumbnail says **“Top GLP-1 Questions on Reddit”** and **“Ft. Dr. Abhinav Garg.”** Absolute Science is a Mosaic Wellness GLP-1/health offering per off-site sources (see §5.3), which would connect it to the Mosaic Wellness case study — but the page does not say so. The caption itself tags no brand.
- **Caption (verbatim; line breaks preserved; the long dot run is in the source):**

  > I get asked about GLP-1 therapy almost every single day in my clinic, so I wanted to take some time to address your most frequent questions directly. 🩺  
  >
  > My biggest takeaway? Medication is a powerful tool, but it works best when paired with sustainable, long-term lifestyle changes.  
  >
  > Let me know what questions you have in the comments below! 👇  
  > .  
  > .  
  > .  
  > .  
  > .  
  > .  
  > .  
  > .  
  > .  
  > .  
  > .  
  > .  
  > .  
  > .  
  > Disclaimer - The video is purely for educational and awareness purpose. Pls seek a proper consultation with an Internal Medicine doctor or Endocrinologist before starting GLP1 therapy and keep the treatment under their guidance.  
  > .  
  > #weight #fat #fitness #transformation #mounjaro

- **Thumbnail frame:** man in a white coat in a clinic setting, speaking; on-screen text as above.
- **Handling note:** health/medical content. Keep any disclaimer/caption attribution intact; do not create new medical or weight-loss claims from it.

##### 04 — `Daw4UEapNFK` — `@rachna.bijlani` — MuscleBlaze

- **URL:** `https://www.instagram.com/reel/Daw4UEapNFK/`
- **Brand cue:** creator tags `@muscleblazefit`; thumbnail shows the MuscleBlaze MB logo in the background.
- **Caption (verbatim):**

  > My schedule is unpredictable, but my meals don’t have to be. 💪  
  > The @muscleblazefit Ready-to-Eat Protein Oats Cup is my go-to when I’m running between shoots and work. Just open, pour, stir, and enjoy. Quick, convenient, and satisfying! 🥣✨  
  >
  > #muscleblaze #muscleblazefit #readytoeat #oats #healthyfoodchoices

- **Thumbnail frame:** woman seated holding a cup, MuscleBlaze “MB” logo behind her.

##### 05 — `DUVphIrDFtP` — `@luckyflexx` — Hkvitals

- **URL:** `https://www.instagram.com/reel/DUVphIrDFtP/`
- **Brand cue:** caption promotes **Hkvitals.com** magnesium glycinate with discount code `LUCKY10`. **Hkvitals is not named anywhere else on the site** (not in case studies, not in “Also in the mix”).
- **Caption (verbatim):**

  > Best supplement for recovery ❤️‍🩹  
  > Magnesium Glycinate from Hkvitals.com  
  >
  > Been consuming this regularly for the past 2 months and honestly, the difference in sleep quality, recovery & overall freshness is real.  
  >
  > This is Magnesium Glycinate Men — one of the most bioavailable forms of magnesium, which means:  
  > better absorption , deeper sleep 😴, faster muscle recovery, less cramps & fatigue..  
  >
  > If you train hard, recovery matters just as much as workout.  
  > This has become a non-negotiable in my routine.  
  > Use code LUCKY10 on hkvitals.com for best discounts 🔥  
  > .  
  > .  
  > .  
  > .  
  > .  
  > .  
  > #fyp #reels #gym #gymmotivation

- **Thumbnail frame:** close-up of man holding a white capsule toward the camera.
- **Flags:** brand not on the rest of the site; likes hidden and views unavailable at audit; older than the other four (Feb 2026); creator-supplement endorsement copy (“sleep quality, recovery…”) is the creator’s wording, not Conbray’s — do not reuse as a Conbray claim.

### 4.7 “Also in the mix” brand wall

- **Kicker:** `Also in the mix`
- **Title:** `Brands we've talked shop with.`
- **Note:** `Consults, one-off collabs, and conversations still in motion.`
- **Grid (text-only tiles; no logo files exist for these):**

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| `HealthKart` | `Alpino` | `Pintola` | `Rareism` | `Bear House` | `Purple` | `Brillare` | `+ more` |

The tiles are plain text styled with the display font — **not** a logo wall. The wording deliberately says “talked shop with,” and the note explicitly limits the relationship to consults, one-off collabs and ongoing conversations. No metrics, dates, deal types or logos are provided for any of these names.

### 4.8 Services (“What we do”)

- **Kicker:** `What we do`
- **Title:** `Four ways in, no hand-offs.`
- **Note:** `Whatever the brief looks like on day one, it moves through the same hands the whole way through.`

| # | Eyebrow label (`.service-index`) | Card title (H3) | Exact body copy |
|---|---|---|---|
| 1 | `Influencer Campaigns` | `Creator sourcing & matching` | `We shortlist creators against the brief, not a generic follower count — audience fit, content quality, and past brand performance all factor in before a name reaches you.` |
| 2 | `Execution` | `Campaign management` | `Briefing, negotiation, content approvals, posting schedules and usage rights — handled so you're reviewing outputs, not chasing creators.` |
| 3 | `Reporting` | `Performance tracking` | `Reach, engagement and content performance rolled up into a clear post-campaign report you can take straight into your next budget conversation.` |
| 4 | `Long-term` | `Ambassador programs` | `For brands that want a consistent face over months, not a one-off post — we build and manage ongoing creator partnerships.` |

**Note:** the eyebrow labels are structurally inconsistent — card 1 uses a service category (“Influencer Campaigns”), while cards 2–4 use stage/benefit labels (“Execution”, “Reporting”, “Long-term”). See §6.

### 4.9 Why Conbray

- **Kicker:** `Why Conbray` (gold on cream).
- **Statement:**

> Most agencies buffer you from the actual work with layers of account managers. We don't — your brief goes straight to whoever's running the campaign.

**Three numbered points:**

| # | Heading (H4) | Exact body copy |
|---|---|---|
| `01` | `A vetted network, not a directory` | `Every creator in our network is screened for audience quality and content fit before they're ever pitched to a brand.` |
| `02` | `No account-layer telephone game` | `Your brief goes straight to whoever's running the campaign — nothing gets lost getting passed down a chain of people.` |
| `03` | `Built for six verticals, not all of them` | `Fitness, beauty, lifestyle, D2C, finance and consumer tech — we know these spaces well enough to push back on a bad brief.` |

### 4.10 Verticals (“Where we play”)

- **Kicker:** `Where we play`
- **Title:** `Six verticals. Deep, not wide.`
- **Note:** `Our creator network is organised around these categories — so the shortlist you get is already relevant.`

| # | Chip label (`.chip`) | Card title (H3) | Exact body copy |
|---|---|---|---|
| 1 | `Fitness` | `Fitness & Nutrition` | `Trainers, athletes and nutrition creators with audiences that actually act on a recommendation.` |
| 2 | `Lifestyle` | `Lifestyle` | `Everyday-life creators whose feed doubles as a product discovery channel for their audience.` |
| 3 | `Beauty` | `Beauty` | `From skincare routines to full glam — creators with real credibility in the category.` |
| 4 | `D2C` | `D2C` | `Creators experienced at turning a single product drop into a launch moment.` |
| 5 | `Finance` | `Finance` | `Finance and fintech explainers who can make a product feature sound like useful advice.` |
| 6 | `Consumer Tech` | `Consumer Tech` | `Reviewers and unboxers whose opinion audiences wait for before they buy.` |

### 4.11 Process (“How it runs”)

- **Kicker:** `How it runs`
- **Title:** `Brief to report, in four steps.`
- **Note:** none.

| Step | Heading (H3) | Exact body copy |
|---|---|---|
| `01` | `Brief` | `We get clear on goals, budget and category before a single creator name comes up.` |
| `02` | `Shortlist` | `You get a curated set of creators matched to the brief, with rationale for each pick.` |
| `03` | `Execute` | `We manage negotiation, briefing, content approvals and posting from our side.` |
| `04` | `Report` | `A clear performance report lands after go-live — reach, engagement, and what to do next.` |

### 4.12 Creators section & Google Form

**On-page section (id `creators`, orange full-bleed band):**

- **Title (H2):** `Creator? We should talk.`
- **Body copy:**

> We're always looking to add creators across fitness, beauty, lifestyle, D2C and finance. No follower minimum obsession — we care more about who's actually watching you.

- **CTA button:** `Join as a creator`
- **CTA URL:** `https://docs.google.com/forms/d/e/1FAIpQLSfq8HsYBpY2YUfk9p4xqU7b6ypQ9HCW9Mvg6YhTkLIdfWzJKw/viewform?usp=header` (`target="_blank" rel="noopener"`)
- **Checklist (4 items):**
  - `Paid brand campaigns`
  - `Long-term brand partnerships`
  - `No spam, no random DMs`
  - `Fitness · Beauty · Lifestyle · D2C · Finance`

**Google Form (external destination; inspected 29 Dec 2026):**

| Property | Finding |
|---|---|
| Form ID | `1FAIpQLSfq8HsYBpY2YUfk9p4xqU7b6ypQ9HCW9Mvg6YhTkLIdfWzJKw` |
| Title (verbatim) | `Being a Conbray creator is soo cool :)` |
| Description | None |
| Accepting responses | Yes (no closed state shown) |
| Owner / branding | Standard Google Forms chrome; no Conbray logo or custom banner |
| Sign-in prompt | “Sign in to Google to save your progress.” (standard Google text) |

| # | Question (verbatim) | Field type | Required? | Notes |
|---|---|---|---|---|
| 1 | `What is your name? ` | Short answer | **Yes** | Trailing space in source |
| 2 | `Your social handles (Instagram, Youtube, etc)` | Paragraph | **Yes** | Collects Instagram, YouTube, etc. in one free-text box; note “Youtube” spelling |
| 3 | `Phone Number` | Short answer (plain text) | **Yes** | No format guidance; no email field exists |
| 4 | `Why you are creating content, and why you want to work with Conbray ? ` | Paragraph | **Yes** | Awkward grammar and space before `?` |

- No niche/vertical selector, no follower-count field, no city/country, no email field, no portfolio/link field beyond social handles, no file upload, no consent/privacy statement.
- Form buttons: `Submit` / `Clear form`; Google footer: “Never submit passwords through Google Forms.”
- Not tested with a real submission; confirmation copy is unknown.

### 4.13 Contact section & form

**Header/copy:**

- **H2:** `Let's put your brand in front of the right people.` — “the right” is wrapped in the orange `.hl` highlight.
- **Body copy:**

> Tell us about the campaign and we'll come back with a creator shortlist and a plan — or just email or call us directly, no form required.

**Direct contact (also used in legal pages and form-error message):**

| Channel | Display text | Link |
|---|---|---|
| Email | `connect@conbray-net.com` | `mailto:connect@conbray-net.com` |
| Phone | `+91 74280 64683` | `tel:+917428064683` |
| Direct note | `Prefer to skip the form? Email or call us directly and we'll pick it up from there.` | — |

**Form (`id="contactForm"`, `action="contact.php"`, `method="POST"`):**

| Field label | `name` | Element | Required | Options / notes |
|---|---|---|---|---|
| `Full name` | `name` | `input type="text"` | Yes | — |
| `Brand / company` | `company` | `input type="text"` | Yes | — |
| `Work email` | `email` | `input type="email"` | Yes | — |
| `Phone` | `phone` | `input type="tel"` | No | — |
| `Budget range` | `budget` | `select` | No | Placeholder: `Select…` (empty value). Options: `Under ₹1 Lakh`, `₹1L – ₹5L`, `₹5L – ₹20L`, `₹20L+` |
| `Category` | `vertical` | `select` | No | Placeholder: `Select…` (empty value). Options: `Fitness & Nutrition`, `Lifestyle`, `Beauty`, `D2C`, `Finance`, `Consumer Tech`, `Something else` |
| `Tell us about the campaign` | `message` | `textarea` | Yes | — |
| Submit button | — | `button type="submit"` | — | `Send brief` |
| Form note | — | `<p class="form-note">` | — | `We reply within one business day.` |
| Status region | — | `<p id="formStatus" role="status">` | — | Empty until submission |

- No consent checkbox, no privacy-policy link inside the contact card, no honeypot/reCAPTCHA visible, no `autocomplete` attributes, no `maxlength`.
- **Client-side status copy (from `script.js`):**
  - Sending: `Sending…`
  - Success (2xx): `Thanks — we'll be in touch within one business day.`
  - Failure: `Something went wrong. Please email connect@conbray-net.com directly.`
- **Server endpoint behavior observed without sending a lead:** `GET`/`OPTIONS` → `405 Method not allowed`; empty `POST` with `X-Requested-With: XMLHttpRequest` → `422 Missing required fields`. Actual delivery destination, spam handling, storage and whether email actually arrives were **not** verified.

**Budget bands are intake ranges, not published pricing.** Do not turn them into packages or “starting at” claims.

### 4.14 Footer, legal pages & 404

#### Footer

- **Logo:** `images/logo.png`, alt `Conbray`, link `#top`.
- **Links (in order):** `Work` → `#casestudies`; `What we do` → `#services`; `Verticals` → `#verticals`; `Creators` → `#creators`; `Contact` → `#contact`; `connect@conbray-net.com` → `mailto:connect@conbray-net.com`.
  - Not in footer: `Collabs`, `Process`.
- **Bottom line:** `© <span id="year"></span> Conbray. All rights reserved.` — `script.js` replaces `#year` with the current year (2026 at audit). If JS fails, the year is blank.
- **Legal links:** `Privacy Policy` → `privacy-policy.html`; `Terms of Use` → `terms.html`.

#### Privacy Policy — `https://conbray.com/privacy-policy.html`

- **Title:** `Privacy Policy | Conbray`; `meta robots: noindex, follow`; **Last updated: September 2026**.
- **Header nav:** logo → `index.html`; `Work` → `index.html#casestudies`; `What we do` → `index.html#services`; `Contact` → `index.html#contact`.
- **Back link:** `← Back to Conbray` → `index.html`.
- **Summary of sections (paraphrased except quoted phrases):**
  1. **Scope:** Conbray (“we”, “us”, “our”) runs the website to connect brands with creators; policy explains what is collected “when you use conbray-net.com” and how it is handled. *(Wrong domain.)*
  2. **Information we collect:** details voluntarily given, primarily via the contact form: name and brand/company; email and phone; budget range and category selected; message details. States: “We do not use cookies, tracking pixels, or third-party analytics on this site at this time. If that changes in future, this policy will be updated to reflect it.”
  3. **How it is used:** to respond to the enquiry and discuss a potential campaign/partnership; to keep a record of brand conversations for internal reference. Does not sell, rent or share information with third parties for marketing; does not use it beyond responding unless separately agreed (e.g. becoming a client).
  4. **Storage:** “Enquiries submitted through our contact form are sent directly to our team email inbox.” No public database of enquiries; access limited to people at Conbray who need it.
  5. **Your rights:** ask what information is held, correct it or delete it by emailing `connect@conbray-net.com`.
  6. **Children's privacy:** site and services intended for businesses and individuals aged 18+; does not knowingly collect information from minors.
  7. **Changes:** policy may be updated; “Last updated” date reflects the current version.
  8. **Contact:** `connect@conbray-net.com` or `+91 74280 64683`.
- **Footer:** same legal footer (year via inline script); legal links relative to `privacy-policy.html` / `terms.html`.

#### Terms of Use — `https://conbray.com/terms.html`

- **Title:** `Terms of Use | Conbray`; `meta robots: noindex, follow`; **Last updated: September 2026**.
- **Header/nav/back/footer:** same pattern as Privacy Policy, with `Terms of Use` active.
- **Summary of sections (paraphrased except quoted phrases):**
  1. **Scope/acceptance:** terms govern use of “conbray-net.com (the ‘Site’), operated by Conbray”; using the site means agreeing; if not, don’t use it. *(Wrong domain.)*
  2. **What the site is for:** informational showcase of Conbray’s work as an influencer marketing agency and a way for brands and creators to get in touch. It does not process payments, and using the site does not create a contract; actual campaigns/partnerships are agreed separately in writing after discussion.
  3. **Intellectual property:** Conbray name, logo, and site content (text, design, layout) belong to Conbray unless stated otherwise. Brand names in case studies belong to their respective owners and are referenced solely to describe work done; **“this Site does not imply their endorsement of Conbray.”**
  4. **Accuracy:** campaign figures/details kept accurate to the best of Conbray’s knowledge at publication; specifics may be updated/refreshed over time.
  5. **Acceptable use:** don’t submit false/misleading information, interfere with normal operation, or use the site unlawfully.
  6. **No warranty:** site provided “as is”; reasonable efforts to keep it accurate/available, but no guarantee it is error-free or uninterrupted.
  7. **Limitation of liability:** to the extent permitted by law, Conbray is not liable for indirect or consequential loss from use of the site; nothing limits non-limitable liability.
  8. **Governing law:** laws of India; disputes subject to the jurisdiction of courts in India (no specific city/court named).
  9. **Changes:** terms may be updated; continued use means acceptance.
  10. **Contact:** `connect@conbray-net.com` or `+91 74280 64683`.

*Legal caveat:* the above is a content summary, not legal advice. Both pages need review by counsel when the domain, third-party embeds/cookies, form handling and legal entity details are finalized.

#### 404 page — `https://conbray.com/404.html`

- **Title:** `Page not found | Conbray`; `meta robots: noindex`; loads `styles.css?v=20261014`.
- **Logo:** header only, `images/logo.png`, alt `Conbray — creators X brands`, link `index.html`.
- **Copy:**
  - Giant code: `404`
  - H1: `This page took a brand deal elsewhere.`
  - Paragraph: `The page you're looking for doesn't exist or has moved. Let's get you back on track.`
  - Button: `Back to homepage` → `index.html`
- Missing URLs return HTTP 404 with this document; `/404.html` itself returns 200.

### 4.15 Asset & script inventory

#### Images (all live and byte-checked on 29 Dec 2026)

| File | Absolute URL (live host) | Format / dimensions | Bytes | Used on | Notes |
|---|---|---|---|---|---|
| `images/logo.png` | `https://conbray.com/images/logo.png` | PNG, 1600×1600, RGB, opaque | 86,845 | Homepage header/footer; legal header; 404 header | Cream background `#efebda`; lockup occupies middle band with large empty margins; internal dark ≈ `#393636`; orange `#f14c2f`. No transparent/SVG/horizontal version exists. Displayed at 34px height in header, 26px in footer → wordmark effectively unreadable. |
| `images/favicon-32.png` | `https://conbray.com/images/favicon-32.png` | PNG, 32×32, RGBA | 6,608 | Homepage, legal pages, 404 | Orange block with dark “C”. |
| `images/favicon-192.png` | `https://conbray.com/images/favicon-192.png` | PNG, 192×192, RGBA | 9,448 | Homepage, legal pages | Also declared as `apple-touch-icon` (192px). |
| `images/og-image.jpg` | `https://conbray.com/images/og-image.jpg` | JPEG, 1200×630, RGB | 31,342 | OG + Twitter meta | Logo lockup centered on cream. **Meta points to `https://conbray-net.com/images/og-image.jpg` (returns HTML), not this URL.** |
| `images/clients/hyugalife.png` | `https://conbray.com/images/clients/hyugalife.png` | PNG, 512×513, RGBA | 4,631 | HyugaLife case tile + testimonial byline | Transparent background; orange rounded-square logo with navy H mark. 1px non-square. |
| `images/clients/mosaic-wellness.jpg` | `https://conbray.com/images/clients/mosaic-wellness.jpg` | JPEG, 200×200, RGB | 6,495 | Mosaic Wellness case tile | White opaque background; two-tone green “m” mark. **Low resolution** — visibly soft at large tile size/retina. Only logo with no PNG/SVG source on site. |
| `images/clients/flipkart.jpg` | `https://conbray.com/images/clients/flipkart.jpg` | JPEG, 900×900, RGB | 28,016 | Flipkart case tile | White corners outside yellow circle; blue “f” mark. Opaque. |
| `images/clients/muscleblaze.png` | `https://conbray.com/images/clients/muscleblaze.png` | PNG, 512×512, RGBA | 11,727 | MuscleBlaze case tile | Black background baked into artwork with white “MUSCLEBLAZE®” and white/yellow “MB”; opaque black square that merges with the dark case tile. |

All image paths in HTML are relative (e.g. `images/logo.png`), so they resolve to the host serving the page (`conbray.com`). `favicon.ico` (root) is absent → 404. No other images, SVGs, icon sprites, background images, stock photos, or CSS `url()` assets exist.

#### Code, pages & configuration files

| File | Bytes | Where referenced / behavior |
|---|---|---|
| `index.html` / `/` | 50,682 | Homepage; inline CSS equivalent to `styles.css`; loads Google Fonts, `script.js`, JSON-LD |
| `styles.css` | 25,286 | Linked by `privacy-policy.html`, `terms.html`, `404.html` as `styles.css?v=20261014`; identical ruleset to homepage inline `<style>` (minus whitespace) |
| `script.js` | 1,427 | Footer year; mobile nav toggle; contact form fetch POST to `contact.php`; no analytics, no lazy-load shim, no animation |
| `privacy-policy.html` | 5,226 | Legal page; inline year script; `noindex, follow` |
| `terms.html` | 5,177 | Legal page; inline year script; `noindex, follow` |
| `404.html` | 1,582 | Error page; static, no script; links `styles.css` |
| `contact.php` | — | Form handler only; 405 on GET/OPTIONS; 422 on empty POST; source not exposed |
| `robots.txt` | 69 | `User-agent: * / Allow: /` + Sitemap → `https://conbray-net.com/sitemap.xml` |
| `sitemap.xml` | 506 | Lists `https://conbray-net.com/`, `https://conbray-net.com/privacy-policy.html`, `https://conbray-net.com/terms.html`; changefreq monthly/yearly; priority 1.0/0.3/0.3 |
| `.htaccess` | — | 403 to HTTP client (not readable) |

#### Scripts & third-party requests

- **First-party JS:** `script.js` only.
- **Third-party JS/CSS loaded by page:** Google Fonts CSS + font files; Google Drive preview viewer assets (when testimonial iframe initializes); Instagram embed scripts/assets/logging (when reel iframes initialize); no tag manager, analytics, heatmap or ad pixels observed.
- **CSS-only extras:** `.collab-fallback` and `blockquote.instagram-media` styles exist in the stylesheet but no matching fallback markup exists in the HTML — leftover from an earlier embed approach. `::before { content: "✓" }` renders the HyugaLife badge mark.
- **No OpenSearch, manifest, service worker, RSS/Atom, or `llms.txt`.**

### 4.16 Outbound links, destinations & status

| Destination | Where used | Link / value | Check (29 Dec 2026) |
|---|---|---|---|
| Email | Footer, contact, legal pages, JSON-LD, JS error text | `connect@conbray-net.com` | `mailto:`; deliverability not tested |
| Phone | Contact, legal pages, JSON-LD | `+91 74280 64683` / `tel:+917428064683` / JSON-LD `+91-7428064683` | Not called |
| Google Drive testimonial preview | Homepage iframe | `https://drive.google.com/file/d/1PHeZCULVDzrQVajLHFxU_BvNYBbBj3LX/preview` | 200 |
| Google Drive testimonial view | Homepage fallback link | `https://drive.google.com/file/d/1PHeZCULVDzrQVajLHFxU_BvNYBbBj3LX/view` | 200; file `IMG_2586.MP4` |
| Instagram reels (5) | Homepage iframes | `https://www.instagram.com/reel/{Dbvvk-XCyKx,Dd32RKdyREJ,DZKCQaqJqJb,Daw4UEapNFK,DUVphIrDFtP}/embed` | All render; see §4.6 |
| Creator Google Form | Homepage CTA | `https://docs.google.com/forms/d/e/1FAIpQLSfq8HsYBpY2YUfk9p4xqU7b6ypQ9HCW9Mvg6YhTkLIdfWzJKw/viewform?usp=header` | 200; open |
| Google Fonts CSS | Homepage, legal, 404 | `https://fonts.googleapis.com/css2?family=Anton&family=Work+Sans:wght@400;500;600;700&display=swap` | 200 |
| Privacy Policy | Footer on homepage, privacy and terms pages | `privacy-policy.html` (`https://conbray.com/privacy-policy.html`) | 200 |
| Terms of Use | Footer on homepage, privacy and terms pages | `terms.html` (`https://conbray.com/terms.html`) | 200 |
| Canonical / OG / JSON-LD target | Head + structured data | `https://conbray-net.com/` | 200 but serves Squarespace “Coming Soon” — **not the live site** |
| OG/Twitter image | Head | `https://conbray-net.com/images/og-image.jpg` | 200 `text/html` “Coming Soon” — **not an image** |
| Sitemap target in robots.txt | robots.txt | `https://conbray-net.com/sitemap.xml` | 401 Private Site — **not the sitemap** |

**Social profiles linked from the site:** none. There is no Conbray Instagram, LinkedIn, YouTube, X, Facebook, WhatsApp, Threads or Behance link anywhere on the site, and JSON-LD `sameAs` is `[]`. The only `instagram.com` URLs are the five reel embeds; the only Google properties are Drive, Fonts and the Form.

---

## 5. Verified facts vs. missing / unknown data

### 5.1 VERIFIED — stated on the site (treat as the copy/design source of truth)

“Verified” here means **stated on conbray.com or its own pages/assets**. Claims that are commercially material and unproven elsewhere are flagged **[confirm]**.

| # | Area | Fact / claim as stated on the site | Source |
|---|---|---|---|
| 1 | Identity | Brand name is **Conbray**; tagline is **Creators X Brands** / logo line **creators X brands**; described as an **influencer marketing agency**. | Title, OG, logo, footer, body |
| 2 | Market | **India-based**; `areaServed: IN`; governed by laws of India; phone is Indian (+91). No city or street address is stated. | Meta, JSON-LD, Terms, contact |
| 3 | Positioning | Connects brands with a **vetted network of creators** and runs campaigns **end to end**, “not just the intro email.” | Hero, Services, Why Conbray |
| 4 | Scale claim | **“50+ brands we’ve worked with”**; meta says “Worked with 50+ brands including HyugaLife, Mosaic Wellness and Flipkart”; OG says “50+ brands and counting.” | Hero stat, meta, OG **[confirm — see §6]** |
| 5 | Verticals | **6 verticals covered:** Fitness & Nutrition, Lifestyle, Beauty, D2C, Finance, Consumer Tech. | Hero marquee, Verticals, contact form options |
| 6 | Differentiation | Direct access: **“No layers between brief and execution”**; no account-manager buffers; brief goes to whoever runs the campaign; the same hands throughout. | Hero, Why, Services, Process |
| 7 | Vetting | Every creator in the network is screened for **audience quality** (and content fit) before being pitched to a brand. | Hero side note, Why 01 |
| 8 | Service 1 | **Creator sourcing & matching** — shortlist against the brief (not generic follower count), using audience fit, content quality and past brand performance. | Services card 1 |
| 9 | Service 2 | **Campaign management** — briefing, negotiation, content approvals, posting schedules, usage rights. | Services card 2 |
| 10 | Service 3 | **Performance tracking** — reach, engagement and content performance rolled into a post-campaign report. | Services card 3 |
| 11 | Service 4 | **Ambassador programs** — ongoing creator partnerships for brands wanting a consistent face over months. | Services card 4 |
| 12 | Process | **Four steps:** Brief → Shortlist → Execute → Report. | Process |
| 13 | Case study | **HyugaLife** — built creator program from the ground up (sourcing, vetting, managing); roster grown to **100+ creators**; **ongoing six-month partnership**; **referred Conbray to another brand**. | Case 1 **[confirm wording of “ongoing six-month”]** |
| 14 | Case study | **Mosaic Wellness** — multi-creator influencer campaign for its **GLP-1 weight-loss line**; credibility/careful messaging matter more than reach alone. No metrics. | Case 2 **[confirm relationship to Absolute Science reel]** |
| 15 | Case study | **Flipkart** — partnered to help build out its **live-commerce program**; ongoing, long-term collaboration; “still hands-on today.” No metrics. | Case 3 |
| 16 | Case study | **MuscleBlaze** — contributed to a campaign **via a partner agency**; ran outreach and execution across **15+ micro-creators** in fitness. No metrics. | Case 4 (keep “via a partner agency”) |
| 17 | Testimonial | A testimonial video from the **HyugaLife team** is embedded via Google Drive; presented as a client testimonial for the creator program / 6-month partnership. | Testimonial block |
| 18 | Logo wall | **Also in the mix:** HealthKart, Alpino, Pintola, Rareism, Bear House, Purple, Brillare, “+ more”; relationships described as **consults, one-off collabs and conversations still in motion**. | Also in the mix |
| 19 | Reels | Five Instagram reels are embedded as creator posts **“from campaigns we’ve run — across brands and verticals.”** | Collabs section + 5 `iframe`s |
| 20 | Creator offer | Recruiting creators in **fitness, beauty, lifestyle, D2C and finance**; **paid brand campaigns**; **long-term brand partnerships**; **no spam, no random DMs**; “no follower minimum obsession — we care more about who’s actually watching you.” Application is via Google Form. | Creators section |
| 21 | Contact | Email **connect@conbray-net.com**; phone **+91 74280 64683**; contact form with specified fields/options; direct email/call welcome. | Contact, footer, legal |
| 22 | Promises | **“We reply within one business day.”** Form enquiry answered with **a creator shortlist and a plan**; direct line “no form required.” | Contact/form |
| 23 | Social | **No social media profiles are linked** on any page; JSON-LD `sameAs` is empty. | Whole site |
| 24 | Legal | Privacy Policy and Terms of Use exist, **last updated September 2026**, and are linked in the footer; policy says 18+, data used only to respond/record enquiries, no sale/rental, rights to access/correct/delete via email. | Footer + legal pages |
| 25 | Technical | Canonical domain in code is **conbray-net.com** (not the host serving the site); Conbray-branded image files are limited to logo, two favicons and OG image (plus four client logos); custom 404 copy exists. | Head, sitemap, robots, 404 |

### 5.2 MISSING / UNKNOWN — do NOT invent; ask the client or omit

**Company identity**
- Founder name(s), co-founders, leadership, team size, staff names/roles/bios/photos.
- Founding year, company history, mission story, legal entity name (Pvt Ltd / LLP / proprietorship), CIN/GST, registered office, city/state, working hours.
- Official social profiles and handles (LinkedIn, Instagram, YouTube, X, Facebook, WhatsApp). **No official Conbray Instagram handle appears on the site.**
- Press mentions, awards, certifications, memberships, client logos beyond the four case studies.

**Claims & proof**
- Evidence and definition for **“50+ brands worked with”** — full list, dates, nature of work (paid campaign vs consult vs one-off collab vs conversation). Only 11 names appear, and seven are explicitly qualified as consults/one-offs/conversations.
- Number of creators in the network, combined reach, audience size, platform mix, average engagement, case-study outcomes (reach, impressions, engagement, clicks, conversions, sales, ROI, turnaround). **None are given** except creator counts in two cases.
- Case studies or examples for Beauty, D2C, Finance and Consumer Tech (no proof shown in those verticals).
- Specifics of the HyugaLife partnership: exact duration to date / total, campaign dates, deliverable count, whether the roster is still active, which brand the referral was to.
- Mosaic Wellness campaign details: brand/line naming (Mosaic Wellness vs Absolute Science), campaign dates, number of creators, platforms, results, regulatory approvals for health content.
- Flipkart and MuscleBlaze campaign dates, scope, results, partner agency name (do not name the partner).
- Any creator testimonial text (“creator testimonials” are only promised as “coming soon”).
- Case studies “coming soon” — no drafts, recaps or extra pages exist.

**People & testimonial**
- Testimonial speaker’s name, exact title, permission to identify him and HyugaLife, approved quote, transcription, captions/subtitles. On-page only says “HyugaLife team.” Auto-transcript and off-site LinkedIn are leads, not approvals.
- Permission/usage rights for each client logo, each embedded reel, the testimonial video, and every creator/brand mention.
- For Hkvitals: whether Conbray ran the campaign, whether it is a client, and whether it should remain on the site at all.
- Attribution for each embedded reel (creator + brand + campaign + date); only the Instagram posts’ own metadata gives cues.

**Brand assets & rules**
- Vector/horizontal/stacked logo versions, transparent logo, approved monochrome usage, clear-space rules, official colour values (CSS tokens vs logo pixel charcoal differ slightly), brand guidelines.
- Client logo files in approved formats/backgrounds/resolutions (especially Mosaic Wellness at 200×200 and any logos for the seven “Also in the mix” names).
- Actual campaign photography/video/BTS, creator content stills (other than embedded reels), team photos, office imagery, founder portraits. **None exist in the site.**
- Any brand-owned iconography besides emoji `✉`/`☎`; OG/social share artwork beyond the logo lockup.

**Commercial & funnel**
- Service pricing, packages, minimum budget, typical timelines, contract terms, cancellation/refund terms, client-onboarding steps.
- Creator selection criteria/eligibility details (follower floors if any, platforms, geography, language, niche breakdown, payment terms).
- Whether creators outside the five listed verticals (e.g. Consumer Tech) are accepted.
- Google Form submission handling: who reviews, response time, data storage, confirmation message, privacy notice.
- Contact form actual delivery inbox, spam protection, data retention, processor, consent language.
- Response-time reliability for “one business day”; no analytics or CRM evidence on-site.

**Legal**
- Whether `conbray-net.com` or `conbray.com` is the intended legal/canonical domain and which email domain stays active.
- Privacy disclosures for third-party embeds/cookies (Instagram, Google Drive, Google Fonts, Google Forms), cookie-consent approach, grievance officer / India IT Rules details, jurisdiction city, legal entity name/address.
- Advertising/endorsement compliance for health/GLP-1 content and creator disclosures; brand-name usage permissions; anything counsel needs to update in the September 2026 policies.

### 5.3 OFF-SITE signals (found elsewhere; NOT stated on the site — verify before using)

These are recorded so they are not accidentally treated as site facts. **Do not import any of them into the redesign copy without written client confirmation.**

| Source | What it says | Audit treatment |
|---|---|---|
| LinkedIn company page `linkedin.com/company/conbray` (not linked from site) | Name **Conbray**; tagline “Bridging the GAP between creators and brands and getting the best results”; Advertising Services; **2–10 employees**; company type “Self-Employed”; About section calls Conbray an **“AI-driven influencer marketing agency”** for fitness, lifestyle and wellness, offering **free deal sourcing for creators**, performance-focused partnerships, “Built by creators, backed by systems,” “100% outcome-driven.” Visible employees: **Rishita Singh, Kartik Kaushik, Daksh Kathait**. | Unverified against site. Some claims conflict with site positioning (AI is never mentioned on-site; site claims 6 verticals and does not promise free deal sourcing). Use only as questions for the client. |
| LinkedIn profiles / search summaries (Kartik Kaushik; Daksh Kathait; launch post) | Kartik Kaushik and Daksh Kathait described as founders/co-founders of Conbray; Delhi/Greater Delhi Area; founding dates around May/June 2025; LinkedIn company post dated **26 July 2025** announced launch. | **Not on site.** Get client confirmation + approved bios before naming anyone. |
| Internshala company profile (`internshala.com/company/conbray-1756457851`) | Conbray, **Delhi, India**; hiring since **2025**; **2–10 employees**; Advertising/Marketing; “next-generation influencer marketing agency… specializing in the fitness and lifestyle niche.” | Off-site only. Could support a future “Delhi” line, but site only claims India. |
| Instagram `@conbray_` | 162 followers; name “Conbray”; posts are about Formula 1 / Zhou Guanyu / Cadillac F1 and other fan topics. | **Not the agency’s account.** Do not link or cite this handle as Conbray. |
| Absolute Science (`@theabsolutescience`, `absolutescience.in`) | GLP-1 weight-loss/health platform; App Store listing for the “Absolute Science” app names **Mosaic Wellness Private Limited** as provider. | Supports inference that reel 03 is Mosaic-related; still confirm with client before labelling the reel as Mosaic Wellness. |
| Gaurav Ojha LinkedIn (`linkedin.com/in/gauravojhaa`) | **Gaurav Ojha**, Digital Content Executive at **HyugaLife**, Mumbai (role listed from Dec 2025). | Corroborates the spoken name/title in the testimonial auto-transcript. Off-site; confirm permission, current title and prefer the client’s wording. |
| DNS records | `conbray-net.com` uses Google Workspace MX (`smtp.google.com`) and Squarespace A records; `conbray.com` uses Hostinger NS/A and Hostinger MX. | Explains how `connect@conbray-net.com` may still work while `conbray-net.com` is under construction. Not proof of deliverability. |

---

## 6. Inconsistencies, typos, broken & fragile data

Severity: **Blocker** = fix before launch; **High** = confirm/fix before publishing; **Medium** = should fix; **Low** = polish.

| # | Area | Finding & evidence | Severity | Recommended handling |
|---|---|---|---|---|
| 1 | Domain / SEO | **Two-domain split-brain.** Canonical, `og:url`, Twitter/OG images, JSON-LD `url`, sitemap, robots Sitemap line and legal text all use `conbray-net.com`; live site is `conbray.com`. `conbray-net.com` is a Squarespace “Coming Soon” page; its `/sitemap.xml` is 401; it returns HTML for every image path. | **Blocker** | Pick the primary domain with the client (almost certainly `conbray.com`, since it hosts the site). Update canonical, OG/Twitter, JSON-LD, sitemap, robots, legal text and internal references. 301-redirect the other host and `www`/`index.html` to one URL. Do not publish until chosen. |
| 2 | OG / social sharing | **Share image is not an image.** `og:image` and `twitter:image` point to `https://conbray-net.com/images/og-image.jpg`, which returns 200 `text/html` (Coming Soon page). Real JPEG exists at `https://conbray.com/images/og-image.jpg` (1200×630, 31 KB). | **Blocker** | Point meta to the real image on the chosen domain (or new social card), test with LinkedIn Post Inspector / Facebook Sharing Debugger / WhatsApp. |
| 3 | Host duplication | `conbray.com`, `www.conbray.com` and `conbray.com/index.html` all return 200 with identical content; no redirects; canonical points to a third host. | **High** | 301 to one canonical origin; keep one internal-link style. |
| 4 | Claim integrity | **“50+ brands”** appears in hero stat, meta description and OG description, but the page names only 11 brands; 7 are explicitly “consults, one-off collabs, and conversations still in motion.” “50+” is not independently substantiated anywhere on the site. | **High** | Ask client for the count, definition and evidence. If confirmed, keep and define (e.g. “brands worked with” vs “conversations”). If not, replace with a defensible wording/client number. Do not call “Also in the mix” brands clients. |
| 5 | Testimonial | **No speaker name, role, quote, transcript or captions on-page.** Drive file `IMG_2586.MP4` is a 189 MB 4K/60 fps master; embed relies on Google Drive; page offers only “Video not loading?” fallback. Speaker identifies as Gaurav Ojha (HyugaLife) in auto-transcript. | **High** | Confirm speaker identity, current title, permission and approved quote/transcript. Add name/role + a 1–2 line pull quote + captions/transcript + poster image. Compress to web-friendly MP4/WebM (or host natively) with a local fallback. Keep Drive link as secondary. |
| 6 | Reel attribution | All five embeds are labelled only **“Creator collab”**. No creator, brand, campaign or date context. Reel 03 is a GLP-1 educational post co-authored with `@theabsolutescience` (Dr. Abhinav Garg) and not explicitly tied to Mosaic Wellness. Reel 05 promotes **Hkvitals**, a brand absent from the rest of the site. Reel 01 tags HyugaLife only in its caption; Reel 02 is co-authored by `@thehyugalife`; Reel 04 tags `@muscleblazefit`. | **High** | Get written confirmation of the creator, brand, campaign and rights for each reel. Add contextual labels (creator handle + brand + campaign) and direct “Watch on Instagram” links. Decide whether Hkvitals is a Conbray campaign; if not verifiable, remove Reel 05 from the proof section. Keep GLP-1 post’s educational disclaimer/disclosure intact. |
| 7 | Reel 01 playback | Embed context for `Dbvvk-XCyKx` reports `copyright_blocked: true`; audio is licensed music (HUGEL, SOLTO (FR) — “Jamaican (Bam Bam) (Extended Mix)”) not original audio. | **Medium–High** | Test playback logged out/in in target markets; if restricted, replace reel or use a still/thumbnail linked out instead of embedding. Do not strip or edit creator content without permission. |
| 8 | Reel 05 quality | `DUVphIrDFtP` likes are not publicly shown (embed payload says `0`; post page omits count) and view count is `null` in embed data; dated 4 Feb 2026 (oldest of the five); no brand appears on the site. | **Medium** | Prefer fresher, attributable proof; if kept for Hkvitals, present as Hkvitals-branded and do not display like/view counts. Re-verify all metrics at launch. |
| 9 | Embed fragility & privacy | All five reels + testimonial depend on third-party iframes (Instagram, Google Drive); lazy-loaded reels appear as blank dark cards until scrolled into view; embeds can be blocked by consent managers/network restrictions. Privacy Policy claims no cookies/tracking pixels/third-party analytics, yet embeds/fonts make third-party requests. | **High** | Replace/augment with click-to-load or lightweight thumbnail cards (with permission) that link out; add privacy-compliant consent/notice for embeds and self-host fonts if possible; update policy with counsel. Never leave a blank card without a fallback link/image. |
| 10 | Legal pages out of sync | Privacy and Terms (both “Last updated: September 2026”) name `conbray-net.com`; Privacy says form data goes “directly to our team email inbox” but form posts to `contact.php`; no disclosure of Instagram/Google/embed data flows; no legal entity name/address; Terms jurisdiction is “courts in India” with no forum. | **High** | Counsel review; update domain, data flows, processors/embeds, entity details and jurisdiction; make actual form handling match the policy. Add a Privacy link near the form/creator CTA. |
| 11 | Creator form | Google Form titled **“Being a Conbray creator is soo cool :)”**; typo “soo”, emoji, Google-default styling, no description, no niche/follower/location/email fields, phone mandatory, grammar issues (“Why you are creating content… Conbray ? ”), “Youtube” capitalization. Tone clashes with site. | **Medium–High** | Rebuild as branded form/embeddable flow (or clean Google Form if speed matters): fix title/grammar, add description, niche, city, follower range, email, consent/privacy note; decide which fields are truly required. If constrained to Google Forms, at minimum fix title/grammar and add a description, niche field and privacy note. |
| 12 | Vertical naming/order | Canonical-looking list in marquee, verticals grid and contact form: **Fitness & Nutrition, Lifestyle, Beauty, D2C, Finance, Consumer Tech**. But hero says “fitness, beauty, lifestyle…”, creators + creator form list **only five** (no Consumer Tech) in order “fitness, beauty, lifestyle, D2C and finance”; chips shorten “Fitness & Nutrition” to “Fitness”. | **Medium** | Choose one canonical six-item list/order and use everywhere. Confirm whether creators in Consumer Tech are accepted; if yes, add. Keep “Fitness & Nutrition” as full name; chip can be “Fitness & Nutrition” or consistent short label. |
| 13 | Proof gap across verticals | Six verticals are claimed as “deep, not wide”, but all four case studies are wellness/fitness/live-commerce; Beauty, D2C, Finance and Consumer Tech have no case study, result or named proof point. Reels only cover HyugaLife, GLP-1, MuscleBlaze and Hkvitals. | **Medium** | Keep the six-vertical positioning if client stands behind it, but source proof (case snapshots, named campaigns, approved testimonials) for the other four. Do not fabricate clients/results. If proof cannot be sourced, soften “deep, not wide” only with client approval. |
| 14 | HyugaLife duration | Copy says “roster that's grown to 100+ creators over an **ongoing six-month partnership**”; stat says “6 mo / Ongoing partnership”; byline says “6-month partnership”; badge says “Referred us to another brand.” “Ongoing six-month” can mean six months to date or a six-month term still running. | **Medium** | Ask client for precise wording (e.g. “six months in and ongoing” only if true, or “six-month partnership, still active”). Use the same phrasing in case, stat and testimonial byline. Ask whether the referred brand can be named (only with permission). |
| 15 | Logo legibility | `logo.png` is 1600×1600 with a large cream margin; at 34px header height (26px footer) the wordmark is tiny/illegible. No SVG, transparent or horizontal lockup exists. | **Medium** | Request or produce a cropped/clean vector horizontal lockup from the existing artwork (or stack the mark cleanly) for header/footer, keeping the original lockup for OG/large use. Do not redesign the logo unless commissioned. |
| 16 | Client logo files | Mosaic Wellness is 200×200 JPEG (soft when enlarged); Flipkart JPEG has white corners; MuscleBlaze PNG has a baked black background (turns into a black square on dark cards); HyugaLife PNG is 512×513 transparent. Mixed backgrounds/quality. | **Medium** | Request official SVG/PNG client kits with approved backgrounds and usage permission; if unavailable, place each logo on a consistent white/cream tile so backgrounds don’t clash, and cap Mosaic’s display size to avoid blur. |
| 17 | Service labels | Card 1 eyebrow is **“Influencer Campaigns”**; cards 2–4 use **“Execution”, “Reporting”, “Long-term”**. The set mixes category with phase/benefit labels. | **Low–Medium** | Either give all four consistent labels (e.g. Sourcing / Execution / Reporting / Long-term, or four service names) or drop eyebrows. |
| 18 | “Coming soon” promises | The note reads “More case studies — with full campaign recaps and creator testimonials — coming soon.” It promises **creator** testimonials, while the only current testimonial is from a **client** (HyugaLife). | **Medium** | Either deliver more cases before launch or keep the honest note. Ensure “creator testimonials” means creators (not clients) when added. |
| 19 | Logo-wall semantics | Section is “Brands we've talked shop with” with note “Consults, one-off collabs, and conversations still in motion.” Future redesign may be tempted to turn this into a “Trusted by” logo strip. All seven names are text only; **no logo assets exist for them on the site** (so no logo files were skipped). | **Medium** | Preserve the qualifying note verbatim or in spirit. Do not use words like “clients”, “trusted by”, “worked with” or “partners” for this list unless each relationship is confirmed. |
| 20 | Contact form privacy/UX | No privacy link or consent text in the contact card (only footer); no spam protection visible; no stated data owner; relies on `contact.php` whose delivery is untested. Error state points to `connect@conbray-net.com`. | **Medium** | Add consent/notice linking Privacy Policy; confirm backend delivery, spam protection, retention and failure alerts; keep direct email/phone visible; update error email if domain changes. |
| 21 | Favicon.ico | Browsers request `/favicon.ico` → 404 (observed in network log); PNG icons are correctly linked. | **Low** | Add `/favicon.ico` (multi-size) or 301 to PNG. |
| 22 | Copyright year | Footer renders `© <span id="year"></span>` via JS; if JS fails or is blocked, year is blank. | **Low** | Render current year statically at build/deploy or provide a fallback. |
| 23 | CSS duplication | Homepage inlines 25,284 chars of CSS that carry the same rules as `styles.css` (25,286; differences are only surrounding newlines), used by legal/404 pages. | **Low** | Use one stylesheet (or one build source) in the redesign so fixes don’t diverge. |
| 24 | Meta length | Meta description is 246 characters (typical SERP snippet shows ~150–160); OG description 183. Title 64. | **Low** | Tighten meta to ≤ ~155 chars without adding claims; see copy bank. |
| 25 | No social links | No official social profile linked; `sameAs: []`. Off-site `@conbray_` is an unrelated F1 fan account. | **Medium–Low** | Ask client for official profiles; add only verified URLs and mirror in `sameAs`. Never guess handles. |
| 26 | Phone/email formats | JSON-LD telephone `+91-7428064683` vs display `+91 74280 64683` (same digits); email only `connect@conbray-net.com`, no `connect@conbray.com` evidence. | **Low** | Standardise display and E.164 `tel:`; keep one email unless client confirms a new one. |
| 27 | Response promise | “We reply within one business day” appears on form + success message. No evidence of actual SLA/automation. | **Medium** | Confirm the team can honour it through launch/pause periods; otherwise change to an honest range (client decision). |
| 28 | Creator captions | Captions are third-party text with informal grammar (“better absorption , deeper sleep”, “fatigue..”) — not site typos, but don’t republish them as Conbray copy without editing/paraphrasing. | **Low** | Quote minimally or paraphrase; keep required disclaimers (esp. GLP-1) intact. |

### 6.1 Copy, spelling & style notes

- **Hard spelling errors on the main site:** none found. The only spelling error is on the **Google Form (“soo”)**, plus “Youtube” casing and malformed question wording.
- **Punctuation/consistency to normalise in redesign:**
  - Oxford comma is inconsistent: “audience fit, content quality, and past brand performance” vs “sourcing, vetting and managing” / “reach, engagement and content performance”. Pick one (the site mostly skips it).
  - Currency style mixes “₹1 Lakh” and “₹1L” in the same dropdown. Suggest `Under ₹1 Lakh`, `₹1L–₹5L`, `₹5L–₹20L`, `₹20L+` (or consistent “₹1 Lakh–₹5 Lakh”).
  - Service eyebrows mix category/phase labels (see #17).
  - “Mosaic Wellness's” is acceptable possessive style but reads awkwardly; rephrase to “the GLP-1 weight-loss line from Mosaic Wellness” if a rewrite is wanted.
  - “No follower minimum obsession” is colloquial and slightly ambiguous; refine per copy bank without turning it into “no minimum”.
  - “HyugaLife” (one word, camel case), “MuscleBlaze” (one word, camel case), “Flipkart”, “HealthKart”, “Mosaic Wellness”, “Hkvitals” casing must be preserved exactly.
  - The logo source line is lowercase **creators X brands**; the page title uses **Creators X Brands**. Keep that distinction (logo = lowercase lockup; prose/title = title case).
  - `Mosaic Wellness` GLP-1 copy: keep health claims strictly to what is stated; do not extrapolate from Dr. Abhinav Garg’s educational reel into Conbray performance claims.

---

## 7. Redesign guardrails

### 7.1 What must survive

- **Conbray / Creators X Brands** and the descriptor **influencer marketing agency, India**.
- The core narrative: **creators have reach, brands have budget, Conbray makes it click**; vetted network; end-to-end execution; direct access to the person running the campaign.
- All six verticals with their exact names, and the six-vertical marquee/list.
- The four services, four process steps, and the “four ways in, no hand-offs” / “brief to report, in four steps” structure.
- All four case studies with their exact qualifiers: **100+ creators, 6 mo/ongoing, referral** (HyugaLife); **multi-creator, GLP-1 weight-loss line** (Mosaic Wellness); **long-term, live commerce, still hands-on** (Flipkart); **via a partner agency, 15+ micro-creators, fitness** (MuscleBlaze).
- “Also in the mix” names **and** the qualifier that they are consults/one-off collabs/conversations — or remove the section only with client approval.
- The **HyugaLife testimonial** video (upgraded technically/editorially, not replaced by a fake quote).
- The **five reels** (or an approved, attributed subset) with links back to Instagram and working fallbacks.
- Creator recruitment facts: paid campaigns, long-term partnerships, no spam/random DMs, five named creator verticals (pending confirmation on Consumer Tech), and the application CTA.
- Contact details: `connect@conbray-net.com`, `+91 74280 64683` (or client-confirmed replacements), contact form fields/options, “We reply within one business day,” direct email/call option.
- Legal pages (Privacy Policy, Terms of Use) and custom 404 tone.
- The existing palette and type pairing (cream/charcoal/orange/gold; Anton + Work Sans) unless a deliberate brand evolution is requested — it is distinctive and already ownable.

### 7.2 Never add without written client confirmation

- Founder/team names, bios, photos, founding year, headcount, city/address, legal entity or registration numbers.
- Any new numbers: creator-network size, combined reach/followers, “X+ campaigns”, “X% engagement”, “Xx ROI”, “X-day turnaround”, awards, “India’s #1” or similar rankings.
- “AI-driven / AI-powered”, “free deal sourcing”, “100% outcome-driven”, “Delhi-based” — these appear only off-site, not in the current site content.
- A “Trusted by / Clients include” framing for the seven “Also in the mix” names.
- Any social handles, including `@conbray_`.
- “Tier 2 / Tier 3 specialist” or “one-to-two-day delivery” as general agency positioning — only in the HyugaLife testimonial’s own context, and only after the quote/name are approved.
- Client results, sales lifts, before/after outcomes, or medical claims for GLP-1 or supplements.
- Fake or staged photos of the team, office, campaigns, creators or clients. If no real imagery exists, stay typographic or use client-approved real assets; do not use stock people as “the team” or “clients”.
- Extra client logos or brand names beyond the 11 named on the page.

### 7.3 Decisions needed from the client before copy lock

1. Primary domain (`conbray.com` vs `conbray-net.com`) and which email domain stays active?
2. Is “50+ brands” accurate? What definition, and can it be substantiated if challenged?
3. HyugaLife: exact partnership wording (“ongoing six-month” — six months to date? still active?), current creator count, permission to name the referred brand?
4. Testimonial speaker: confirm Gaurav Ojha’s name/title, permission to identify him and HyugaLife, approve a short pull quote/transcript? Can we host a compressed video natively with captions?
5. Hkvitals: did Conbray run this campaign? Keep, attribute or remove Reel 05? Confirm attribution/rights for all five reels.
6. Mosaic Wellness: confirm whether Reel 03 (Absolute Science/Dr. Abhinav Garg) is the campaign referenced and how the brand should be named; confirm health/claims compliance.
7. Creator verticals: is Consumer Tech open to creators? What fields should the creator form collect and where should data go?
8. Official social profiles (if any) and permission to link.
9. Legal entity name/address, jurisdiction, data handling, form backend/processor, and privacy/consent text.
10. Can we get official vector/client logo files, or should we recut the existing padded logo for header use? Any real campaign/team photography available?

---

## 8. Copy bank — refined lines with no new facts

**How to use:** Every line below is a tighter restatement of something already on the site (or, where explicitly marked, from the public HyugaLife video auto-transcript). Numbers are site-stated, not independently verified: **re-confirm all figures before launch**. `[VERIFY]` = confirm before use; `[TESTIMONIAL — CONFIRM]` = only in the video, pending speaker/quote approval.

### 8.1 Hero & top of page

| Element | Original | Refined recommendation | Alternate / notes |
|---|---|---|---|
| H1 | Creators have the reach. Brands have the budget. We make it click. | **Keep as-is.** It is the brand line, and every word is doing work. | Shorter mobile lockup: **“Reach meets budget. We make it click.”** |
| Subhead | Conbray plugs brands into a vetted network of creators across fitness, beauty, lifestyle, D2C, finance and consumer tech — and runs the campaign end to end, not just the intro email. | **“Conbray plugs brands into a vetted creator network across six verticals — and runs the campaign end to end. Not just the intro email.”** | If listing verticals nearby: **“Conbray connects brands with vetted creators in fitness, beauty, lifestyle, D2C, finance and consumer tech — and runs the campaign end to end, not just the intro email.”** |
| Side point 1 | **Straight to execution.** Your brief goes directly to whoever's running the campaign — no rotating cast of account managers, no game of telephone. | **“Straight to execution. Your brief goes to the person running the campaign — no account-manager relay, no game of telephone.”** | |
| Side point 2 | **Vetted, not just listed.** Every creator in the network is screened for audience quality before a brand ever sees the name. | **“Vetted, not just listed. Every creator is screened for audience quality before a brand ever sees the name.”** | |
| Primary CTA | Get a proposal | **Keep “Get a proposal.”** | Alternate: “Send us your brief” (matches the form intent; button is “Send brief”). Keep one CTA phrase per intent. |
| Secondary CTA | See what we do | **Keep.** | |
| Nav CTA | Start a campaign | **Keep.** | |
| Stat 1 | 50+ / Brands we've worked with | **50+ / Brands we've worked with** `[VERIFY]` | If the number can’t be substantiated, replace with a concrete, verified metric — do not swap in an invented one. |
| Stat 2 | 6 / Verticals covered | **6 / Verticals covered** | |
| Stat 3 | Direct / No layers between brief and execution | **Direct / No layers between brief and execution** | |

### 8.2 Case studies

| Element | Refined recommendation |
|---|---|
| Section title | **Brands who've put us to work.** (keep) |
| Section note | **“A few of the partnerships we're proudest of — across creator programs, campaigns and live commerce.”** (keep; optionally “A few of our proudest partnerships — across creator programs, campaigns and live commerce.”) |
| HyugaLife one-liner | **“Built from the ground up: a creator roster grown to 100+, sourced, vetted and managed through an ongoing six-month partnership.”** `[VERIFY “ongoing six-month”]` |
| HyugaLife badge | **“Referred us to another brand.”** (keep; only add the brand name if client permits) |
| HyugaLife stats | **100+ / Creators managed** · **6 mo / Ongoing partnership** (keep aligned with final duration wording) |
| Mosaic Wellness one-liner | **“A multi-creator campaign for the GLP-1 weight-loss line from Mosaic Wellness — where creator credibility and careful messaging matter more than reach alone.”** |
| Mosaic stats | **Multi / Creator campaign** · **GLP-1 / Weight-loss category** (descriptive, not performance metrics) |
| Flipkart one-liner | **“Partnered with Flipkart to help build out its live-commerce program — a long-term collaboration that's still hands-on today.”** |
| Flipkart stats | **Live / Commerce program** · **Ongoing / Long-term partner** |
| MuscleBlaze one-liner | **“Contributed to a MuscleBlaze campaign via a partner agency — running outreach and execution across 15+ micro-creators in fitness.”** *(Never drop “via a partner agency.”)* |
| MuscleBlaze stats | **15+ / Micro-creators** · **Fitness / Category focus** |
| Closing note | **“More case studies — with full campaign recaps and creator testimonials — coming soon.”** (keep or remove if shipping new cases) |

### 8.3 Testimonial block

| Element | Refined recommendation |
|---|---|
| Kicker / title | **Client testimonial** / **Don't take our word for it.** (keep; strong) |
| Description | **“Hear straight from the HyugaLife team on what it's been like to build their creator program with Conbray.”** |
| Byline | **HyugaLife** / **Creator Program · 6-month partnership** (keep consistent with final duration wording) |
| Speaker line (new, requires approval) | **“Gaurav Ojha, HyugaLife”** `[TESTIMONIAL — CONFIRM name, title, permission]` |
| Pull quote (new, requires approval) | **“They scouted creators for our Tier 2 and Tier 3 campaigns — and pulled off deliverables on very short notice.”** `[TESTIMONIAL — CONFIRM against audio; publish only as an approved, verbatim quote]` |
| Fallback link | **“Watch the testimonial on Google Drive ↗”** now; once re-hosted: **“Watch the HyugaLife testimonial.”** |

### 8.4 “Also in the mix” & past collabs

| Element | Refined recommendation |
|---|---|
| Logo wall title | **“Brands we've talked shop with.”** (keep) |
| Logo wall note | **“Consults, one-off collabs and conversations still in motion.”** (keep the qualifier close to the names) |
| Collabs title | **“Past collabs, straight from Instagram.”** (keep) |
| Collabs note | **“A handful of creator posts from campaigns we've run, across brands and verticals.”** |
| Collabs hint | Keep only if embeds are reliable: **“Hit play on any reel — they run right here on the page.”** If click-to-load/linked cards: **“Press play here, or open any reel on Instagram.”** |
| Reel context labels (replace generic “Creator collab”; all need confirmation) | 01 **HyugaLife · @vashu_jain_** `[VERIFY campaign link]` · 02 **HyugaLife · @hardik.aroraa × @thehyugalife** · 03 **GLP-1 education · @dr.abhi.nextgenmd × @theabsolutescience** `[VERIFY Mosaic link]` · 04 **MuscleBlaze · @rachna.bijlani** · 05 **Hkvitals · @luckyflexx** `[VERIFY campaign; otherwise remove]` |

### 8.5 Services, Why, Verticals & Process

| Section | Refined recommendation |
|---|---|
| Services title | **“Four ways in, no hand-offs.”** (keep) |
| Services note | **“However the brief starts, it moves through the same hands all the way through.”** |
| Service 1 | **Creator sourcing & matching** — “We shortlist against your brief, not a generic follower count — audience fit, content quality and past brand performance come first.” |
| Service 2 | **Campaign management** — “Briefing, negotiation, content approvals, posting schedules and usage rights — handled. You review outputs; you don't chase creators.” |
| Service 3 | **Performance tracking** — “Reach, engagement and content performance, rolled into one clear post-campaign report you can take into your next budget conversation.” |
| Service 4 | **Ambassador programs** — “For brands that want a consistent face over months, not a one-off post — we build and manage ongoing creator partnerships.” |
| Why statement | **“Most agencies put layers of account managers between you and the work. We don't. Your brief goes straight to whoever's running the campaign.”** |
| Why 01 | **A vetted network, not a directory.** “Every creator is screened for audience quality and content fit before we pitch them to a brand.” |
| Why 02 | **No telephone game.** “Your brief goes straight to the person running the campaign — nothing gets lost in a chain of hand-offs.” |
| Why 03 | **Built for six verticals, not all of them.** “Fitness, beauty, lifestyle, D2C, finance and consumer tech — we know these spaces well enough to push back on a bad brief.” |
| Verticals title | **“Six verticals. Deep, not wide.”** (keep) |
| Verticals note | **“Our creator network is organised around these six categories, so your shortlist starts relevant.”** |
| Fitness & Nutrition | “Trainers, athletes and nutrition creators whose audiences act on a recommendation.” |
| Lifestyle | “Everyday-life creators whose feeds double as product discovery.” |
| Beauty | “From skincare routines to full glam — creators with real credibility in the category.” |
| D2C | “Creators who know how to turn a single product drop into a launch moment.” |
| Finance | “Finance and fintech explainers who make a product feature sound like useful advice.” |
| Consumer Tech | “Reviewers and unboxers audiences wait for before they buy.” |
| Process title | **“Brief to report, in four steps.”** (keep) |
| Process steps | 01 **Brief** — “We get clear on goals, budget and category before a single creator name comes up.” · 02 **Shortlist** — “A curated shortlist matched to the brief, with the case for every pick.” · 03 **Execute** — “We run negotiation, briefing, content approvals and posting.” · 04 **Report** — “After go-live, a clear report: reach, engagement and what to do next.” |

### 8.6 Creators & contact

| Element | Refined recommendation |
|---|---|
| Creators title | **“Creator? We should talk.”** (keep) |
| Creators body | **“We're always looking to add creators across fitness, beauty, lifestyle, D2C and finance. We're not obsessed with follower minimums — we care more about who's actually watching you.”** `[VERIFY whether Consumer Tech is open to creators and add it if so]` |
| Creators checklist | Keep four items exactly: **Paid brand campaigns** · **Long-term brand partnerships** · **No spam, no random DMs** · **Fitness · Beauty · Lifestyle · D2C · Finance** (align with final vertical list) |
| Creators CTA | **“Join as a creator.”** (keep) |
| Creator form title | **“Join Conbray's creator network.”** (replaces “Being a Conbray creator is soo cool :)” — fix the typo at minimum) |
| Creator form description | **“Tell us who you are, where you create and why you want to work with Conbray.”** *(only if those fields actually exist; otherwise simply “Apply to join Conbray's creator network.”)* |
| Creator form fields | **What is your name?** · **Your social handles (Instagram, YouTube, etc.)** · **Phone number** · **Why do you create content, and why do you want to work with Conbray?** — plus add niche, city, email and privacy note if rebuilt. |
| Contact title | **“Let's put your brand in front of the right people.”** (keep; keep “the right” highlighted) |
| Contact body | **“Tell us about the campaign and we'll come back with a creator shortlist and a plan — or just email or call us directly. No form required.”** |
| Direct note | **“Prefer to skip the form? Email or call, and we'll take it from there.”** |
| Form submit button | **Send brief** (keep) |
| Form response promise | **We reply within one business day.** (keep only if the team can honour it) |
| Form success | **“Thanks — we'll be in touch within one business day.”** (keep) |
| Form error | **“Something went wrong. Please email connect@conbray-net.com directly.”** (update email if domain changes) |
| Optional consent line (align with privacy policy/counsel) | **“We'll only use these details to respond to your enquiry. Read our Privacy Policy.”** |

### 8.7 Meta & social copy

| Element | Refined recommendation |
|---|---|
| Title (64) | **Conbray — Creators X Brands \| Influencer Marketing Agency, India** (keep) |
| Meta description — safe, ≤155 chars (143) | **“Conbray connects brands with vetted creators across fitness, beauty, lifestyle, D2C, finance and consumer tech — and runs campaigns end to end.”** |
| Meta description — with stat, confirm first (124) | **“India-based influencer marketing agency connecting brands with vetted creators across six verticals. 50+ brands worked with.”** `[VERIFY 50+]` |
| OG description | **“India-based influencer marketing agency connecting brands with vetted creators across six verticals. 50+ brands worked with.”** `[VERIFY 50+]` or use the safe meta line above |
| OG title | **Conbray — Creators X Brands** (keep) |

### 8.8 Reusable one-liners (all grounded in site copy)

- **“Reach meets budget. We make it click.”**
- **“Vetted, not just listed.”**
- **“Straight to execution.”**
- **“Four ways in, no hand-offs.”**
- **“Six verticals. Deep, not wide.”**
- **“Brief to report, in four steps.”**
- **“Brands who've put us to work.”**
- **“A 100+ creator program, built from the ground up.”** `[HYUGALIFE — VERIFY duration wording]`
- **“15+ micro-creators in fitness — outreach and execution via a partner agency.”** `[MUSCLEBLAZE]`
- **“Long-term, live-commerce, still hands-on.”** `[FLIPKART]`
- **“Creator? We should talk.”**
- **“Don't take our word for it.”**
- **“Brands we've talked shop with — consults, one-off collabs and conversations still in motion.”**

### 8.9 Do-not-use list (even if it sounds good)

- “India’s #1 / leading / award-winning influencer marketing agency”
- “500+ creators”, “10M+ combined reach”, “250K+ followers”, “1000+ campaigns”
- “10x ROI”, “guaranteed results”, “viral campaigns”, “sales lift” (none are on the site)
- “Trusted by HealthKart, Alpino, Pintola…” / “Clients include…” for the Also-in-the-mix list
- “Delhi-based” / “Mumbai-based” / “Headquartered in …”
- “Founded in 2025 by …” / founder names / “our team of experts”
- “AI-powered / AI-driven” (off-site only)
- “Tier 2/3 specialists” or “deliver in 24–48 hours” as general agency claims (testimonial only, unconfirmed)
- “No follower minimum” (the site says “no follower minimum obsession” — do not harden it into a policy)
- “We work with Flipkart, Mosaic Wellness, MuscleBlaze…” without the case-specific qualifiers (especially “via a partner agency”)
- “Hkvitals client” (unverified)
- “@conbray_” / any guessed social handle
- “Six-month campaign completed” for HyugaLife if the partnership is still ongoing
- Invented testimonials, star ratings, review scores or award badges

---

## 9. Method, limitations & source log

### 9.1 What was done

- `curl` crawl of homepage, legal pages, `robots.txt`, `sitemap.xml`, `styles.css`, `script.js`, `404.html`, `contact.php` (GET/OPTIONS/empty POST) and every referenced image; common-path probes for hidden pages; status/content-type checks on `conbray.com`, `www.conbray.com` and `conbray-net.com`.
- Byte comparison of live `conbray.com` HTML against `research/original/index.html` (identical, 50,682 bytes).
- Headless Chromium rendering of the live page (desktop 1440px), network log, console log, and screenshots to confirm reels/testimonial actually display and to inspect logo presentation. Reel metadata was read from the rendered Instagram embed payload and each post page; Drive metadata from the public file; Google Form structure from the rendered form and preloaded data.
- Testimonial audio extracted from the public Drive file and machine-transcribed with Whisper `small.en`; two passes were compared. Spelling of proper nouns was checked against public web sources. **Transcript is machine-generated and not verified verbatim.**
- Off-site checks via web search / fetch for corroboration only (LinkedIn, Internshala, Absolute Science, Gaurav Ojha); nothing off-site is treated as site fact.

### 9.2 Limitations

- **No test enquiry was submitted** through `contact.php` or the Google Form; email deliverability, inbox routing, spam handling and confirmation messages are unverified.
- **No calls or emails** were made to the phone number/email; both are reported as displayed.
- **Instagram/Google/Drive data is a snapshot** (29 Dec 2026) and can change; embed comment counts already differed from post-page counts at audit.
- **Auto-transcript** may contain errors in names, numbers and exact phrasing (e.g., “within like a day or two” was uncertain in one pass). Only use after human review and client approval.
- **Legal summaries** are content descriptions, not legal advice.
- Off-site signals may be outdated or user-maintained; they are included only to flag questions for the client.
- No `robots.txt`/sitemap entries or links revealed any additional pages beyond those listed; `contact.php` source was not accessible.

### 9.3 Source log (all checked 29 Dec 2026 unless noted)

| Source | Result |
|---|---|
| `https://conbray.com/` (+ `www.` + `/index.html`) | 200; 50,682 B; matches local snapshot |
| `https://conbray.com/privacy-policy.html` | 200; 5,226 B; last updated September 2026 |
| `https://conbray.com/terms.html` | 200; 5,177 B; last updated September 2026 |
| `https://conbray.com/404.html` | 200; 1,582 B |
| `https://conbray.com/robots.txt` / `sitemap.xml` | 200; both reference `https://conbray-net.com/...` |
| `https://conbray.com/styles.css` / `script.js` | 200; 25,286 B / 1,427 B |
| `https://conbray.com/contact.php` | GET/OPTIONS 405; empty POST 422 |
| `https://conbray.com/images/...` | 8 assets, all 200 (details §4.15) |
| `https://conbray.com/favicon.ico` | 404 |
| `https://conbray-net.com/` | 200; Squarespace “Coming Soon” HTML (3,009 B); same HTML for image paths |
| `https://conbray-net.com/sitemap.xml` / `robots.txt` | 401 Private Site / 200 robots disallowing all |
| `https://drive.google.com/file/d/1PHeZCULVDzrQVajLHFxU_BvNYBbBj3LX/view` and `/preview` | 200; `IMG_2586.MP4`; 54.64 s; 189,009,234 B |
| `https://docs.google.com/forms/d/e/1FAIpQLSfq8HsYBpY2YUfk9p4xqU7b6ypQ9HCW9Mvg6YhTkLIdfWzJKw/viewform?usp=header` | 200; open; 4 required questions |
| `https://www.instagram.com/reel/{shortcode}/` and `/embed/` | All five render; metadata in §4.6 |
| Off-site: `linkedin.com/company/conbray`; `linkedin.com/in/gauravojhaa`; `internshala.com/company/conbray-1756457851`; `instagram.com/conbray_`; `absolutescience.in` | Used for §5.3 context only — not site facts |

---

*End of audit. Prepared for the Conbray redesign research phase. Preserve the qualifiers, confirm the flagged claims, and let the real proof — 100+ HyugaLife creators, the HyugaLife testimonial (once its speaker and quote are approved), honest “also in the mix” relationships, and a straight-talking service model — carry the new site.*


