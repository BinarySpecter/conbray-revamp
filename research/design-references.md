# Conbray Revamp: Design Research and Creative Direction

**Recommended direction:** **The Culture Desk**
**In one line:** Conbray is India's influencer-marketing newsroom. It reads the feed for a living, vets the signal, and runs the campaign end to end.
**Prepared:** 30 December 2026
**Scope:** Research synthesis, live-site critique, one ownable creative direction, and build-ready specifics. No application files were changed for this report.

---

## Read this first: the ten decisions

1. **Replace the skin, not just the spacing.** The live site's cream + orange + Anton + highlighted-word poster look is a recognisable 2025 AI-template combination. Keep Conbray's facts, directness and real creator material; replace the visual world.
2. **One idea runs the page: The Culture Desk.** "Our beat: the feed." The page is structured like a newsroom's front page, wire, dossiers, desks, production ledger and back page. It is a design idea, not a newspaper costume.
3. **Cobalt leads; vermilion becomes the wire.** Paper and ink hold the reading surface. Electric cobalt `#2544F5` becomes the ownable brand colour. The old orange survives only as a hot vermilion ticker band, one "OPEN CALL" stamp, and non-text error borders.
4. **One type family with a width axis.** Self-host **Archivo Variable**: Expanded 800 for 48–112px display type, normal width 400–600 for body and UI. No Anton, no Work Sans, no mono decor.
5. **Eight blocks total, including The Wire and the footer.** After the header (chrome, not counted): Front Page, The Wire, Dossiers, Desks, Process, Creators classified, Contact, Back Page footer. Target **550–700 visible words**, down from roughly 1,045 on the live page.
6. **No card grids and no zigzag.** Every section gets a different layout family: split front page, ticker band, sticky dossier stage, directory ledger, production ledger, classified strip, intake sheet, colophon.
7. **Three signature interactions only.** The Wire (ticker with pause), the Dossier Stage (sticky case media swaps as entries scroll), and the Clip Desk (click-to-load reel dialog). No section fade-ups, no parallax, no magnetic cursor, no counters.
8. **Use only real, verified material.** Five real creator reel stills already exist and are each used once. Four client marks exist. Never invent a metric, testimonial, creator, logo or "live" status. Never stock-photo an Indian creator.
9. **Make the footer a Back Page, not another giant logo.** Cobalt sign-off, compact colophon, one closing CTA, and a giant typographic "YOUR TURN." cropped at the page's bottom edge.
10. **Do not ship until a cold reviewer passes the self-review in §6**, including contrast, 320/390/768/1024/1440 checks, keyboard, reduced motion, no-JS fallbacks, and the cover-the-logo test.

---

## 1. What the references actually teach

### 1.1 Method and limits

The two X posts were not machine-readable without login (the URLs returned only the X shell), so this report works from the link lists supplied in the brief and reads every linked destination directly: all six Thread 1 sites and all ten Thread 2 repository READMEs, plus the relevant skill/reference files inside those repositories (Hallmark's skill, gates, direction and font notes; Impeccable's craft-floor, layout, typeset and rubric; moodboard-first's method and AI-look list; no-slop-ui's bans and checklist; Taste Skill's craft and gate rules; Anthropic's frontend-design skill). All links accessed 30 December 2026.

### 1.2 Thread 1: sites and tools

| Reference | What it actually is | Principle worth stealing | What not to copy |
|---|---|---|---|
| **landing.love** | Curated gallery of 2,377 sites and 12,236 sections, judged through full-page recordings broken into timestamped clips. Site pages list each motion moment and its effect tags. | Judge motion **in sequence**: the handoff from hero to next section matters more than any single effect. Its best examples solve a real content job: Gold Front swaps the work image as each client name takes focus; The Fold offers a motion on/off switch; Rebellion Records lets tilted artist panels slide over a roster grid. Borrow the relationship, not the stack. | Three.js, WebGL, GSAP ScrollTrigger and Lenis are not requirements for credibility. Conbray's proof is creator video, not a shader. |
| **reactbits.dev** | 240 free animated React components (text animations, animations, components, micro-interactions, backgrounds), installable as source in JS/TS with CSS or Tailwind. "Tune every value." | Own the source, tune one component to the brand, and use motion for one job. A single text mask or lightbox is enough. | Shader backgrounds, particles, gradient ASCII, liquid chrome, marquee soup. Installing several effects is the fastest way to look like a component demo. Audit reduced motion and accessibility yourself. |
| **huemint.com** | ML palette generator with brand, website (magazine, monochrome, 1/2/3 accents) and graphic modes. It exposes a **contrast matrix** (0–100 between role pairs), palette locking and a creativity dial. | Pick colours as **roles with contrast targets**, not as swatches. Lock the 3 colours that carry the identity, test them inside real layouts, and generate variants around them. This report's palette was checked the same way. | Do not let "creative temperature" pick the whole palette, and do not ship more than 7 tokens. More accents is not more identity. |
| **haikei.app** | SVG generators for waves, layered waves/peaks/steps, blobs, circle/polygon/symbol scatter, low-poly grids, blurry gradients, etc., with SVG/PNG export. | A generator is useful when it produces a repeatable family of assets that encode the idea. Export static SVG, not runtime code. | Blobs, blurry gradients, waves and peaks are generic decoration for a people-led agency. If the generated shape cannot explain why Conbray has it, do not use it. The "signal square" in this direction is a one-line inline shape; Haikei is not needed. |
| **land-book.com** | Curated website gallery with filters for type (Agency, Landing, Portfolio, Case Study), style (Big Type, Big Footer, Visible Borders, People, Bold Typography, Bright Colors) and colour. | Study hierarchy, photographic cropping and scale in real examples. The filter list is a useful map of what is currently saturated. | The gallery look itself: "Big Type + Bold Typography + Visible Borders + Bright Colors" is now a formula. Filters describe surfaces, not a strategy for Conbray. |
| **regards.design/footer-sections** | 12 handpicked footers from 280+ in the library, sorted by the move they make: (1) the name as big as the page, (2) every link in order, (3) one last line/pitch, (4) a picture to end on. | Decide the footer's job first. Good footers pair **small, scannable links** with **one strong finish**. Exa ends a sentence on electric blue above five tidy link columns; R/GA sets its positioning over a country-code grid; Whitney uses four heavy headings with underlined links. | A plain giant wordmark. Regards says this is the most copied footer of recent years and "a plain one rarely stands out." Do not combine a sitemap, newsletter, giant logo, social wall and illustration without a clear lead. |

**Footer takeaway used here:** take the "one last line" archetype and give it Conbray's own finish. The Back Page pairs the last pitch and a compact colophon with a giant typographic "YOUR TURN." rather than a giant "CONBRAY."

### 1.3 Thread 2: GitHub repositories

| Repository | What it is / strongest material | Principle worth using | Caution |
|---|---|---|---|
| **flohoeller/affectui** | React library for AI/agent interfaces: 341 items, 75 free and MIT. Each item is one `.tsx` file with styles inside, no Tailwind or animation dependency, container-query responsive, reduced-motion aware, accessible labels/live regions. Motion includes Number Ticker, Text Reveal, Grid Background, Shimmer. | Build a small number of **self-contained, ownable components** with styles co-located, container-query behaviour, and accessible states. The Dossier Stage and Clip Desk should be similarly self-contained and dependency-light. | Its subject is AI agent UIs. Do not import agent trees, traces, approval cards or dashboard aesthetics into a marketing site. |
| **Nutlope/hallmark** | A design skill built as a hard **Floor** (never ship), **Reflex** defaults (overrule only on record), and **Finish** craft checks. 50 themes are materials, not layouts. Workflow: real material first, hero built and reviewed cold, page-wide lint in a real browser at eight widths, then a fresh-context finish review. | Its Floor is a ready-made production contract: tokens only; no `transition: all`; never animate width/height/top/left; `overflow-x: clip`; focus-visible instantly; reduced-motion fallback and content visible without scripting; never invent metrics/logos/testimonials; no eyebrow labels, tracked capitals, mono labels, middle-dot meta strings, arrows glued to links; hero headline, sentence and primary action visible at 1280×800; about 80 words per screen; capped container; 6–9 sections; body 16px+. Its spent list (cream/serif/clay, near-black + one neon, pale ground + timid accent, purple-blue, blue for software, centered head over three cards, grain/paper ornament, eyebrow/tracked caps/mono labels/one coloured word) directly condemns Conbray's current look. | Themes are starting materials; a pre-built "look" is still a template. Do not import its CSS wholesale or chase every gate mechanically. |
| **emilkowalski/skills** | Motion and interface craft skills from a design engineer (Vercel/Linear background): whether to animate, purpose, cheapest tool, properties, curves, durations, interruption, reduced motion, hover gating, performance. | Gate every animation: **frequency tier** and **named purpose**. Use CSS transitions for state, CSS animations for predetermined motion, WAAPI/JS only when dynamic. Enter with `ease-out`; use strong curves like `cubic-bezier(0.23, 1, 0.32, 1)`; UI durations 100–250ms; never `scale(0)`; never `transition: all`; reduced motion gets a gentler variant, not necessarily zero; gate hover motion with `(hover: hover) and (pointer: fine)`. "No animation" is a valid success. | Do not install a motion library for a fade; do not make every interaction animate. |
| **LeoStehlik/no-slop-ui** | Review skill for dashboards, forms and tables. Bans glassmorphism, decorative gradients/glow, huge rounded cards, hero sections inside work screens, fake metric grids, eyebrow labels, vague SaaS copy, transform/bounce hover, one-hue purple/blue palettes. Gives a PASS/REVISE/ESCALATE checklist. | Use its checklist for the **contact form, dossier facts and any tabular content**: labels above fields, visible focus, real states (empty/loading/error/success), restrained radii, no nested cards, no invented metrics, no decorative chart. | Its minimal-app rules (no bold marketing display, no asymmetry, no parallax) apply to work screens, not a Persuade homepage. Do not flatten the editorial direction with dashboard rules. |
| **adeline-ai/moodboard-first** | Method: read a brief and 5–10 images, name the shared direction in one sentence, reject images that do not belong, write `DESIGN.md` (given / seen / proposed), design one reference piece first, never invent facts, check against the AI-look list and the "cover the logo" test. | "Mixing two directions gives an average of both." Pick one direction and write it down. Use real images before generated ones. The AI-look table is a compact pre-flight: no small label over every title, no tracked caps, no filler tags, no "01/03" on non-sequences, no one-coloured-word headlines, no mono costume, no cream + serif + terracotta, no near-black + neon, no cards-in-cards, no icon tile above every heading, no arrow on every link. **Last test: cover the logo. Could this belong to any other company?** | It is a method, not a visual style. Applying it does not mean using Figma; it means writing and following a design contract. |
| **pbakaus/impeccable** | 24 design commands, slop detector, craft floor, type/layout/colour/motion rubrics, live modes. Modes matter: Persuade, Operate, Read, Experience. | "Refinement preserves; redesign replaces." Never polish the discarded look. "One authored moment, not scattered effects or identical section fades." Use the squint test for reading order, tune type measure to 45–75ch, set line-height by role, keep all states real, verify the rendered page, and prefer asymmetry/fluidity in Persuade surfaces. | Do not treat its defaults as a neutral style; it asks for a committed visual world. Do not spread effort across 24 commands. |
| **anthropics/skills** | Anthropic's public Agent Skills repo, including the `frontend-design` skill, `canvas-design`, `theme-factory` and `webapp-testing`. `frontend-design` describes current AI clustering and a two-pass plan/critique process. | Its catalogue of generated-design clusters is a precise slop detector: cream + high-contrast serif + terracotta; near-black + acid green/vermilion; broadsheet hairlines with dense columns; identical rounded SaaS cards with one soft shadow; template chrome (tracked caps eyebrow, middle-dot meta, "WORD — fragment", tinted near-black, mono labels, arrow on every button). Build the plan before code, compare it with the default answer, and **spend boldness in one place**. Write in plain, active language. | `theme-factory`'s ten prebuilt themes flatten every brand into a preset. Use as a caution about preset themes, not as the Conbray design system. |
| **nextlevelbuilder/ui-ux-pro-max-skill** | Searchable local design database (styles, palettes, font pairings, UX guidelines, charts, stacks) and a design-system generator with variance, motion and density dials. Priority order: accessibility → touch/interaction → performance → style → layout → type/colour → motion → forms → navigation → data. | Use it as a **checklist and constraint library**, not an author. Concrete floors it repeats: 4.5:1 text contrast, 44×44px targets, 16px body, labels/errors/hints, motion must mean something, no colour-only encoding, reserve media space to avoid layout shift, document tokens semantically. | Query-generated "design systems" sample the average. Never let a database result choose the concept, and never persist unverified generator output. |
| **prathameshagrawal/design-anti-slop** | 25 named patterns across three layers: Visual (V1–V9: gradients, weak hierarchy, uniform radius, icon stamps, shadows, blobs, glass, clay 3D), Structural (S1–S9: canonical SaaS hero, three-box grid, logo soup, fake carousel, bento, uniform-everything, generic sidebar, KPI row, decorative charts), Conceptual (C1–C7: aspirational-empty headlines, verb slop, generic sections, abstract demos, no point of view, fake specificity, missing functional states). | The diagnosis is the useful part: slop is statistical. "Banning specific tokens just shifts the peak." Fix **concept, structure and specificity upstream**, then audit visual/structural/conceptual layers. For Conbray: real UGC and named campaigns fix the conceptual layer; distinct layout families fix the structural layer; the palette/type system fixes the visual layer. | Do not use it as a list of colours to avoid while keeping a generic structure. That just moves the average. |
| **Leonxlnx/taste-skill** | Taste Skill 2.6: reference-driven art direction plus a real-browser finish gate at 1440 / 390 / 320. Its gate has highly specific checks (word budgets, heading line counts, photo grading, mockup rules, overlap rules, motion checks, form placement). | The most useful hard checks for a landing page: headline ≤2 lines including at 390; h2 ≤2 lines at 1440/1024/768 (≤3 at 390); a 5+ word headline at ≥80px is flagged (keep hero display to a short line, or keep it ≤64px); about 650 running words per page; every resting screen has readable words; max two "words beside picture" splits after the hero; no overlapping/touching photos across sections; no photo cut by the viewport under the nav; forms of 2+ fields sit on the page's own ground, not a coloured slab; no automatic carousel without a visible pause control; cards in one row ≥20px apart; label/caption ≥12–13px, running text ≥16–17px. | A gate is evidence, not scripture. Some rules are tuned to its own dealt architectures. Use it as a test suite, not a straitjacket. |

### 1.4 The convergent rules (what nine out of ten sources agree on)

1. **Specificity beats decoration.** Every source that diagnoses AI slop reaches the same cause: the model defaults to the average when the brief is underspecified. Real inputs (Conbray's named campaigns, real numbers, real creator stills, real India context) are the only durable fix. Quotes: Hallmark's "Unique is specific"; design-anti-slop's "statistical problem"; moodboard-first's "cover the logo" test.
2. **One idea, one signature, one authored moment.** Anthropic: "Spend your boldness in one place." Impeccable: "One authored moment, not scattered effects or identical section fades." Hallmark: "One idea per screen, set big." The page should have one thing a visitor remembers.
3. **Layout must follow content type.** Hallmark's 6–9 sections and Impeccable's "topology matches the content" both reject a run of equivalent cards. Different information gets a different form: dossiers are a ledger, verticals are a directory, process is a production flow, creators are a classified notice, contact is an intake sheet.
4. **Type is the voice; restraint is the accent.** Two families at most (one family with a width axis is better). Body at 16–17px+, measure 45–75ch, display tightened, line-height chosen by role. No tracked-caps eyebrows, no mono as "editorial/tech" costume, no one-coloured-word headlines.
5. **Colour is a role system.** Lock a few roles with verified contrast; one accent moment per viewport; no gradients-in-text, glows, glass, or more than one competing specialty colour. Huemint's contrast matrix and Impeccable's contrast/craft rules agree.
6. **Motion must earn its place.** Gate by frequency and purpose; prefer CSS; animate transform/opacity/named properties only; strong `ease-out` for enters; UI 150–250ms; hover gated by pointer; reduced motion gets static end states; every auto-moving element has a pause; nothing essential exists only in motion.
7. **Footer and hero are not dumping grounds.** Regards says decide the footer's job; Hallmark says the hero is the first screen and only the first screen, visible at 1280×800, with about 80 words. Current Conbray breaks both.
8. **Accessibility is part of the floor, not a later audit.** 4.5:1 body / 3:1 large and UI, visible focus, keyboard paths, labels, errors, 44px targets, reduced motion, no colour-only meaning, alt text, no layout shift.
9. **Self-review needs fresh eyes and a real render.** Hallmark's cold finish review, Taste's browser gate, Impeccable's screenshots, Taste's "look at the crop, not the page." Build the hero first, review it cold, then the page; fix in batches.

---

## 2. Critique of the live Conbray site

**Verdict:** the content house is solid; the wallpaper is a 2025 template. Refining the current skin will not make Conbray feel like the real deal, because the problem is the combination of visual signals and structure, not spacing. Redesign the world and keep the facts.

### 2.1 What is worth keeping

- **Real proof with rare specificity:** HyugaLife's program grew to **100+ creators over an ongoing six-month partnership**; Flipkart's live-commerce work is **ongoing and still hands-on**; MuscleBlaze involved **15+ micro-creators via a partner agency**; Mosaic Wellness ran a **multi-creator GLP-1 campaign** where careful messaging matters. Those facts are more persuasive than any slogan.
- **A distinct operating position:** "No layers, no telephone game." The brief goes to whoever runs the campaign. Most agencies cannot say this; the page should prove it structurally.
- **Real creator material already exists:** five Instagram reel stills and one HyugaLife video testimonial (Google Drive), plus four client marks. This is enough to look real without stock photography.
- **A plain-spoken voice:** "Vetted, not just listed." "Six verticals. Deep, not wide." Some lines are keepers even if the surrounding copy is repetitive.
- **Engineering basics that are not broken:** CSS custom properties, a reduced-motion media query, visible focus styles, no JS framework on the live page, and semantic sectioning. Keep these habits.

### 2.2 What reads dated or 2025-AI-template

| Area | Evidence from the live site | Why it reads template |
|---|---|---|
| **Palette** | `--cream #efebda`, `--orange #f14c2f`, `--charcoal #262422`, `--gold #e8a33d`; orange-highlighted word | Cream paper + a single warm accent is the default "bold editorial agency" palette of 2025 and is on Hallmark's spent list and Anthropic's first cluster. It is pleasant, but it no longer signals a point of view. |
| **Typography** | Anton 400, all-caps, line-height 0.98 for every heading; Work Sans for body | Poster-condensed + highlighter block is the "Canva-bold agency" formula: loud, flat, and interchangeable. All-caps removes nuance from long headlines. Anton is not the problem by itself; using it as the whole identity is. |
| **Hero** | Up to five stacked lines at 1440px and four on mobile; the orange `BUDGET` block collides visually with adjacent lines; headline takes almost the whole first screen; no creator or campaign image above the fold; tiny wordmark; nav "Start a campaign" and hero "Get a proposal" both compete for the same action | It *announces* boldness instead of showing proof. A brand marketer sees type on cream, not creators making content. The forced line breaks fight the responsive grid. On mobile the header is a tiny logo, a large CTA and a hamburger; the hero pushes all evidence below the fold. |
| **Structure** | Roughly **1,045 visible words** across 11+ content blocks: hero + stats, marquee, four full case blocks (one with testimonial), text logo wall, five Instagram embeds, four service cards, dark "Why" list, six vertical cards, four process steps, orange creators band, dark contact, footer | Six section headers use the same "kicker + Anton title + 40ch note" pattern. Four cases alternate left/right. Four grids use flat cards. The rhythm is one long list; nothing varies density or form. A cold visitor reaches "What we do" only after four long case studies. |
| **Case studies** | Large logo tile in a 600px column, giant initials behind, then `Multi`, `Live`, `Long-term` set like numbers; identical zigzag every time; "More case studies — coming soon" | The logo-in-a-box is a placeholder, not an artifact. Turning non-numeric words into big stat values is fake data-shaped design. "Coming soon" tells buyers the site is unfinished. Four different jobs look identical. |
| **Testimonial** | Giant "Don't take our word for it." beside a phone-bezel mockup wrapping a Google Drive iframe; in a live headless render the player can appear as a black rectangle; only a small fallback link sits below | A phone mockup around a third-party drive player is a 2021–24 agency cliché and a reliability risk. The strongest asset (a real client speaking) is trapped behind a fragile embed and a device frame. |
| **UGC / collabs** | Five Instagram iframes loaded on the page, presented as fixed 9:16 cards in a float-based zigzag with tilt; fallback markup exists but is not attached; labels say only "Creator collab" | It is the right raw material presented as a widget. Third-party embeds are heavy, may be blank or blocked, and the tilted-card treatment adds a decorative gesture that says nothing about the work. |
| **Social proof fallback** | "Brands we've talked shop with" as plain Anton text (HealthKart, Alpino, Pintola, Rareism, Bear House, Purple, Brillare, + more) | "Talked shop with" weakens the 50+ claim; setting names in Anton does not make them logos. It reads like name-dropping without context. |
| **Identity consistency** | Six verticals in the heading and grid, but Wellness is a named case category and the brief lists wellness as a seventh; the creator call omits Consumer Tech | The contradiction erodes trust. Pick one taxonomy and use it in every list, line and form option. |
| **Technical credibility** | `canonical` and `og:url` point to `https://conbray-net.com/` while the live site is served at `conbray.com`; email is `connect@conbray-net.com`; 7 images, 0 with `width`/`height`; no skip link; `lang="en"`; a 1600×1600 raster logo rendered at 34px height | These are invisible in a moodboard and very visible to search engines, assistive tech and anyone who inspects the site. They undercut "we run the campaign end to end." |

**Measured accessibility failures (sRGB WCAG 2.x):**

| Live pair | Ratio | Result |
|---|---|---|
| `#f7f4e9` cream-soft text on `#f14c2f` orange primary buttons (15.2px, 600) | **3.28:1** | Fails 4.5:1 for normal text |
| `#c93d22` orange-dark section kickers on `#efebda` cream (16px, 600) | **4.21:1** | Fails 4.5:1 for normal text |
| `#efebda` cream marquee text on `#262422` charcoal | 12.94:1 | Passes |
| `#e8a33d` gold on cream | 1.80:1 | Avoid for text |
| `#e8a33d` gold on charcoal | 7.17:1 | Passes |

The reduced-motion block globally forces animations to 0.01ms. That stops motion, but does not replace the marquee, ticker or scroll behaviour with deliberate static layouts; reduced motion should be designed, not merely switched off.

**One-line diagnosis:** Conbray currently looks like an agency that read one thread about bold editorial websites and implemented every surface cue but none of the editorial discipline: 1,045 words, identical sections, placeholder case visuals, and real proof buried inside embeds.

---

## 3. Creative direction: The Culture Desk

### 3.1 The idea

> **Conbray is a culture desk for brands.**
> **Our beat: the feed.** We read it for a living, separate signal from noise, and put the campaign on the record.

This is an **editorial campaign newsroom**, not a newspaper pastiche. It treats influencer marketing as a cultural beat: the agency knows who India is actually watching, which categories it trusts, and what happened when a brand entered the feed. Then it executes. That "know the culture, then run the work" duality is what separates Conbray from a creator marketplace or a media buyer.

The page is a **front page, wire, dossiers, desks, production ledger, classifieds, intake sheet and back page**. Each section sounds and looks like the part of a newsroom it represents. But the visual language is a contemporary, cobalt-flooded editorial system, not sepia newsprint.

### 3.2 Why this is ownable and credible

- **It is built from Conbray's actual strengths.** The agency's best material is named campaigns and real creator posts. The Culture Desk makes those the lead story, not logos in boxes.
- **"Beat" works double duty.** A reporter's beat is the subject they cover; a feed's beat is its rhythm. "Our beat: the feed." and "We read the feed for a living" are confident lines that only an influencer agency can use well.
- **It makes "no layers" structural.** The production ledger shows one straight line from Brief to Report; the front page goes straight to the operator; nothing is hidden behind an account-manager layer.
- **It is credible for India.** A culture desk is a familiar idea in Indian media; the page can be confident, locally fluent and contemporary without costume (no saffron/peacock clichés, no fake "chai" copy). The Indian specificity comes from rupee budget ranges, real brands, real creators and real categories.
- **It is not an art project.** Every flourish is bounded by a job: ticker = campaign headlines, cobalt fields = colour blocks with captions, giant type = one phrase, dialog = real reels. No 3D, no WebGL, no custom cursor, no scroll hijack.

### 3.3 The three pillars of the idea

| Pillar | What it says | Where it lives |
|---|---|---|
| **Read the feed** | We know the categories, creators and conversations that move India. | H1 "Our beat: the feed.", the Desks directory, creator still in the front page |
| **Signal over noise** | Vetting, not follower count. Credible voices for sensitive categories. | Dossiers, The Wire headlines, Mosaic and HyugaLife proof, "vetted, not listed" copy |
| **On the record** | Real scope, real facts, real posts, real process. No black box. | Dossier Stage, Clip Desk, production ledger, direct contact, Back Page |

### 3.4 What was considered and rejected

- **"The Receipts"** (proof-first ledger; every section is an invoice or evidence log): strong specificity, but one-note and a little adversarial. It makes the agency sound like an auditor, not a creative partner.
- **"Broadcast House"** (test cards, control-room graphics, channel-flip navigation): visually fun but risks becoming a gimmick; heavy motion and TV chrome would compete with UGC.
- **"The Shortlist"** (curation-first, white-cube gallery): clean, but generic; every creator platform claims curation. It lacks the cultural point of view that "we read the feed" gives Conbray.

### 3.5 What changes versus the live site

| Live site | The Culture Desk |
|---|---|
| Cream + orange + Anton | Warm oat paper + ink + electric cobalt; vermilion only on The Wire and the OPEN CALL stamp |
| 5-line all-caps hero, no imagery | 2-line sentence-case "Our beat: the feed." + real UGC still and a factual proof rail |
| 11+ blocks, ~1,045 words | 8 blocks including footer, target 550–700 visible words |
| Four zigzag case studies on logo tiles | One Dossier Stage with four file entries and alternated photo/typographic panels |
| Six card verticals | "The desks" directory with row-inversion link to the contact form |
| Four process cards | A production ledger on cobalt, one real sequence |
| 5 loaded Instagram iframes + Drive phone mockup | Click-to-load Clip Desk dialog with persistent fallbacks; no third-party embeds at page load |
| Orange creator band | Compact classified strip with OPEN CALL stamp and one real creator still |
| Dark form section + cream card | Paper intake sheet on the page ground, no card slab |
| Compact cream footer | Cobalt Back Page, colophon, "YOUR TURN." finale |

---

## 4. Implementation specification

### 4.1 Colour tokens (7)

All ratios are WCAG 2.x sRGB contrast. Body threshold 4.5:1; large text and meaningful UI boundaries 3:1.

| Token | Hex | Role | Verified pairings |
|---|---|---|---|
| `--paper` | `#F3EFE4` | Primary ground, text on dark fields | Ink 16.03:1; Ink-2 6.36:1; Cobalt 5.67:1; Cobalt-deep 7.83:1 |
| `--paper-2` | `#E7E0D1` | Quiet alternate surface: Creators classified band and dossier fact-rule dividers; never a gradient | Ink 14.02:1; Ink-2 5.56:1; Cobalt 4.96:1; Cobalt-deep 6.85:1 |
| `--ink` | `#141414` | Primary text; Ink ground for typographic dossier panels and Clip Desk dialog backdrop (The Wire ground is Flash). | on Paper 16.03:1; Paper on Ink 16.03:1; on Flash 5.06:1 |
| `--ink-2` | `#5A564D` | Secondary text, borders, captions on paper grounds | on Paper 6.36:1; on Paper-2 5.56:1 |
| `--cobalt` | `#2544F5` | Lead accent: links, primary buttons, hero proof panel, two photographic dossier panels, Process flood, footer ground, row inversion | on Paper 5.67:1; Cobalt bg + Paper text 5.67:1; on Paper-2 4.96:1 |
| `--cobalt-deep` | `#1A32C8` | Hover/pressed, focus ring on paper, darker cobalt where needed | on Paper 7.83:1; on Paper-2 6.85:1; Paper on it 7.83:1 |
| `--flash` | `#F24A1D` | **The hot wire.** Only The Wire ticker band + OPEN CALL stamp (Ink text on it); non-text error border | Ink on Flash 5.06:1; Flash on Paper 3.17:1 (non-text/large only); Paper on Flash 3.17:1 (large/non-text only) |

**Rules that prevent token misuse**

- **Ink on cobalt = 2.83:1. Never use ink text or thin icons on cobalt.** On cobalt grounds, all text is `--paper` at full opacity; use size/weight for hierarchy, not opacity.
- **Flash is not a text colour on paper.** Use Ink on a Flash fill, or Flash only as a border/shape.
- **Cobalt and Flash never touch.** Flash on cobalt is 1.79:1. Separate them with paper or ink (The Wire sits on its own band after the hero, not flush against the cobalt hero panel).
- **Body copy on Cobalt/Ink is full-opacity Paper.** No 70–80% opacity helpers; those fall below 4.5:1 at body sizes.
- **Contextual focus rings:** Paper surfaces → `3px solid var(--cobalt-deep)` at 3px offset (7.83:1); Cobalt/Ink surfaces → `3px solid var(--paper)` at 3px offset; Flash → `3px solid var(--ink)` at 3px offset. For Paper-filled buttons on Cobalt, use a 2px Cobalt gap plus a 3px Paper halo so the ring stays visible against the paper button.
- **Selection:** `::selection { background: var(--cobalt); color: var(--paper); }` (5.67:1). On Cobalt sections invert selection to Paper background with Cobalt-deep text.
- **Inputs:** 1.5–2px `--ink-2` border (6.36:1 on paper); focus 3px Cobalt-deep outline; error 3px Flash border **plus** Ink error text and icon (never colour alone).
- **Cobalt has four authored uses on the homepage:** the hero proof panel, the two photographic Dossier Stage panels, the Process ledger, and the Back Page footer. Outside those, cobalt appears only on links, buttons, focus/selection, and the Desks row inversion. The Wire is the only Flash flood. Everything else reads as paper and ink.
- **No other hues.** No gold, no green, no gradients. Real brand marks inside paper tiles keep their own official colours; do not recolour them.

### 4.2 Typography

#### Fonts (all SIL OFL 1.1, self-hostable)

| Recommendation | Use | Details |
|---|---|---|
| **Archivo Variable** (`@fontsource-variable/archivo`, 6.x) | **Primary family for everything** | Width axis 62–125%, weight 100–900. Display uses Expanded 108–112% / weight 800; body and UI use normal width / 400–600. One family, one variable file, zero pairing risk. This is the anti-template move: one grotesk worked hard across widths. |
| **Schibsted Grotesk Variable** (`@fontsource-variable/schibsted-grotesk`) | Optional alternate display only | If Archivo Expanded feels too wide or broadcast-like in mockups, use Schibsted Grotesk 800 for H1/H2 and keep Archivo for body. It has a Norwegian media-editorial pedigree and is less common than Space Grotesk or Bricolage. |
| **Instrument Sans Variable** (`@fontsource-variable/instrument-sans`) | Optional body companion | Only if body copy needs to be narrower than Archivo. Use 400/500/600. Caution: it is a common "designer" face now; let Archivo remain the identity. |

**Loading:** self-host WOFF2; `font-display: swap`; preload the one or two files used above the fold; subset to Latin + the rupee sign `U+20B9` (verify the budget options render `₹` in the chosen file); include a metric-matched fallback `@font-face` with `size-adjust` if available; `font-synthesis: none`. Keep the OFL license files in the repo. No Google Fonts stylesheet render-block.

#### Type rules

- **Sentence case for headlines.** Uppercase is reserved for the wordmark, The Wire ticker and the OPEN CALL stamp. This departs from the current all-caps Anton look and reads more like a modern publication than a poster.
- **No eyebrow labels, no tracked caps labels, no mono labels.** Section titles are just H2s; metadata is 13–15px Archivo 500/600 at normal tracking.
- **Display tracking floor:** never tighter than `-0.04em`; target `-0.03em` for H1, `-0.025em` for H2. No extra tracking on lowercase display.
- **Balance headings, pretty body:** `text-wrap: balance` on h1–h3, `text-wrap: pretty` on paragraphs. Check real copy at every breakpoint; do not rely on `<br>` except the single H1 line split.
- **Only real numbers become giant numbers.** `100+`, `6 mo`, `15+`, `50+`, `₹` ranges. Words like "Multi", "Live", "Long-term" or "Direct" are table values or prose, never stat displays.

#### Type scale

| Role | Family / width / weight | Size (clamp) | Line-height | Notes |
|---|---|---|---|---|
| **H1 / display** | Archivo, 112% desktop / 100% <640px, 800 | `clamp(3rem, 7.6vw, 7rem)` → 48–112px | 0.92 | Exactly 2 lines at 320–1440: `Our beat:` / `the feed.` (no colour highlight) |
| **H2** | Archivo, 108%, 800 | `clamp(2.125rem, 4.6vw, 4.25rem)` → 34–68px | 0.95 | ≤2 lines at 768–1440; ≤3 at 390; shorten copy or cap size if a title breaks 3 |
| **H3 / client names** | Archivo, 104%, 800 | `clamp(1.75rem, 3.2vw, 2.75rem)` → 28–44px | 1.0 | Dossier names; no uppercase |
| **Deck / lead** | Archivo, 100%, 500 | `clamp(1.125rem, 1.5vw, 1.3125rem)` → 18–21px | 1.38 | Max 42ch; one short paragraph |
| **Body** | Archivo, 100%, 400/450 | 1.0625rem = 17px | 1.55 | 60–70ch measure; minimum 17px |
| **Small body** | Archivo, 100%, 400/500 | 0.9375rem = 15px | 1.5 | Captions, facts, helper copy; not for long paragraphs |
| **Meta / label** | Archivo, 100%, 600 | 0.8125rem = 13px | 1.3 | Sentence case, zero letter-spacing; table headers, field labels, legal |
| **Metric** | Archivo, 110%, 800, `tabular-nums` | `clamp(2.75rem, 5vw, 4.5rem)` → 44–72px | 0.9 | Only verified numeric facts |
| **Pull quote / stage type** | Archivo, 104%, 600 | `clamp(1.625rem, 2.6vw, 2.5rem)` → 26–40px | 1.15 | Short phrases in dossier panels, never over a photo |
| **Ticker / stamp** | Archivo, 100%, 700, uppercase | 16px mobile / 18px desktop; stamp 13px | 1.0 / 1.2 | Tracking +0.01em; Ink on Flash only |
| **Footer finale** | Archivo, 112%, 800 | `clamp(4rem, 15.5vw, 15rem)` → 64–240px | 0.8 | Tracking -0.035em; "YOUR TURN." |

**Wordmark:** redraw the existing 1600×1600 raster logo as an inline SVG or live type lockup: "CONBRAY" in Archivo Expanded 800, with an optional small cobalt square marker, and "Creators × Brands" as a 13px descriptor in the header/footer where useful. Do not render the 1600px square PNG at 34px. The wordmark should be legible at 110–140px wide on mobile.

### 4.3 Grid, spacing, shape

- **Container:** `width: min(100% - 2 * var(--gutter), 1360px); margin-inline: auto;` with `--gutter: clamp(20px, 4vw, 64px)`. At 1920px gutters grow; content stays capped.
- **Grid:** 12 columns `minmax(0,1fr)` with 24px column-gap at ≥1024px; 8 columns/20px at 640–1023px; 4 columns/16px below 640px. All image-bearing tracks use `minmax(0, 1fr)`.
- **Spacing:** 4px base; steps 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Major section padding `clamp(72px, 9vw, 136px)` top and bottom; compact bands (Creators strip, The Wire) 32–48px; use space, not boxes, to group.
- **Shape:** **0px radius** for photographs, panels, inputs and buttons. Square corners read as print/editorial and deliberately break from the pill-and-24px-card look of current AI templates. Optional 2px radius on small tags if needed; no pills except a genuine status chip (there are none on this page).
- **Depth:** no drop shadows on cards or photos. Only the native dialog and mobile menu use elevation, and then it is a solid backdrop, not a glow. No glass, blur, grain, noise, background grids or gradient washes.
- **Content width by role:** body/deck 60–70ch / 42ch; dossier summaries 48–56ch; form fields ≤ 620px.
- **Sticky elements:** header 72px desktop / 64px mobile; Dossier Stage `top: 96px`, `height: min(calc(100svh - 128px), 720px)`; optional desktop Desks heading. Nothing else is sticky.
- **Anchors:** `scroll-margin-top: 96px` on all sections; `overflow-x: clip` on html/body; no `100vw` widths.

### 4.4 Section-by-section layout families

Homepage structure: **Header → Hero (Front Page) → The Wire → Dossiers → Desks → Process → Creators classified → Contact → Back Page footer**. The Wire and footer are part of 8 total blocks.

#### 0. Header (masthead, not a section)

- **Desktop:** solid Paper bar, 72px tall, 2px Ink bottom rule; wordmark left (≈28px tall); 4 nav links right of centre in Archivo 15px/500: **Work, What we do, Verticals, Creators** (anchors `#work`, `#process`, `#verticals`, `#creators`); primary button **Send a brief** at far right (Cobalt bg, Paper text, 0px radius, 44px min height, 16px horizontal padding).
- **Smart CTA reveal:** while the hero's primary CTA is on screen, hide the header button visually and from the tab order (IntersectionObserver on the hero CTA; `visibility` + `opacity`, no layout jump); reveal the header button once the hero CTA leaves. This removes the duplicate-CTA (twin-action) look on first load. With JS off, show the header button by default.
- **No glass.** No transparent-over-hero. Solid paper with a strong 2px rule; this is a masthead.
- **Mobile (<1024px):** wordmark left, 44×44 menu button right. CTA appears in the header only after the hero CTA leaves; before that, the header is just wordmark + menu. Full-screen Paper menu: Archivo 40px links (Work, What we do, Verticals, Creators, Send a brief), email and phone at 18px, reply promise 15px. Scroll lock, focus trap, Escape closes, focus returns to toggle, first link focused on open, last link wraps to close. No blur.
- **Skip link:** first focusable element, visually appearing on focus, goes to `#main`.

#### 1. Hero — "Front Page" (Paper ground with a Cobalt proof panel)

- **Layout (≥1024px):** 12-col. Text block cols 1–7: H1 two lines, deck, one primary button + one text link. Proof panel cols 8–12: full-height Cobalt block with 24px inner padding, square corners, ending at the frame's right edge. It contains **one real creator still** (Rachana Bijlani × MuscleBlaze; 508×843 source, original ratio) on the left, and a **fact rail** on the right: three real proof lines separated by 2px Paper rules. At ≥1200px the still is fixed at ≈220px wide; at 1024–1199px it becomes 44% of the panel so the rail never collapses (same 44% rule on mobile). Under the still: `@rachna.bijlani × MuscleBlaze` in 13px Paper/600. No text on the image.
- **Proof rail copy:**
  - `100+` / `creators managed for HyugaLife`
  - `15+` / `micro-creators on MuscleBlaze`
  - `Still hands-on.` / `Flipkart live commerce, ongoing`
  Numbers (`100+`, `15+`) in Archivo 800 26–30px; the status line in Archivo 600 18px; labels 13–14px Paper. All on Cobalt (Paper 5.67:1). A status stays a sentence, not a fake number.
- **H1:** `Our beat:` / `the feed.` (two block spans; no highlight, no colour word).
- **Deck:** "Conbray is an India-based influencer marketing agency. We pair brands with vetted creators, then run the campaign end to end." (20 words)
- **Actions:** primary `Send a brief` (Cobalt bg, Paper text; hover Cobalt-deep); secondary text link `See the dossiers` (Cobalt text with underline offset, 5.67:1). No arrow glued to the text.
- **Height:** at 1280×800, header + H1 + deck + CTA + at least 60% of the cobalt panel visible without scrolling. On mobile (390×844): header 64px, padding 28px top, H1 48px ×2 lines, deck, CTA, then the cobalt panel roughly 280px tall with the still and all three proof lines stacked in the rail; at 320px the third line may move below the first two.
- **Mobile layout:** single column, 4-col; text block first, cobalt panel directly below CTA. Panel uses still ≈ 44% width and fact rail the rest; caption 13px. No horizontal overflow at 320.
- **Supporting arrival (optional, subtle):** H1 lines rise 18px behind a clip mask over 600ms `--ease-out`, staggered 70ms; panel still fades in with a 300ms opacity fade, no zoom. Only under `prefers-reduced-motion: no-preference`; base CSS leaves everything visible. No other entrance animations on the page.

#### 2. The Wire (Flash ticker band; the signature stripe)

- **Layout:** full-bleed `background: var(--flash)`, min-height 60px desktop / 56px mobile, 0px radius, no border. Inner track starts and ends off-canvas. All ticker type, separators and icons are Ink; the only Paper element is the pause button.
- **Content (every item is sourced; do not add "LIVE" or a pulsing dot):**
  1. `HyugaLife: 100+ creators, six months and counting`
  2. `Flipkart: live commerce, still hands-on`
  3. `Mosaic Wellness: GLP-1, handled with care`
  4. `MuscleBlaze: 15+ micro-creators, outreach and execution`
  5. `50+ brands. One desk.`
  6. `Open call for creators: fitness, wellness, beauty, lifestyle, D2C, finance, tech`
- **Typography:** Archivo 700, uppercase, 18px desktop / 16px mobile, Ink #141414, tracking 0.01em, line-height 1; separator is a 7×7px Ink square with 24px margins (drawn with CSS, not an emoji).
- **Pause control:** 44×44px Paper button anchored inside the right edge of the band, 6px from edge, with an Ink pause/play SVG (drawn in one stroke style) and visible accessible label ("Pause campaign ticker" / "Play campaign ticker"), `aria-pressed`. On mobile, the button is 44px and sits in a fixed-width slot so text does not run under it. It is keyboard-focusable; focus ring Ink on Paper.
- **Behavior:** CSS translate3d loop from 0 to -50% over 48s linear, duplicate list `aria-hidden="true"`. Pauses on hover and focus-within (pointer fine + keyboard); pause button toggles; offscreen pause via IntersectionObserver; optional scroll-velocity playbackRate boost (1–2.6×) implemented in a tiny RAF loop, not required. A screen-reader-only static `<ul>` carries the six headlines; the visual duplicate is hidden from AT.
- **Reduced motion:** no animation; duplicated group removed; items wrap into a normal 2–3 line list within the frame; pause button hidden; all six headlines remain readable. With JS off, the CSS loop still runs and the reduced-motion query still gives the static wrapped list; only the pause button and offscreen pause are unavailable.
- **Motion spec:** `linear`, transform only, pause button state 120ms; no width/left animation. This is the only Flash flood on the page.

#### 3. Dossiers — "The work, on the record." (Paper ground)

- **Header row:** cols 1–6: H2 "The work, on the record."; cols 8–12: one-sentence deck, 17–18px: "Four partnerships, four different jobs. Here is what we scoped, what changed and what is still running." (no kicker, no number).
- **Desktop layout (≥1024px):** 12-col. **Entries cols 1–6**, normal document flow, each an `<article>` with `min-height: 72vh` and top padding; **Sticky stage cols 7–12**, `position: sticky; top: 96px; height: min(calc(100svh - 128px), 720px)`. List has ~20vh bottom padding so the stage never hangs on empty ground.
- **Entry content (no cards, no borders; separated by space):**
  - `<h3>` client name, 44px Archivo Expanded.
  - Meta line: "Creator program / Wellness" 15px Ink-2 (no middle dots).
  - Summary 17px, 48–56ch.
  - Facts `<dl>`: 2–3 rows, labels 13px Ink-2, values 15–17px Ink 500, separated by 2px Paper-2 rules (not 1px hairlines). No fake numbers.
  - One text link if a real destination exists: `Read the full dossier` (only if `/work/[slug]` ships). For HyugaLife, also a secondary button `Hear it from HyugaLife` opening the Clip Desk video dialog.
  - Reel triggers: explicit text buttons under facts where real reels exist (`Watch the Vashu Jain reel`, etc.), 44px tall, Cobalt-deep text, underline on hover. See Clip Desk.
- **Dossier copy (source-faithful; all facts from live site):**

| Client | Meta | Summary | Facts | Extra |
|---|---|---|---|---|
| **HyugaLife** | Creator program / Wellness | Built a creator program from scratch: sourcing, vetting and managing the roster. Six months in, it had passed 100 creators and is still running. | Scope: Sourcing, vetting, management / Outcome: 100+ creators / Status: Ongoing, six-month partnership | Real stills (Vashu Jain, Hardik Arora); testimonial dialog |
| **Flipkart** | Live commerce / Long-term partnership | Helped build out Flipkart's live-commerce program and stayed hands-on as it grew. The partnership is still active today. | Scope: Live-commerce build-out / Status: Ongoing, hands-on / Format: Long-term partnership | Typographic dossier panel; no photo exists, so none is faked |
| **Mosaic Wellness** | GLP-1 campaign / Health & wellness | A multi-creator campaign for a GLP-1 weight-loss line, where credibility and careful messaging matter more than reach alone. | Format: Multi-creator campaign / Category: GLP-1 weight loss / Focus: Credible voices, careful messaging | Real still (Dr. Abhinav Garg); no medical claims; no invented reach |
| **MuscleBlaze** | Micro-creator campaign / Fitness | Outreach and execution across 15+ fitness micro-creators, delivered as part of a MuscleBlaze campaign through a partner agency. | Scope: Outreach and execution / Roster: 15+ micro-creators / Note: Via a partner agency | Typographic panel with official mark; partner-agency disclosure stays visible |

- **Stage panels (presentational, `aria-hidden="true"`, 0px corners, no shadows, no device frames):**
  1. **HyugaLife → Cobalt field:** two stills (Vashu Jain and Hardik Arora, each `min(240px, 100%)` in a 2-up grid with a 16px gap, original 508:843 ratio, 24px panel padding) with Paper captions beneath each ("Vashu Jain × HyugaLife", "Hardik Arora × HyugaLife", 13px). No text over images.
  2. **Flipkart → Ink field:** official Flipkart mark contained in a Paper square tile (max 160px, padding 20px); Paper Archivo Expanded 44–52px copy "Still hands-on." plus a 13px caption "Live commerce / ongoing". No invented photo.
  3. **Mosaic Wellness → Cobalt field:** single still of Dr. Abhinav Garg (`min(240px, 56%)`, original ratio) left; Paper stage type "GLP-1, handled with care." 26–38px fluid right; caption 13px. No medical claim beyond "GLP-1 campaign".
  4. **MuscleBlaze → Ink field:** official mark in a Paper square tile; Paper stage type "15+" 72–96px with "micro-creators in fitness." 26–30px; caption "Delivered via a partner agency." 13px.
- **Stage behavior (M2):** JS adds `data-enhanced="true"` only at ≥1024px and without reduced-motion. All four panels exist stacked absolutely; the active one is visible, others `opacity: 0; visibility: hidden` (after fade). IntersectionObserver on entries with `rootMargin: "-42% 0px -48% 0px"` sets active. Swap: incoming `opacity 0→1` + `translateY(10px→0)`, 280ms `--ease-out`; outgoing opacity to 0 over 160ms. One small indicator rail at the stage bottom (four 24×4px ticks, Paper 30% opacity inactive / Paper active; `aria-hidden`) gives position without numbers. No scale, no parallax.
- **Without JS / reduced motion / <1024px:** the stage is hidden and each entry carries its own inline figure (same image/caption) in normal flow. This must be the default CSS; enhancement adds the stage. No sticky on mobile. Source stills are 508px wide, so 254px CSS width is the 2× crisp limit; inline figures on mobile should be capped at 254–280px. Request higher-res originals if available.
- **No repeated photos:** each of the five stills appears only once on the page (see asset table).

#### 4. Desks — "The desks." (Paper ground, directory ledger)

- **Layout (≥1024px):** 12-col. Left cols 1–4 sticky under header: H2 "The desks." + one 17px deck ("Deep in the categories that matter, not wide across all of them."); optional short sentence "Seven desks. One standard: audiences that act on a recommendation." only if the seven-desk taxonomy is confirmed. Right cols 5–12: a directory list of 7 rows (or 6; see taxonomy note), each a full-row `<a href="#contact" data-desk="...">`.
- **Row structure:** `grid-template-columns: minmax(0, 1.15fr) minmax(0, 1.9fr) auto; gap: 24px; align-items: baseline; padding: 22px 20px; margin-inline: -20px; border-top: 2px solid var(--ink);` last row also has border-bottom. Left: desk name in Archivo 800 28–34px, sentence case, max 2 lines. Middle: 17px description. Right: "Brief this desk" 15px 600 Cobalt. On hover (fine pointer only) and `:active` (touch), the whole row flips to Cobalt background with Paper text and a Paper underline on the CTA; 150ms ease on background-color and color only, no transforms. On `:focus-visible`, keep the Paper/Ink state and add a 3px Cobalt-deep outline at 2px offset (7.83:1 on Paper); do not rely on the cobalt inversion for focus.
- **Taxonomy note:** the live site says "six verticals" but lists Fitness & Nutrition, Lifestyle, Beauty, D2C, Finance, Consumer Tech, while its case work uses "Wellness" and the brief lists wellness separately. **Recommendation: launch seven desks** — Fitness & Nutrition, Wellness, Beauty, Lifestyle, D2C, Finance, Consumer Tech — and remove every "six verticals" claim. If the client insists on six, fold Wellness into Fitness & Nutrition and drop that row; never mix six and seven in copy.
- **Row copy:**
  - **Fitness & Nutrition:** "Trainers, athletes and nutrition creators whose audiences act on a recommendation."
  - **Wellness** *(confirm as seventh desk)*: "Credible voices for supplements, GLP-1 and everyday health, where careful messaging matters."
  - **Beauty:** "Skincare, makeup and grooming creators with real category credibility."
  - **Lifestyle:** "Everyday creators whose feed doubles as a product discovery channel."
  - **D2C:** "Creators who turn a single product drop into a launch moment."
  - **Finance:** "Finance and fintech explainers who make a product feature sound like useful advice."
  - **Consumer Tech:** "Reviewers and unboxers audiences wait for before they buy."
- **Mobile:** header stacks above rows; each row is a single block link, `min-height: 88px`, padding 18px 0, 2px Ink top rule; name 26–28px, description 16–17px, CTA 15px Cobalt on its own line; hover becomes `:active`/`:focus-visible` Cobalt fill. 44px+ targets.
- **No images for desks.** There are no real stills for Beauty, Lifestyle, D2C, Finance, Consumer Tech; stock or reused stills would lie. Type and the row inversion carry the section.

#### 5. Process — "Brief to report. One desk." (Cobalt ground; production ledger)

- **Layout:** full-bleed Cobalt (#2544F5), Paper text only. Frame with 12-col. Top row: cols 1–7 H2 "Brief to report." / "One desk." (two lines; 2-word second line can sit on a new line via spans); cols 8–12 deck: "Creator sourcing, campaign management, reporting and ambassador programs, run end to end by the person who took your brief." (20 words). All text Paper full opacity.
- **Ledger rows:** four rows below, each a 12-col grid: `64px` step marker | `1.05fr` title | `1.8fr` description | `1.2fr` "What you get" (plus an optional link column where a real destination exists). Rows separated by 2px `color-mix(in srgb, var(--paper) 45%, transparent)` rules. No cards. Step markers `01–04` are justified: this is a real sequence. Markers use Archivo Expanded 800 at 24–28px, Paper 100%; no opacity anywhere.
  - **01 Brief** — "We get clear on goals, budget and category before a single creator name comes up." / What you get: "Shared goals, budget and category."
  - **02 Shortlist** — "You get a curated set of creators matched to the brief, with a rationale for each pick." / What you get: "Curated creators, with reasons."
  - **03 Execute** — "We manage negotiation, briefing, content approvals and posting from our side." / What you get: "One thread for approvals and posting."
  - **04 Report** — "A clear performance report lands after go-live: reach, engagement and what to do next." / What you get: "Reach, engagement and next steps."
  The "What you get" column is a faithful restatement of the source copy, not new claims.
- **Closing line inside section:** "Long-term ambassador programs run on the same desk." + text link "See the HyugaLife program" (anchor to #work), Paper, underlined, 44px target; optional primary outline button "Send a brief" (Paper border, Paper text; hover Paper bg + Ink text). Keep one CTA at the bottom, not both.
- **Mobile (<1024px):** H2, deck, then vertical timeline: each row becomes a block with a 2px Paper left rail, 01–04 in Archivo 700 15px, title 26px, body 17px, "What you get" 15px; 24px gap; no sticky. All on Cobalt. No heavy reveal animation.
- **Why this section is cobalt:** it is the one place where the agency's operating model is stated directly. A cobalt flood makes "one desk" feel like a physical place. No form or inputs are placed on this ground (Taste's form-slab rule and accessibility).

#### 6. Creators classified — "OPEN CALL" (Paper-2 ground, compact band)

- **Layout:** `background: var(--paper-2)`, 12-col, top and bottom 2px Ink rules, 32–48px vertical padding. Left cols 1–5: a Flash stamp "OPEN CALL" (Archivo 700 13px uppercase Ink on Flash, padding 6px 10px, 0px radius) above H2 "Creator? We should talk." (34–40px, 2 lines). Middle/right cols 6–12: body paragraph (17px, 50ch max) and a two-line facts list, then `Apply as a creator` link (Cobalt-deep, 18px 600, 44px target, existing Google Form URL in a new tab with `rel="noopener"`), plus tiny 13px note "Paid campaigns. Long-term partnerships. No spam."
- **One real still:** Lucky Flexx × Hkvitals (Hkvitals/Recovery, per workspace attribution) at 140–170px wide, original ratio, square, placed to the right of the copy on desktop (cols 11–12) and beside the stamp on mobile if space allows; caption 13px Ink-2. Verify brand/handle/caption before publishing. This is the only appearance of that still.
- **Copy:** "We're always looking for creators across fitness, wellness, beauty, lifestyle, D2C, finance and consumer tech. No follower minimum obsession. We care about who's actually watching." (confirm Consumer Tech + Wellness inclusion in creator call). No giant orange slab; the Flash stamp gives the call urgency.
- **Mobile:** stamp + H2 + short paragraph + still (140px) + link; padding 40px 0; links 44px.

#### 7. Contact — "Put your brief on our desk." (Paper ground, intake sheet)

- **Layout (≥1024px):** 12-col. Left cols 1–6: H2 (up to 56–64px, two lines), deck (18px), direct contact block, privacy microline. Right cols 7–12: the form, **no card, no fill, no shadow, no radius**; it sits on the Paper ground.
- **Left copy:** H2 "Put your brief on our desk." Deck: "Tell us what you're launching. We'll come back with a creator shortlist and a plan. Or skip the form and reach us directly." Direct rows at 17–18px with 44px height, underlined on hover: `connect@conbray-net.com` (mailto; confirm domain) and `+91 74280 64683` (tel). Note: "We reply within one business day." (source). Microcopy above form or under button: "We only use these details to reply. Privacy policy." (link).
- **Form layout:** 12-col within the right six columns (or single column <768px).
  - Row 1: Full name | Brand or company (2 cols each)
  - Row 2: Work email | Phone (optional)
  - Row 3: Category select | Budget select
  - Row 4: Textarea "What are you launching?" (full width, 4 rows, 48px+ height)
  - Submit full-width or left-aligned button `Send the brief` (Cobalt bg, Paper text, 52px, 0px radius; hover Cobalt-deep; active `translateY(1px)` 100ms); no arrow icon.
- **Fields:** visible labels above (15px 600 Ink); inputs 48–52px high, Paper background, 1.5–2px `--ink-2` border, 0px radius, 17px text; focus Cobalt-deep 3px outline with 2px offset; placeholder examples only if they add clarity (never the label). Category options = final desks + "Something else" + "Not sure yet"; Budget options = "Under ₹1 Lakh", "₹1L – ₹5L", "₹5L – ₹20L", "₹20L+", "Not sure yet" (add the last so a visitor without a fixed budget is not forced to guess). Phone optional. Use `autocomplete` tokens; `aria-describedby` for hint/error; inline error in Ink text with Flash 3px border on the field, plus a focused error summary on submit.
- **Submission truth:** if there is no backend endpoint, do not fake a thank-you. Validate, show a success panel with a prefilled `mailto:` / copyable brief and a direct email/phone fallback. If an endpoint exists, use real pending/success/error states and keep `aria-live="polite"`. No `contact.php`.
- **Mobile:** H2 → deck → compact direct contact rows (email/phone) → form → button full width. Every tap target ≥44px. No field over 620px.
- **What not to do:** do not style the form as a floating cream card on a dark ground; do not use placeholder-only labels; do not use floating labels; do not create a two-step flow for seven fields.

### 4.5 Motion and interaction

#### Motion tokens

- `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`; `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`; linear for The Wire.
- `--dur-press: 100ms`; `--dur-ui: 150ms`; `--dur-swap: 280ms`; `--dur-hero: 600ms`.
- Animate named properties only (`transform`, `opacity`, `clip-path`, `background-color`, `color`). Never `transition: all`, and never animate width, height, top or left. The Desks row inversion uses static negative margins/padding and transitions only background-color and color.
- Hover effects live inside `@media (hover: hover) and (pointer: fine)`. Focus states are instant. Press feedback `translateY(1px)` on buttons, 100–120ms.
- No scroll-triggered section reveals. No parallax. No animated counters. No magnetic cursor. No smooth-scroll library; native scroll only.

#### Signature moment 1: The Wire (ticker + pause)

- **Purpose:** show the breadth of real campaign work in one glance; the page's one kinetic moment above the fold. **Tool:** CSS animation on `transform`; tiny JS only for pause state and optional offscreen pause/velocity.
- **Spec:** duplicated track, 48s linear infinite, seamless loop at -50%; 60px band; pause on hover/focus-within; 44×44 pause button toggles play state (`aria-pressed`); static wrapped list under `prefers-reduced-motion`. No JS required for the base loop; no third-party library.
- **Color:** Flash ground + Ink type + Paper pause button (Ink icon). This is the only motion on the page that runs continuously; it is the brand's heartbeat.

#### Signature moment 2: The Dossier Stage (sticky media swap)

- **Purpose:** make four case dossiers feel like one continuous front-page story while keeping each entry readable in normal order. **Tool:** CSS sticky + IntersectionObserver + opacity/transform; CSS-only fallback.
- **Spec:** as in §4.4. At ≥1024px and no reduced motion, JS sets `data-enhanced="true"` only after observers are ready. Entries stay in DOM order; stage is presentational. Swap incoming 280ms `--ease-out` (`opacity 0→1`, `translateY(10px→0)`), outgoing 160ms opacity. One active panel at a time; the stage never captures pointer or keyboard focus. `aria-hidden="true"` on the stage.
- **Reduced motion / no JS / mobile:** no sticky, no observer, no opacity animation; every entry shows its own media inline. Nothing is hidden.
- **Perf:** observers only toggle class/index; no layout reads in scroll handlers; stage uses `contain: layout paint`; images sized in advance.

#### Signature moment 3: The Clip Desk (click-to-load reel dialog)

- **Purpose:** prove the creativity with real creator posts without loading five Instagram iframes and one Drive iframe up front. **Tool:** native `<dialog>` + small JS; no animation library required.
- **Triggers:** explicit text buttons in dossier entries ("Watch the Vashu Jain reel", "Watch the Hardik Arora reel", "Watch the Dr. Abhinav Garg reel") and a play button on the hero still and the creator-call still. Each trigger has an accessible name including creator and brand, not just an icon. For standalone stills, the image + play badge can be wrapped in one button with a 44px+ hit area; on the Dossier Stage the still is not interactive, the text button is.
- **Dialog layout:** Paper panel on an Ink/60% backdrop (backdrop click closes). Max-width 920px; 12-col: left 5 cols a raw 9:16 video slot on Ink (no phone bezel, no browser frame), right 7 cols details: 13px brand/category, H3 creator × brand, real caption (from the source post, quoted), "Open the original post" external link (Instagram or Google Drive, 44px target), and a 44px close button top-right. On mobile, the dialog scrolls: video at top, details below, close stays sticky/visible.
- **Loading:** only on open, inject either self-hosted `<video controls playsinline preload="metadata" poster="...">` (if a rights-cleared MP4 exists) or the source embed (Instagram reel or Google Drive preview); the chosen media is destroyed on close so audio/playback stops. Always show the fallback link and caption, so a blocked embed never leaves a blank black box. If using an iframe, set `allowfullscreen`, `loading="lazy"`, descriptive `title`.
- **Focus/a11y:** showModal() makes the rest inert; focus lands on the close button (or heading with `tabindex="-1"`); Escape closes; closing restores focus to the trigger; backdrop click closes; no autoplay sound; native `<dialog>` handles focus trapping in modern browsers, test in Safari/Firefox. Fade 180ms opacity only; instant under reduced motion. Use no scale animation.
- **Data:** maintain one small `CLIPS` array mapping handle, brand, caption, source URL (Instagram or Drive), still path and optional MP4. The five reels plus the HyugaLife testimonial are the real entries; do not invent captions. If an official quote is available later, add it beside the video, never generate one.

#### Micro-interactions (supporting only)

- Buttons: background/colour 150ms ease; active translateY(1px) 100ms; focus ring instant.
- Nav links: underline scaleX from left 180ms `--ease-out`; no translate.
- Desks rows: background/colour inversion 150ms ease; no lift, no shadow.
- External links: a 1px underline at rest for inline body links, thicker on hover/focus; no animated arrows.

#### Motion self-checks

- [ ] Only the three signature moments + optional hero line arrival; no section fade-up.
- [ ] Every animation has a named purpose and static end state under `prefers-reduced-motion: reduce`; base CSS shows content.
- [ ] No `transition: all`; no animated width/height/top/left; no `scale(0)`.
- [ ] Auto-moving ticker has a visible pause control, pauses on hover/focus, and exposes a static list to AT; content exists without JS.
- [ ] Hover-dependent play/underline only under `(hover: hover) and (pointer: fine)`; touch users have explicit visible controls.
- [ ] Sticky stage does not cover focused entries or the header; `scroll-margin-top` set.
- [ ] Iframe/Drive embeds load only after explicit click; fallback links remain.
- [ ] Test with 2× CPU throttling and at 60Hz; no dropped frames on The Wire or stage swap.

### 4.6 Footer concept: "The Back Page"

A footer has a job. Here it is the last pitch plus the colophon, ending with an invitation rather than a giant logo.

- **Ground:** full-bleed `--cobalt #2544F5`; all text `--paper #F3EFE4` at full opacity (5.67:1). No Flash on cobalt. 0px corners. Generous 96–128px top padding, using the same 64px page gutter at 1440.
- **Row 1, the last pitch (12-col):** left cols 1–7: H2 "Now put us to work." (2 lines, 48–64px, sentence case); a 17–20px line: "Send the brief. We'll come back with a creator shortlist and a plan." Right cols 9–12: primary CTA **Send a brief** as Paper-filled button with Ink text (16.03:1; hover shifts to Ink fill + Paper text with 2px Paper outline; 0px radius, 52px high); below it direct email and phone as Paper underlined links at 17–18px; 13px line "We reply within one business day." (source). 44px targets, 8px vertical gap.
- **Row 2, colophon (12-col, 2px Paper rule above at 40% alpha; 32px top/bottom padding):** four columns, 15px body, 13px column headings (no tracked caps):
  - **The desk:** Work, What we do, Verticals, Creators, Contact (anchor links to #work, #process, #verticals, #creators, #contact).
  - **What we run:** Creator sourcing & matching, Campaign management, Performance tracking, Ambassador programs (link to #process, or to #contact with the service preselected if built).
  - **Contact:** email, phone, "Replies within one business day." (No social links unless the client confirms real profiles; there are none in the source.)
  - **Legal:** Privacy Policy, Terms of Use. No fake address or company number.
- **Row 3, legal line:** 13px Paper; `© 2026 Conbray. All rights reserved.` plus `conbray.com`; on desktop spread left/right, on mobile stacked. A text "Reduce motion" toggle is optional here only if it persists and actually disables the three signature motions (do not add a fake switch).
- **Row 4, finale:** huge "YOUR TURN." (including the period) in Archivo Expanded 800, Paper, `clamp(4rem, 15.5vw, 15rem)`, line-height 0.8, tracking -0.035em, `aria-hidden="true"`, white-space nowrap on desktop, wrapped to two lines on mobile if needed, cropped 10–14% by the footer's bottom edge. It is a typographic handoff, not a link; the real CTA is directly above. On cobalt, a solid Paper word at 5.67:1 is both readable and monumental without being the brand logo.
- **Mobile:** single column; H2, CTA full-width, contact rows, colophon becomes a 2×2 grid with 24px gaps (not accordions; no hidden legal links), legal line stacked, finale wraps to "YOUR" / "TURN." at ≈24vw. Safe-area bottom padding. No horizontal scrollbar; clip inside footer `overflow: clip` rather than `hidden` on body.
- **Why not giant "CONBRAY":** regards.design calls the giant wordmark the most copied footer move, and it adds no new information. "YOUR TURN." turns the last pixel into the reader's next action.

### 4.7 Asset plan, truth constraints and copy bank

#### Real assets available (use exactly once each on the homepage)

| Asset | Source / dimensions | Where it goes | Constraint |
|---|---|---|---|
| **Rachana Bijlani × MuscleBlaze** still | 508×843; caption "My schedule is unpredictable, but my meals don't have to be."; reel Daw4UEapNFK | Hero proof panel (≈220px wide) | 508px source = crisp at ≤254 CSS px for 2×; don't blow up full-bleed. Verify handle/brand/caption with client. |
| **Vashu Jain × HyugaLife** still | 508×843; reel Dbvvk-XCyKx | Dossier stage, HyugaLife panel + inline mobile figure (≤240px wide) | Same resolution limit. |
| **Hardik Arora × HyugaLife** still | 508×843; reel Dd32RKdyREJ | Dossier stage, HyugaLife panel + inline mobile figure (≤240px wide) | Same. |
| **Dr. Abhinav Garg × Mosaic Wellness (GLP-1)** still | 508×843; reel DZKCQaqJqJb | Dossier stage, Mosaic panel + inline mobile figure (≤240px wide) | Do not turn his caption into a medical claim; keep "GLP-1 questions answered" framing. |
| **Lucky Flexx × Hkvitals** still | 508×843; reel DUVphIrDFtP | Creators classified strip (≈140–170px wide) | Confirm brand name "Hkvitals" and handle before publishing. |
| **HyugaLife client testimonial video** | Google Drive ID `1PHeZCULVDzrQVajLHFxU_BvNYBbBj3LX` | Clip Desk dialog from the HyugaLife entry | Click-to-load iframe; persistent "Open on Google Drive" link; request a transcript/approved quote and ideally a downloadable file. No phone mockup. |
| **Client marks** | HyugaLife 512×513 PNG, Mosaic Wellness 200×200 JPG, Flipkart 900×900 JPG, MuscleBlaze 512×512 PNG | Dossier typographic panels on Paper tiles | Keep original colours/proportions, `object-fit: contain`, max 160px tile, no gradients over logos. Mosaic is small; never exceed ~96px display width. |
| **Wordmark** | Existing 1600×1600 PNG | Rebuild as SVG/type lockup | Do not use the square PNG in the header. |

**Do not fake:**
- No Flipkart creator photo exists in the source; use a typographic panel.
- No higher-resolution UGC exists in the source: keep stills small and crisp; if the client supplies MP4s or larger stills, upgrade the Clip Desk to self-hosted video and consider a dedicated Feed gallery later.
- No "brands we've talked shop with" wall on the homepage. HealthKart, Alpino, Pintola, Rareism, Bear House, Purple, Brillare may be listed only with confirmed relationship wording (e.g., "selected brands we've worked with or alongside"), after client approval. Until then, omit.
- No invented reach, engagement, ROAS, sales, turnaround times, team size, founding year, addresses or social profiles. Only source facts: 50+ brands, six or seven categories, 100+ creators for HyugaLife, six-month ongoing partnership, 15+ micro-creators, reply within one business day.
- No "live" labels, no "as seen on", no "coming soon".

#### Copy rules

- Plain, active, concrete. If a line could belong to any agency, cut it.
- Headline with a fact or a clear idea. Deck with the offer. CTA with the action.
- No em-dash chains, no "elevate/unlock/seamless/the future of", no "we're not like other agencies" without proof.
- Do not say "six verticals" until the taxonomy is final; use the count once, consistently.
- Keep the MuscleBlaze partner-agency note. Keep Mosaic's careful-messaging framing. Keep "Replies within one business day."
- Maximum one new claim per section; if a claim cannot be traced to the live site or client, leave it out.

### 4.8 Accessibility and performance notes

**Accessibility**

- `lang="en-IN"`; semantic landmarks (`header`, `nav`, `main`, `section` with `aria-labelledby`, `footer`); one H1; H2 per section; H3 for dossier names; form labels properly associated; skip link.
- Contrast: use only the verified pairs in §4.1. Do not use opacity on body text over Cobalt/Ink. Focus rings per surface. Check every interactive state in every ground.
- Keyboard: all links/buttons/controls reachable in visual order; mobile menu and dialog trap/restore focus; Escape closes; no keyboard trap on sticky stage (stage non-interactive). Row links have accessible names like "Brief this desk: Fitness & Nutrition, opens contact form".
- Ticker: decorative track `aria-hidden`, static sr-only list, pause button with visible focus and `aria-pressed`, pauses on focus/hover; reduced motion static.
- Media: alt text states creator, context and brand (e.g., "Rachana Bijlani holding a MuscleBlaze shaker in a campaign reel"); play buttons name the creator and brand; no autoplay audio; no flashing; iframe `title`; fallback external links; native video controls and captions if self-hosted.
- Forms: labels above fields, no placeholder-only; `autocomplete` (name, organization, email, tel); `inputmode`; required state; inline errors with text + icon, focused summary after submit; privacy link; real success/error; 48px controls.
- Touch: 44×44px minimum for all links, buttons, menu toggle, close button, pause, row links, select controls; 8px spacing.
- Motion: `prefers-reduced-motion` gives static ticker list, stacked dossiers, instant dialog; hover motion gated by pointer; no motion-only information.
- Zoom/text: no viewport zoom restrictions; layout survives 200% zoom at 1280px and text-only zoom; no clipped headings at 320px; labels ≥13px, running text ≥17px.
- Selection/focus styling derived from tokens; scrollbars `scrollbar-color: var(--cobalt-deep) var(--paper)` where supported.

**Performance**

- No third-party iframes at initial load; Clip Desk injects on click and destroys on close. No analytics or tag manager without consent review.
- Images: use the available 508×843 stills at ≤254px CSS width for hero/dossier panels (2×); `loading="lazy"` + `decoding="async"` below the fold, eager + `fetchpriority="high"` only for the hero still; explicit `width`/`height` or `aspect-ratio`; export WebP/AVIF from originals for production.
- Fonts: one variable family (Archivo) in WOFF2; preload the file used above the fold; `font-display: swap`; fallback metrics; no third font for mono.
- CSS/JS: CSS for ticker and hero arrival; IntersectionObserver for stage/header CTA; native dialog for Clip Desk; target JS under ~12KB gzip outside framework runtime. No GSAP, Three.js, Lenis or parallax engine.
- CLS: reserve all media aspect ratios; no font-swap-induced headline jump (test with slow 3G); no layouts that shift when header CTA appears (reserve its width).
- LCP: hero H1 or the Rachana still should be the LCP; preload only that still; target LCP <2.5s on mid-tier mobile, CLS <0.05, INP <200ms.
- The Wire loop and stage swap run on the compositor; pause The Wire when tab hidden/offscreen; don't run a RAF loop for anything else.

---

## 5. Anti-patterns to avoid (explicit)

### Visual / identity
- **Cream + serif + terracotta** or **near-black + one neon accent**; the current cream + orange + Anton highlighter; any "bold editorial" starter pack.
- **Newspaper cosplay:** grain/noise, paper textures, halftones, fake datelines ("Vol. 01 / Issue 04"), fake "Filed under" metadata, bylines, column rules, dense broadsheet columns, zero-radius everything combined with hairline grids. Our square corners are paired with cobalt floods and wide spacing, not newsprint density.
- **All-caps headlines** and one-coloured-word headlines; highlighted boxes colliding with adjacent lines; italic accent words; underlined small caps.
- **Eyebrow labels above headings**, tracked-out 11px caps, monospace as tech/editorial seasoning, middle-dot meta strings, arrows glued to every link, decorative status dots or pulsing "LIVE" signals.
- **Gradients**: background gradients, gradient text, gradient borders, blurry blobs, glow, glassmorphism, frosted header, grain overlay, background grid lines, haikei waves/blobs.
- **Pills and soft cards:** 24–32px rounded corners on every photo/control, pill CTAs, cards inside cards, uniform soft shadows, floating white form cards on coloured slabs, phone/browser bezels around vertical video, artificial mockups of an app Conbray does not have.
- **Icon tiles** above every heading, emoji as icons, mixed icon families, arrow icons on every button. (There are almost no icons in this direction: pause/play, close, select chevron, external-link arrow only where it means "goes elsewhere".)
- **More than one accent system:** gold/green/extra blues from a component kit. The palette has seven tokens and strict role rules; real brand marks are the only exception.

### Structural / content
- Six equal cards for desks; four equal process cards; four identical zigzag cases; logo-in-a-box case visuals; giant initials behind logos; text wordmarks pretending to be logos.
- Turning non-numeric facts ("Multi", "Live", "Long-term", "Direct", "Ongoing") into giant numeric-style stats. Stat rows made from adjectives are data-shaped decoration.
- Repeating a 50+ stat band when the same proof is already in the hero, dossiers and wire.
- "More case studies coming soon", dead links, placeholder sections, "Read more" with nowhere to go.
- Loading multiple Instagram/Google Drive iframes at initial load; tilted UGC cards; auto-playing carousels; "Creator collab" fallback labels with no names.
- Reusing the same creator still in hero, dossier and feed; stock photos of "Indian influencers"; AI-generated faces; over-filtered UGC that erases the creator's actual look; paid creator content without permission.
- Naming brands the client only "talked shop with" as if they were clients; publishing invented metrics, quotes, turnaround times or social links.
- Copy: "elevate", "unlock", "seamless", "supercharge", "the future of influence", "we don't just X, we Y" used more than once; three or more em dashes per paragraph; repeating "no layers/end-to-end/vetted" in every section.
- **Two different vertical counts** or a service/vertical list that omits Consumer Tech while the grid includes it.

### Motion / interaction
- Section fade-up on every block; staggered headline reveals on every heading; animated counters; magnetic cursors; custom cursors; scroll-jacking; horizontal scroll hijack; parallax images; marquee + counter + sticky + tilt all at once.
- `transition: all`, `ease-in` on entrances, `scale(0)` entrances, 600ms hover transitions, springs on buttons, animated width/height/top/left.
- Ticker that cannot be paused; content hidden until scroll/JS; hover-only captions or play controls; automatic video with sound; a dialog that scales in from 0.
- Motion that ignores `prefers-reduced-motion`, or reduced motion that simply hides content.

### Forms / accessibility
- Placeholder-only labels, floating labels, animated underline inputs, form cards on cobalt, budget selects with no "Not sure yet", error messages only red, success messages that send nothing, unguarded fetch to a nonexistent PHP endpoint.
- Low-contrast button text (current 3.28:1), text at 70% opacity on dark/coloured grounds, missing skip link, mobile menu without focus management, focus outlines removed.
- Fixed/sticky bars covering form fields or running text; auto-advancing content without pause; small 13px running text.

---

## 6. Self-review checklist (definition of done)

Use this after building, with rendered screenshots at **1440×900, 1280×800, 1024×768, 768×1024, 390×844, 375×667 and 320×640**, plus 200% zoom. A fresh-context reviewer should run the list cold; record PASS / REVISE / ESCALATE with evidence (file:line or screenshot).

### A. Idea and first impression
- [ ] Cover the logo and wordmark: could this page belong to another agency? If yes, fail. The test is specificity: "Our beat: the feed.", named campaigns, real creators, rupee budgets, Culture Desk structure.
- [ ] At 1280×800 and 390×844, within 3 seconds: H1, offer sentence, primary CTA and at least one real UGC still/fact are visible without scrolling.
- [ ] One dominant idea per screen. No screen has two competing focal points (e.g., giant hero + giant stat band).
- [ ] Every section earns its place; no "coming soon", no dead CTA, no placeholder copy. If the logo were removed from nav/footer, the page would still be Conbray's.

### B. Structure and layout
- [ ] 8 blocks after the header: Hero, Wire, Dossiers, Desks, Process, Creators, Contact, Footer.
- [ ] Every section uses a different layout family; no repeated 3-card grid, zigzag, or identical section-header pattern (no eyebrow + H2 + side note everywhere).
- [ ] 550–700 visible words excluding form labels/legal; roughly 80 words on the hero screen. Current live word count (~1,045) is not carried over.
- [ ] At 1440, no continuous empty band taller than ~390px and no "hole" (empty third) in a section; section padding 104px+ desktop, 64px+ mobile (compact bands excepted).
- [ ] No more than two "words beside a picture" splits after the hero (Hero panel and maybe Creators).
- [ ] No photos overlap or touch across sections; no photo cut by the header at rest; inline figures use one corner radius (0).
- [ ] No horizontal overflow at 320, 390, 768, 1024 or 1440; `minmax(0,1fr)` on image tracks; long headings wrap without collision.
- [ ] Sticky elements (header, Dossier Stage) never cover focused content; list bottom padding prevents stage hanging.

### C. Typography
- [ ] H1 is exactly two lines at 320–1440 ("Our beat:" / "the feed.") and is not clipped by the header or viewport.
- [ ] H2s are ≤2 lines at 1440/1024/768 and ≤3 at 390; any 3-line title is fixed by shortening or reducing size.
- [ ] Body ≥17px, small copy ≥15px, labels ≥13px; no running text below 16px; measure 60–70ch body / ≤42ch deck.
- [ ] Headlines sentence case except ticker/stamp; no all-caps paragraphs; no tracked caps labels; no mono font anywhere.
- [ ] Display tracking ≥-0.04em; no one-word colour accent; no italic accent inside roman heading; no highlighted word overlap.
- [ ] Real ₹ glyph renders in Archivo in budget labels/options; no fake bold/italic.
- [ ] Wordmark legible at mobile width; no 1600×1600 square raster in the header.

### D. Colour and surface
- [ ] Only the seven tokens are used for UI; no gold/green/gradients/grain; real brand marks keep official colours inside paper tiles.
- [ ] Cobalt floods only the hero panel, the two photographic dossier panels, Process and Back Page (elsewhere links/buttons/row hover); Flash only in The Wire, OPEN CALL and error borders; cobalt and Flash never touch.
- [ ] Text on Cobalt/Ink is full-opacity Paper; no low-opacity body helper text on dark/coloured grounds.
- [ ] Contrast ratios measured in the browser: body ≥4.5:1, large ≥3:1, meaningful boundaries/icons ≥3:1; current failures (3.28:1 button, 4.21:1 kicker) are gone.
- [ ] No shadows on cards/media; no glass/blur; no radii above 2px on media/controls; buttons are not pills.
- [ ] Error state is not colour-only; Flash border is accompanied by Ink text and icon.

### E. Content and truth
- [ ] Every number, brand name, creator handle, caption and quote traces to the live site or a signed-off source; no invented reach/engagement/ROAS/turnaround/team size.
- [ ] Dossier facts match the table in §4.4; MuscleBlaze partner-agency note visible; Mosaic copy contains no medical claim; Flipkart has no fake photo.
- [ ] Vertical taxonomy resolved (7 desks or 6 with Wellness folded); one count used everywhere, including creator call and form options.
- [ ] Five real stills each used once; no stock/AI imagery; all logos contained, not stretched/recoloured/cropped.
- [ ] "Also in the mix" text wall removed or replaced after confirmation; social links absent unless verified.
- [ ] Copy has no banned filler; CTA labels follow the stage: "Send a brief" for links that jump to the form, "Send the brief" for the form submit, plus "See the dossiers", "Apply as a creator", "Brief this desk".

### F. Motion and interaction
- [ ] Only the three signature moments (+ optional hero arrival) exist. No section fade-ups, no parallax, no counters, no magnetic cursor.
- [ ] The Wire loops seamlessly; pause button works with mouse, keyboard and touch; ticker pauses on hover/focus; content wrapped static under reduced motion; sr-only list present.
- [ ] Dossier Stage swaps panels in sync with entries; no panel flicker; active entry and stage stay aligned at 1024–1920; stacked layout is default with JS off, reduced motion, or <1024px.
- [ ] Clip Desk opens with real focus management, closes on Escape/backdrop, restores focus, stops/removes media, always offers fallback link; no iframes loaded before click.
- [ ] Hover effects gated to fine pointers; press feedback present; reduced motion keeps content visible and removes movement; no `transition: all`.
- [ ] Header CTA hidden while hero CTA is visible; appears after; does not shift layout or duplicate action on first screen.

### G. Accessibility and form
- [ ] Skip link works; landmarks and heading order correct; one H1; sections labelled by H2.
- [ ] Full keyboard pass: header, menu (trap, Escape, restore), hero, wire pause, dossier links/reel triggers, desk rows, process links, creator link, form, footer; visible focus at every stop.
- [ ] Mobile menu locks scroll, traps focus, closes on Escape and link click, returns focus.
- [ ] All touch targets ≥44×44px with 8px spacing; no hover-only information.
- [ ] Form: labels above fields, required/optional clear, `autocomplete`, budget "Not sure yet", inline errors + focused summary, privacy link, real submission state, error/success announced, data not lost.
- [ ] Images have meaningful alt; decorative stage/ticker duplicates hidden; video/iframe has title and fallback; no autoplay sound.
- [ ] 200% zoom and 320px width remain usable; no clipped fields, headings or buttons.
- [ ] Reduced-motion, keyboard-only, screen-reader-name and 200% text-zoom checks documented.

### H. Performance and technical credibility
- [ ] No third-party iframe/script at initial load; no Instagram/Drive embeds before click.
- [ ] LCP element identified and preloaded; all media have dimensions/aspect-ratio; CLS <0.05 measured; no layout shift when fonts swap.
- [ ] Fonts self-hosted, 1–2 WOFF2, preloaded, `font-display: swap`; no render-blocking Google Fonts stylesheet.
- [ ] Main-thread work small: CSS ticker, ~12KB gzip JS excluding framework; no GSAP/Three/Lenis.
- [ ] Canonical, `og:url`, sitemap, JSON-LD all use `https://conbray.com` (or the domain the client confirms); email domain confirmed; no `conbray-net.com` placeholder canonical.
- [ ] 7 images previously lacked dimensions; all new media has explicit sizing. `lang="en-IN"`.
- [ ] Final fresh-context review: no FAIL items; any waived item has a written reason.

---

## 7. Sources and open questions

### Key sources read

**Thread 1 sites:** landing.love (home, /sites/rebellionrecords/, /sites/thefold/, /sites/goldfront-2/); reactbits.dev and React Bits README; huemint.com and /brand-intersection/; haikei.app, /generators/; land-book.com; regards.design/footer-sections and /websites/bold-typography.

**Thread 2 repos:** github.com/flohoeller/affectui; github.com/Nutlope/hallmark (SKILL.md, references/direction.md, fonts.md, gates.md, layout.md, craft.md); github.com/emilkowalski/skills (skills/emil-design-eng/SKILL.md, README); github.com/LeoStehlik/no-slop-ui (README, references/banned-patterns.md, examples/review-checklist.md); github.com/adeline-ai/moodboard-first (SKILL.md, references/ai-look.md); github.com/pbakaus/impeccable (README, SKILL.md, craft-floor.md, layout.md, typeset.md, critique-rubric.md); github.com/anthropics/skills (README, skills/frontend-design/SKILL.md, theme-factory); github.com/nextlevelbuilder/ui-ux-pro-max-skill (README, SKILL.md, pro-rules.md); github.com/prathameshagrawal/design-anti-slop (README); github.com/Leonxlnx/taste-skill (README, SKILL.md, craft.md, gate.md, motion.md).

**Live Conbray:** https://conbray.com/ (HTML/CSS/JS inspected; live render at 1440×1000 and 390×844; logo/client asset dimensions checked by download); five live UGC assets as supplied in workspace research (`research/reels-cropped/`, 508×843 each).

### Open questions for the client before launch

1. **Verticals:** six or seven? Is Wellness a standalone desk? Must be fixed in every count, list, form option and creator call.
2. **Domain/email:** is `conbray.com` permanent, and is `connect@conbray-net.com` the correct email? Set canonical/OG/JSON-LD to the permanent domain.
3. **Usage rights and originals:** confirm permission for all five creator posts/stills; provide higher-res stills and rights-cleared MP4s if available; confirm whether Instagram embeds are acceptable for the Clip Desk or self-hosted video is preferred.
4. **Hkvitals attribution:** confirm brand name ("Hkvitals" vs "Recovery"), handle and caption for the Lucky Flexx post before using it in the creator band.
5. **Testimonial:** provide an approved transcript/quote from the HyugaLife video and ideally a downloadable file; confirm we may name the speaker.
6. **"50+ brands" and "Also in the mix":** confirm the exact approved list and whether HealthKart, Alpino, Pintola, Rareism, Bear House, Purple and Brillare may be named publicly, and in what capacity.
7. **Case pages:** will `/work/hyugalife`, `/work/mosaic-wellness`, `/work/flipkart`, `/work/muscleblaze` exist? If not, Dossiers must stand alone and not show "Read the full dossier" links.
8. **Operator proof:** optional but high-value — the name, role and photo of the person who runs campaigns, to substantiate "the person you brief runs the work." Do not invent a placeholder.
9. **Form endpoint / privacy:** is there a real form endpoint, or should the form use a validated mailto handoff? Confirm the privacy policy URL and data-retention language.
10. **Social profiles, address and legal details:** none exist in the source; supply verified URLs/addresses if they should appear in the footer/JSON-LD.

---

## Appendix A: Notes for the in-progress workspace build

At the time of writing, the workspace contains a parallel Next.js scaffold (`app/globals.css`, `app/layout.tsx`, lib/content.ts) using a different visual setup: Bricolage Grotesque + Manrope + DM Mono, paper `#f3efe6`, orange signal `#fc471a`, cobalt `#2743ff`, gold `#ffc53d`, green `#0f7a5a`, film grain (`body::after` feTurbulence), a hero grid-line background, 24px media radius, pill buttons, tracked-caps DM Mono labels, and multiple accent colours. This report did not modify those files. If that scaffold remains the base, these are the highest-value reconciliations before launch:

1. **Remove film grain and hero grid lines** unless they are replaced with real content. Both are decorative AI tells in the cited research; the grain layer in particular is a fixed overlay that can look like texture for texture's sake.
2. **Demote multiple accents.** The scaffold's orange + cobalt + gold + green makes every section equally loud and reads like a component catalog. Choose cobalt `#2544F5` as lead, use vermilion/Flash only in its sanctioned roles (The Wire, OPEN CALL, non-text error borders), and remove gold/green from the homepage UI. Keep real client logo colours untouched.
3. **Retire DM Mono / tracked-caps labels as decoration.** Use Archivo (or the existing Bricolage Grotesque if keeping it) at 13–15px sentence case for metadata, field labels and nav. Eyebrow labels and mono "editorial" labels are both on the research ban lists.
4. **Square the media and controls.** 24px radii plus pills plus soft cards is the generic 2025–26 "friendly SaaS" look. Move media/panels/buttons to 0px (inputs optional 2px) to align with the Culture Desk direction.
5. **Use the five real stills once each** in the allocation from §4.7 (Rachana hero; Vashu + Hardik + Dr. Abhinav in the dossier stage; Lucky Flexx in the creator strip). Do not add placeholder or stock imagery under `/images/site/*`; it is not in the real asset set. Keep any real photographs at ≤254px CSS width for 2× sharpness unless higher-res files arrive.
6. **Keep what already works:** the paper/ink/cobalt token skeleton, self-contained component structure, Next.js metadata with `conbray.com`, and the UX blueprint's accessibility/form truths. If the scaffold already implements more than one signature motion, cut down to the three in §4.5.

The content in `lib/content.ts` is a useful source of real copy and the five reel entries; the report's copy is a tighter editorial pass over the same facts, not a new set of claims.

---

## Appendix B: Ready-to-use copy block (proposed, source-faithful)

**Header:** CONBRAY / nav: Work, What we do, Verticals, Creators / CTA: Send a brief

**Hero**
- H1: Our beat: the feed.
- Deck: Conbray is an India-based influencer marketing agency. We pair brands with vetted creators, then run the campaign end to end.
- CTAs: Send a brief / See the dossiers
- Still caption: @rachna.bijlani × MuscleBlaze
- Proof rail: 100+ creators managed for HyugaLife / 15+ micro-creators on MuscleBlaze / Still hands-on. Flipkart live commerce, ongoing

**The Wire** (six items as listed in §4.4)

**Dossiers**
- H2: The work, on the record.
- Deck: Four partnerships, four different jobs. Here is what we scoped, what changed and what is still running.
- Entries: as in the §4.4 table.

**Desks**
- H2: The desks.
- Deck: Deep in the categories that matter, not wide across all of them.
- Rows: as in §4.4; CTA: Brief this desk.

**Process**
- H2: Brief to report. One desk.
- Deck: Creator sourcing, campaign management, reporting and ambassador programs, run end to end by the person who took your brief.
- Steps: as in §4.4; closing: Long-term ambassador programs run on the same desk. / Send a brief.

**Creators**
- Stamp: OPEN CALL
- H2: Creator? We should talk.
- Body: We're always looking for creators across fitness, wellness, beauty, lifestyle, D2C, finance and consumer tech. No follower minimum obsession. We care about who's actually watching.
- Link: Apply as a creator (opens Conbray's Google Form)
- Note: Paid campaigns. Long-term partnerships. No spam.

**Contact**
- H2: Put your brief on our desk.
- Deck: Tell us what you're launching. We'll come back with a creator shortlist and a plan. Or skip the form and reach us directly.
- Direct: connect@conbray-net.com / +91 74280 64683 / We reply within one business day.
- Form: Full name; Brand or company; Work email; Phone (optional); Category; Budget; What are you launching?; Send the brief.
- Privacy line: We only use these details to reply. Privacy policy.

**Back Page**
- H2: Now put us to work.
- Line: Send the brief. We'll come back with a creator shortlist and a plan.
- CTA: Send a brief
- Finale: YOUR TURN.

---

*End of report.*
