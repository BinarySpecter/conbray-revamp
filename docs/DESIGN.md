# Conbray — Design & Philosophy

> **The idea in one line:** Conbray doesn't sit between creators and brands. It's the point where they click.
>
> **Design read:** A creator-led growth studio for brand marketers and founders in India, rebuilt as a bold editorial campaign desk — warm paper, black ink, signal orange, blueprint cobalt, oversized grotesk type, real creator posts, and motion with a job to do.

**Live:** [conbray-revamp.vercel.app](https://conbray-revamp.vercel.app) · **Repo:** [BinarySpecter/conbray-revamp](https://github.com/BinarySpecter/conbray-revamp)

---

## 1. Why the old site had to go

The 2025 site had good raw material and honest copy, but it read like a template assembled section by section:

| What was there | Why it felt dated | What we did instead |
|---|---|---|
| 11+ near-identical blocks, long scroll, repeated split headers | No rhythm or hierarchy; every section shouted at the same volume | 10 deliberate sections, each with its own layout family and a clear job in the story |
| Anton headlines everywhere + cream/orange highlight bars | Read as "2024 Canva poster" rather than a contemporary studio | Bricolage Grotesque as an expressive display/body-adjacent voice; Manrope for reading; DM Mono for indices and labels |
| Hero had no creator or campaign imagery above the fold | An influencer agency with no proof of creators in the first viewport | A real creator × brand match deck built from actual Conbray campaign reels |
| Four identical zig-zag case blocks with logo endcaps | Work blurred together; stats weren't given room to land | Five distinct case treatments: an orange 500+ HyugaLife dossier, an amber/ink Gritzo results card, a photo/ink split, a cobalt Flipkart block, and a full-width fitness strip |
| Five Instagram iframes loading on page load | Slow, visually noisy, links to individual reels were hard to discover | Self-hosted, compressed MP4s: five real reels play inline with separate **Play** and **Watch on Instagram** actions per card; the HyugaLife testimonial plays in a native portrait `<video>` player |
| "Coming soon" placeholder, generic 3-column "Why us" cards | Reduced credibility and looked unfinished | Removed "coming soon"; "Why Conbray?" became a single orange typographic spread with the current deck's three principles: The Right Creators, Deadlines Mean Deadlines, We Show Up |
| Contact form posted to a PHP script with no real error/success states | Opaque, untrustworthy | Validated two-step brief builder that opens a pre-filled email draft (and offers copy / edit / direct rails) |

---

## 2. What we learned from the reference threads

The two X threads pointed to better inputs, not better decoration. We studied every destination and pulled out principles we could apply without copying anyone.

### From [@RealMarvelX — "give it better design references"](https://x.com/RealMarvelX/status/2137427025379864670)

| Reference | What we took | How it shows up on Conbray |
|---|---|---|
| **Landing Love** (`landing.love`) | Motion should be authored as part of the page narrative, not sprinkled on top | One load choreography in the hero; one scroll-linked process thread; one marquee; everything else uses restrained reveals |
| **React Bits** (`reactbits.dev`) | Small, composable interaction primitives create delight without a heavy 3D stack | Real "Click" match-cycler with spark burst, rotating typographic ring, count-up stats, split-line reveal, magnetic-feeling hover states |
| **Huemint** (`huemint.com`) | Test colour in real compositions and check contrast before committing | Semantic palette: paper + ink as the base (roughly 80% of the page), signal orange for action/heat, cobalt for the creator chapter, gold only on dark/blue, green/blue/yellow only as brand-accurate case accents |
| **Haikei** (`haikei.app`) | Backgrounds should be generated shapes with intent, not generic blobs | CSS grid-paper in the hero, concentric print rings, fixed film grain, halftone-free flat colour blocks |
| **Land-book** (`land-book.com`) | Layout families must vary; typography carries hierarchy | Poster hero, editorial proof grid, asymmetric case files, sticky ledger, bento photo grid, colour-block manifesto, ruled process, film-strip rail |
| **Regards Design footers** (`regards.design/footer-sections`) | The footer is a designed ending, not a sitemap afterthought | Input-meets-foreground footer: big email link, two compact link groups, the official Conbray lockup on a cream signature card, quiet legal line, back-to-top |

### From [@maxinspo — "AI slop got killed with these"](https://x.com/maxinspo/status/2137138320056476066)

| Reference | What we took | How it shows up on Conbray |
|---|---|---|
| **Hallmark** (`Nutlope/hallmark`) | Brand pages need a distinct identity system, not a UI-kit look | Ownable campaign-desk system anchored by the supplied Conbray lockup, orange/ink/paper/cobalt palette, custom shapes and typographic rules |
| **Emil Kowalski's skills** (`emilkowalski/skills`) | Polish lives in timing, easing, and restraint | Short expo-out reveals, spring only where something physically changes (card swap), crisp 150–300 ms hover states |
| **Impeccable** (`pbakaus/impeccable`) | Self-review against spacing, hierarchy, contrast, and overflow | Documented QA pass across 1440, 1024, 768, and 390 px; played-through form, accordion, menu, rail, and click interactions |
| **Moodboard first** (`adeline-ai/moodboard-first`) | Lock references, palette, and type before writing components | Research, copy audit, asset manifest, and this document came before the final build |
| **Anthropic skills / taste-skill / anti-slop UI / UX rules** | Explicit anti-pattern lists beat vague "make it modern" instructions | See §8 Anti-patterns we deliberately avoided |

We did **not** import React Bits or any component library. The signature interactions were rebuilt in ~100 lines each with Motion and CSS so they match the brand and stay within a small JS budget.

---

## 3. Creative concept: "The Campaign Desk"

Conbray is not an ad agency with a mood board; it is a small, direct team that matches real creators with real brands and runs the work. The site behaves like a **campaign desk**:

- **Poster headlines** set the point of view.
- **Case files** lay out the proof, with big verified numbers and labelled house commentary.
- **Real creator stills** from Conbray's own Instagram collabs replace stock "influencer" imagery.
- **Editorial colour blocks** (signal orange, blueprint cobalt, black ink) separate chapters, the way a magazine uses full-bleed colour pages.

### The central metaphor: "Make it click"

"Creators × Brands. We make it click." is not just a tagline; it's the interface.

- The hero pairs real creators with the brands they posted for.
- A large orange **CLICK** disc cycles four verified pairings (Rachana Bijlani × MuscleBlaze, Vashu Jain × HyugaLife, Hardik Arora × HyugaLife, Lucky Flexx × HK Vitals). Each press fires a 14-piece spark burst and swaps the front card and ticket.
- The idea repeats quietly: the `×` sits in the wordmark, the section headlines use "×"/dots, and the footer ends on the same promise.

### Voice

Confident, plain-spoken, culturally fluent, no fluff. Short declaratives do the work:

- "Proof, not promises."
- "Four ways in. No hand-offs."
- "Six verticals. Deep, not wide."
- "Direct by design."
- "Brief in. Report out."
- "Creator? We should talk."

No "elevate", "unlock", "seamless", "leverage", "empower", "game-changer", "storytelling", or fake thought-leadership. No exclamation marks, no em dashes, no invented claims.

---

## 4. Visual system

### 4.1 Colour tokens (contrast-checked)

| Token | Hex | Role | Contrast notes |
|---|---|---|---|
| `--paper` | `#EFEBDA` | Primary canvas; exact cream background of the supplied Conbray logo | Ink on paper ≈ 16:1; logo blends seamlessly |
| `--paper-soft` | `#F8F5EC` | Cards, forms, quote surfaces | Ink on paper-soft > 16:1 |
| `--paper-deep` | `#E3DDCB` | Placeholder blocks, subtle depth | Used sparingly |
| `--ink` | `#111110` | Text, dark chapters, marquee band | Preferred over pure black |
| `--ink-muted` | `#5A5650` | Secondary text and placeholders | 6.35:1 on paper |
| `--signal` | `#FC471A` | Brand heat: hero word, CTA hover, Why chapter, CLICK disc | Ink on signal = 5.45:1; signal on paper = 3.02:1 (large display only) |
| `--signal-deep` | `#C9340D` | Small orange text and focus ring on paper | 4.6:1 on paper |
| `--cobalt` | `#2743FF` | Creator chapter, Flipkart card | Paper on cobalt = 5.49:1 |
| `--gold` | `#FFC53D` | Accent on dark/blue surfaces | 11.97:1 on ink; 3.99:1 on cobalt (large text/borders only) |
| `--green` | `#0F7A5A` | Mosaic case accent | Paper on green = 4.63:1 |
| Case accents | `#F47B20`, `#0F7A5A`, `#2452D9`, `#F2B800` | Brand-adjacent case hero backgrounds | Body copy switches to ink on orange/yellow and full paper on green/blue |

**Rules enforced after audit:** no small text below `ink/65` on paper or below `paper/65` on ink; full paper on cobalt/green/blue; full ink on signal; placeholders use `--ink-muted`; focus rings use `--signal-deep` (#C9340D).

### 4.2 Typography

| Role | Family | Usage |
|---|---|---|
| Display / headings | **Bricolage Grotesque** (variable, 200–800) | Uppercase, weight 800, tracking −0.045 to −0.07em, leading 0.86–0.95. Expressive, contemporary, and less templated than Anton/Inter |
| Reading / UI | **Manrope** (variable) | Body, buttons, forms, nav; 400–800 weights |
| Labels / indices | **DM Mono** | Uppercase micro-labels, numbers, code-like metadata |

All three are loaded through `next/font/google` (self-hosted, swapped, zero layout shift from external font CSS). The **brand lockup is never re-typeset**: it uses the official supplied artwork, so Bricolage is free to carry display hierarchy without imitating the logo.

### 4.3 Shape & material rules

- **Media & panels:** 24–28 px radius; photo cards 20 px.
- **Buttons & tags:** full pill.
- **Inputs:** 12 px radius.
- **Everything else:** flat, square, and print-like.
- **Depth:** warm-tinted soft shadows on raised surfaces; 1 px ink hairlines for editorial divisions; no glassmorphism, no gradient text, no neon glows.
- **Texture:** fixed 4.5% film grain overlay (non-interactive, GPU-light) + subtle CSS grid paper behind the hero. No background blobs.

### 4.4 Brand logo

The official Conbray lockup supplied by the client is used **as supplied**: cream background, charcoal `CONBRAY` wordmark, orange blocks behind `CO` and `AY`, and the orange `creators X brands` bar.

- The supplied artwork was only trimmed of empty outer padding to create `public/images/brand/conbray-lockup.png` (1,371 × 624); the full 1,600 × 1,600 artwork is preserved at `public/images/brand/conbray-logo.png`. No colours, letters, spacing or elements were redrawn.
- **Header:** official lockup at 48 px mobile / 58 px desktop, blending into the paper token `#EFEBDA` (matched to the logo cream).
- **Footer:** the cream background is part of the supplied logo, so on the ink footer the lockup sits inside a cream signature card.
- **OG image, structured data:** use the official lockup / full logo.
- **Favicons:** original Conbray C-block marks from the previous site (`favicon.ico`, `favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png`).
- The earlier custom typographic `[CO] NB R [AY]` wordmark and the giant footer "CONBRAY" watermark were removed.

### 4.5 Photography

- **Real creator videos** from Conbray's five Instagram reels were downloaded, transcribed as poster stills, and transcoded into web-ready 720×1280 MP4s (`public/videos/reels/`). Still frames are used in the hero match deck; the full videos play inline in the "Straight from the feed" rail.
- **HyugaLife client testimonial:** the original 189 MB, 4K/60 portrait Google Drive master was downloaded and compressed to a 5.1 MB, 720×1280 H.264 MP4 (`public/videos/hyugalife-testimonial.mp4`). It plays through a native player on the homepage (between Work and Services) and on the HyugaLife case page. No Google Drive iframe is used.
- **Editorial India-forward stock** from Pexels (free commercial licence; attribution appreciated) fills the verticals, services, creator CTA, and illustrative case visuals. See `research/assets-manifest.md` and `research/gender-balance-manifest.md` for every photographer and source URL.
- **Representation:** after a whole-site audit (`research/representation-audit.md`), the six verticals were rebalanced to **3 men / 3 women**: male fitness, female beauty, male lifestyle, female D2C, female finance, male consumer tech. Services were also rebalanced to two women, one man, and a mixed-gender creator crew. Stock-model photography is disclosed in the footer; illustrative stock is never presented as a named Conbray creator or a client campaign output, and real credit lines only appear on actual reel cards.

---

## 5. Page architecture

Each section uses a different layout family so scrolling feels like turning pages, not scrolling a template.

| # | Section | Job | Layout family | Signature detail |
|---|---|---|---|---|
| 1 | **Hero** | Stop the scroll; state the promise; make the concept interactive | Typographic poster + layered match deck | Front card plays the active creator's real reel inline (**Play reel**, sound, native controls); "Up next" card advances; CLICK disc cycles 4 verified pairings, pauses any playing video, fires spark burst; live ticket; 2-line desktop headline / 4-line mobile stack |
| 2 | **Proof band** | Back the promise with numbers and recognizable brands | 4-cell ruled stat bar + 8 brand cards (4×2) + mix/separate-conversation rows | Count-up on 1,000+ vetted creators, 500+ creators gone live for HyugaLife, 100+ creators went live on Flipkart, 50+ brands worked with; Gritzo, HealthKart, MyProtein, PURPLE added from current deck; MuscleBlaze partner-agency footnote and Amazon / The Whole Truth conversations |
| 3 | **Work** | Show range across five real partnerships | 5 distinct case files: orange HyugaLife dossier → amber/ink Gritzo results card → ink/photo Mosaic + cobalt Flipkart → full-width fitness strip | Each links to a full case-study page; Gritzo adds the client message "Nice work on taking the campaign live on time" |
| 4 | **Client testimonial** | Provide human proof from real clients; let visitors hear HyugaLife and see Gritzo's post-campaign message | Dark full-bleed cinema band: huge headline + two proof cards on the left, tall portrait film on the right | Self-hosted 0:55 HyugaLife film with native **Play client testimonial** facade; paraphrased "In this video" highlights; Gritzo chat-style card with heart reaction; gold offset frame |
| 5 | **Services** | Explain the offer and the no-handoffs model | Sticky portrait visual + interactive ledger | Selecting a row swaps the visual and animated panel; mobile shows an inline image; imagery balanced across genders and a mixed creator crew |
| 6 | **Verticals** | Prove depth in six categories | Dark bento photo grid (6 cells: 6×2, 3×2, 3×1, 3×1, 4×1, 8×1) | Index chips, full-bleed crops, gradient scrims; 3 men / 3 women across the six categories |
| 7 | **Why Conbray** | Change the emotional temperature and state operating principles | Full-bleed signal orange spread + 3 staggered editorial columns | One black marquee band with six operating phrases |
| 8 | **Process** | Reduce perceived risk | Ruled 4-step timeline with huge outlined numerals | Orange thread fills horizontally (desktop) / vertically (mobile) with scroll |
| 9 | **On camera** | Provide social proof in the wild | Dark horizontal film-strip rail of 5 real creator videos | Inline native MP4 playback (only one reel at a time; previous pauses automatically), scroll-snap rail, prev/next buttons, separate **Play** button and per-reel **Watch on Instagram** link, `Open on Instagram` shortcut while playing |
| 10 | **Creators** | Convert creator audience | Blueprint cobalt split: manifesto + checklist, tilted ring-light portrait | Gold offset frame + "No follower obsession" sticker; external Google Form |
| 11 | **Contact** | Convert brand audience | Big headline + direct contact rail + tactile brief sheet | Full validation, focus management, two-step mailto handoff, copy/edit/direct fallbacks |
| — | **Footer** | Close with confidence | Client-style link block + official lockup on a cream signature card | No typographic watermark; "Back to top", brand-ownership + stock-model disclaimer |

### Supporting routes

- `/work/hyugalife`, `/work/gritzo`, `/work/mosaic-wellness`, `/work/flipkart`, `/work/muscleblaze` — statically generated case files with brand-coloured heroes, numbers band, brief/actions/proof, "Conbray on the work" house line and next-case CTA. HyugaLife carries the full **Client testimonial** film band; Gritzo carries the client message and a dedicated results graphic, keeping stock people off a real client story.
- `/privacy`, `/terms` — migrated legal pages with a sticky table of contents and readable measure. Privacy wording was updated to reflect the mailto brief builder, self-hosted fonts, self-hosted video playback, and outbound Instagram links.

### Reliable in-page navigation

Every `/#section` link (nav, hero CTAs, footer, case-page CTAs, mobile menu) goes through `components/hash-link.tsx`. Next's `<Link>` ignores a click when the destination hash is already in the URL (scroll to top, press Work again = nothing happens). `HashLink` scrolls to the target on every click, updates the hash without a reload, closes the mobile menu via the original `onClick`, and respects reduced motion. Section scroll offsets are set to 80–88 px so headings land cleanly below the sticky header.
- Custom 404 — "Lost in the feed."

---

## 6. Motion & interaction philosophy

Motion is authored in four tiers:

1. **Load choreography (once):** headline lines rise behind masks, sub/CTAs fade up, match deck settles in. 0.8–1.0 s total, expo easing.
2. **Signature interaction:** the CLICK disc. A real `<button>` with a visible focus ring, tooltip-like ring copy, and `aria-live` announcement. Reduced motion keeps the state change but disables the particle burst and spring.
3. **Narrative scroll:** the process thread (transform-only line fill) and the marquee animate on scroll/over time; the proof-band numbers count up **once in place** when the stats first enter view. Section reveal-on-enter animations were deliberately removed after mobile testing: blank-but-present blocks made the page feel like it was "zapping" on phones. Every section is visible from first paint, and the marquee pauses on hover/focus and wraps statically under reduced motion.
4. **Micro-feedback:** underlines, arrow shifts, button press, image zooms, card elevation, accordion height. 150–300 ms, all interruptible.

**Reduced motion:** `prefers-reduced-motion: reduce` removes CSS animation, disables spark bursts and springy card swaps, sets the process line to complete, and turns the marquee into wrapped static content. Motion hooks (`useReducedMotion`) handle JS-driven pieces.

---

## 7. Content integrity & conversion design

### Verified facts only

Every public number, brand name, and claim traces to the original site and the newer Conbray Deck (2):

- 1,000+ vetted creators; fresh outreach when a brief needs someone outside the network.
- 50+ brands worked with; 6 verticals; no layers between brief and execution.
- HyugaLife: long-term creator partnership built campaign by campaign; **500+ creators gone live**; **12+ months working together**; sourcing, campaign execution and ongoing programme management; referred Conbray to another brand; client testimonial video.
- Gritzo: regional campaign across Gujarat; **30+ creators live**; **₹0.20 cost per view**; **2 weeks to go live**; delivered on time and now moving into larger campaigns; client message "Nice work on taking the campaign live on time."
- Flipkart: helped build their live creator programme, bringing creators onto the Flipkart app; **100+ creators went live**; ongoing, long-term and still hands-on today.
- Mosaic Wellness: multi-creator campaign for its GLP-1 weight-loss line; credibility and careful messaging matter more than reach.
- MuscleBlaze: contribution via a partner agency, outreach and execution across 15+ fitness micro-creators (disclosure repeated on cards and page).
- Brand wall: HyugaLife, Gritzo, Flipkart, HealthKart, MuscleBlaze, MyProtein, PURPLE and Mosaic Wellness. Footnote: MuscleBlaze delivered via a partner agency; separate brand conversations: Amazon and The Whole Truth.
- "Also in the mix": Alpino, Pintola, Rareism, Bear House, Brillare, + more — consults, one-off collabs and conversations in motion.
- Creator recruitment: five verticals (fitness, beauty, lifestyle, D2C, finance), paid campaigns, long-term partnerships, no spam/random DMs, no follower minimum obsession.
- Contact: `connect@conbray-net.com`, `+91 74280 64683`, four budget bands, seven category options, one-business-day reply promise.

### Deliberate guardrails

- **No Dr. Abhinav × Mosaic attribution.** His GLP-1 reel is credited as a health explainer; only the two HyugaLife reels sit with HyugaLife, and Rachana × MuscleBlaze / Lucky Flexx × HK Vitals are labelled as creator posts.
- **No "coming soon".** Dropped the old placeholder line.
- **No fabricated quotes.** HyugaLife has a video testimonial and Gritzo has its own client message; house pull-lines are labelled "Conbray on the work" and never shown as client quotes.
- **No fake social proof.** No invented logos, awards, team, founding year, addresses, social handles, or campaign metrics.
- **"Referred us to another brand"** stays unnamed.
- **Flipkart** is never said to be built "from the ground up".

### Contact form without a backend

A static Vercel deploy cannot send email without a third-party key, so the form is an honest, fully working **brief builder**:

1. Inline validation (field-level errors, `aria-invalid`, `aria-describedby`, focus to first error).
2. On valid submit, composes a complete email (name, brand, email, phone, budget, category, message) and swaps to a "One last step: hit send." panel.
3. Auto-opens the visitor's mail app via `mailto:`; the panel stays with **Open email draft**, **Copy brief**, **Edit brief**, and direct email/phone links as fallbacks.
4. Scrolls/focuses the confirmation panel for keyboard and screen-reader users.
5. Budget and category stay optional, matching the source form; phone optional. Name, brand, work email, and message are required.

If Conbray later wants server-side delivery, wire the submit handler to a form endpoint or Vercel Function and replace the success state with a "Brief received" state; the current UI already has full validation and error handling to build on.

---

## 8. Anti-patterns we deliberately avoided

- AI purple/blue mesh gradients, glassmorphism cards, neon glows, gradient headline text.
- Three equal feature cards in a row.
- Repeated left-image/right-text zig-zags.
- Endless marquees or multiple scroll-jacking sequences.
- Custom cursors, fake terminal windows, fake dashboards, fake Lottie styling.
- Inter as default; Anton on every heading.
- Emoji as icons (Phosphor icon family used throughout).
- Pure `#000` / `#fff`; low-contrast gray-on-cream labels.
- 6-line testimonials, invented ratings, "Trusted by" claim inflation.
- Placeholder forms, dead buttons, "coming soon" copy.
- Page-load iframes, autoplay video/audio, unlabelled icon-only controls, hidden focus rings.

---

## 9. Accessibility & performance

- Semantic landmarks (`header`, `nav`, `main`, `section` + labelled headings, `footer`), logical heading order, skip link.
- Keyboard-operable menu (Escape closes, body scroll locks), service ledger buttons with `aria-expanded` + `aria-controls`, hero button with `aria-live` announcement, reels rail labelled region + buttons, visible focus rings on all interactive elements.
- WCAG AA contrast pass on every text/background token combination used, including placeholders and muted labels (see §4.1).
- `prefers-reduced-motion` supported for CSS + Motion.
- Images served via `next/image` (AVIF/WebP, responsive `sizes`), LCP image prioritised, all below-fold images lazy.
- No third-party scripts, no analytics/cookies, no fonts fetched from Google at runtime.
- All video is self-hosted H.264/AAC MP4 with `+faststart`. Testimonial uses `preload="metadata"` + poster; reels and hero match cards use `preload="none"` + poster, so no video bytes download until Play. No third-party iframe is loaded on page load. The testimonial includes a plain fallback file link and a paraphrased "In this video" summary for visitors who cannot or do not want to play audio.
- Static generation for all routes; sitemap, robots, JSON-LD, Open Graph, Twitter card, canonical URLs.
- **Mobile scroll stability:** scroll-triggered opacity/translate reveals were removed, so fast momentum scrolling never lands on blank blocks. All sections and brand logos are server-rendered and the four proof logos are eager-loaded. Count-up numbers were restored in a safe form: the final number is in the SSR HTML, and when the stats first enter view the visible number counts from 0 to its final value in place, once, by writing directly to the DOM node (no React re-renders, stable sr-only label, respects reduced motion, never resets on scroll-back). The hero and 404 use `100svh` instead of `100dvh`, preventing mobile browser-bar resize from reflowing the hero and shifting scroll position below it. Process-line progress remains a transform-only scroll effect. Verified at 390×844: all four logos load before scroll; smooth-scroll to the proof band counts 0→final with zero layout shifts and a stable scrollY.

### QA results (local production build, Lighthouse mobile defaults)

| Page | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 100 | 1.1 s | 0 | 20–70 ms |
| `/work/gritzo` | 100 | 100 | 100 | 100 | 0.9 s | 0 | 40 ms |

- TypeScript `tsc --noEmit`: clean.
- `next build`: all 12 routes generated statically; five case pages via `generateStaticParams` (`hyugalife`, `gritzo`, `mosaic-wellness`, `flipkart`, `muscleblaze`).
- Manual interaction checks: hero CLICK cycles all four pairings and updates the live region; services ledger switches active panel + visual; **hash links scroll on every click even when the hash is unchanged** (hero "See the work", header Work after scrolling back up, mobile menu closes + scrolls); **all five reel videos play inline** (one at a time, automatic pause of the previous reel) and each card's **Watch on Instagram** link opens its exact reel in a new tab; **the HyugaLife testimonial plays natively with sound** on the homepage and case page (paused=false, readyState=4, controls shown, duration 54.7 s); contact form validates empty/invalid states, focuses the first invalid field, builds a complete mailto draft, copies the brief, returns to edit mode with values preserved, and centres/focuses the confirmation panel; mobile menu opens, locks scroll, closes on Escape and link click.
- Responsive checks: no horizontal overflow at 1440, 1024, 768 or 390 px on home and case pages; all visible images load (0 broken).
- Video checks: all five reels played through to `readyState=4` in-browser; playing a new reel pauses the previous one; clicking the first card's "Watch on Instagram" opened `https://www.instagram.com/reel/Daw4UEapNFK/` in a new tab; the HyugaLife testimonial played on both homepage and case page (`paused=false`, 54.7 s duration).
- Navigation checks: hero "See the work" and header "Work" both land at 88 px from the viewport top, including when `#work` is already in the URL; mobile menu closes and scrolls; Start a campaign reaches the contact section.
- Hero playback check (desktop + 390px mobile): pressing **Play reel** played the active creator reel inline (`paused=false`, readyState 4, native controls, 59.1 s Rachana video). Pressing **CLICK** while playing paused the video and advanced to Vashu Jain; pressing the **Up next** card advanced to Hardik Arora; pressing **Play reel** on the new card played Hardik's 63.6 s video.
- Scroll-aware pause check: playing the hero reel, scrolling to 1500px (hero out of view) paused it at 1.8 s, restored the Play reel overlay, and resuming from the top continued from 1.8 s; a playing reel card and the testimonial film also paused and restored their play buttons when scrolled out of view. Each uses a lightweight IntersectionObserver (`threshold: 0`).

---

## 10. Open items for Conbray (not blockers)

1. **Domain consolidation:** the live site is on `conbray.com`, while the email is still `connect@conbray-net.com` and the old canonical/sitemap pointed at `conbray-net.com` (currently a "Coming Soon" page). This build uses `NEXT_PUBLIC_SITE_URL` defaulting to `https://conbray.com` and preserves the working email. Decide the primary domain and 301 the other.
2. **Form delivery:** confirm whether `connect@conbray-net.com` is the right inbox and whether to wire a server endpoint (Formspree/Resend/Vercel Function) instead of the mailto handoff.
3. **Testimonial:** the real HyugaLife film is now compressed and self-hosted, with a prominent native player on the homepage and HyugaLife case page, plus paraphrased "In this video" highlights (Tier 2/3 scouting, communication, fast turnaround, early-stage startup recommendation). Speaker identity (auto-transcript suggests Gaurav Ojha, HyugaLife) and any verbatim quote or timed captions still need client confirmation before being added. Current attribution remains "HyugaLife team".
4. **Reel attribution & rights:** confirm all five Instagram collabs should remain public and whether the GLP-1 / HK Vitals posts belong on the homepage rail long-term. Confirm usage rights for each.
5. **Brand claims & logo usage:** the deck now documents 1,000+ vetted creators, the updated HyugaLife/Gritzo/Flipkart numbers and the brand wall. The supplied logo is used strictly as provided; keep all future brand placements to this artwork.
6. **Creator Google Form:** its live title is "Being a Conbray creator is soo cool :)" with no description. Update the form fields/copy and share the new link if changed.
7. **Case-study visuals:** approved real stills are used for HyugaLife; Gritzo uses a results graphic built only from deck facts (no stock people); Mosaic still uses an illustrative stock portrait (labelled "Wellness" and disclosed in the footer), Flipkart uses a neutral phone-on-tripod recording image, and MuscleBlaze uses an editorial gym photo. Swap in approved campaign stills when available.
8. **Logo files for "Also in the mix" brands:** currently shown as typographic names, which is honest; official SVG logos can be added if permission is confirmed.

---

## 11. Research & working documents

- [`research/content-audit.md`](../research/content-audit.md) — full crawl, facts ledger, typos/contradictions, guardrails.
- [`research/copy-deck.md`](../research/copy-deck.md) — final copy bank, case study copy, form/SEO metadata, guardrails.
- [`research/design-references.md`](../research/design-references.md) — synthesis of the two X threads and the "Culture Desk" direction study.
- [`research/ux-motion-blueprint.md`](../research/ux-motion-blueprint.md) — IA, motion, conversion, accessibility teardown.
- [`research/interaction-lab.md`](../research/interaction-lab.md) — signature interaction specs and reduced-motion fallbacks.
- [`research/assets-manifest.md`](../research/assets-manifest.md) — 18 Pexels photos, photographers, URLs, licence and reuse notes.
- [`research/representation-audit.md`](../research/representation-audit.md) — whole-site gender/repetition audit and the rebalanced 3M/3F verticals mapping.
- [`research/gender-balance-manifest.md`](../research/gender-balance-manifest.md) — 7 male/mixed creator photos sourced to fix the verticals imbalance.
- [`research/deck-2-update.md`](../research/deck-2-update.md) — page-by-page extraction of Conbray Deck (2), superseded numbers, brand-logo rules and all site changes made from the deck.
- Reference library: separate [`references`](https://github.com/BinarySpecter/references) repo — saved X threads, 16 reference notes, 14 screenshots and the full synthesis.
