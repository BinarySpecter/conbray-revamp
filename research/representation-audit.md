# Conbray Revamp — Site-Wide Visual Representation Audit

**Prepared:** 2026-12-30 (IST)
**Scope:** Whole site imagery — Hero deck, Work case cards + case pages, Testimonial, Services, Verticals, Reels rail, Creators CTA, and the full sourced photo library.
**Method:** Read-only on code. Viewed every live image file in `public/images/site/`, `public/images/reels/`, `public/images/testimonials/` and every candidate in `research/assets-sourced/` directly (not just filenames). Cross-checked assignments in `lib/content.ts`, `components/home/services.tsx`, `creators-cta.tsx`, `testimonial-band.tsx`, `work-section.tsx`, `reels.tsx`, `hero.tsx`, `verticals.tsx`, `app/work/[slug]/page.tsx`, plus `research/assets-manifest.md`, `docs/DESIGN.md`, `README.md`.
**Caveat:** "Man / woman" below means *visibly presenting as* male / female in the photograph; it is a visual-balance count, not a statement about identity. "Stock" = Pexels illustrative model; "Real" = Conbray's own creator reel stills or the actual HyugaLife testimonial.

---

## 1. Headline findings

1. **The client is right about Verticals, and the cause is upstream.** All six `VERTICALS` tiles show women (5 solo women + 1 phone screen showing two women). The reason is the library itself: of the 18 sourced Pexels photos, **15 feature women, 2 feature men (`hero-2.jpg`, `tech-1.jpg`), 1 is texture, and 0 are mixed-gender**. Of the 13 stock photos wired into `public/images/site/`, **12 are female-subject and 1 is male-subject** (`service-management.jpg` = `tech-1.jpg`).
2. **The authentic sections skew the opposite way.** Reels rail = **4 men / 1 woman**; Hero deck = **3 men / 1 woman**; the only authentic client testimonial is a man. So the homepage has a split personality: the *category / "who is a creator"* sections show only women, while the *proof / creator reels* show mostly men. Page-wide it is 14F / 10M rendered (unique person photos: 13F / 5M), so "Conbray is female-only" is an impression created by **Verticals, Services, CTA and the stock pool**, not by total person count.
3. **Zero men appear anywhere in stock imagery except one Services panel.** Every stock photo in Verticals (6) + Services (3 of 4) + Creators CTA (1) + Work cards (2) + Flipkart case hero (1) is a woman. The single stock man is boxed into Services panel 02 ("Campaign management", holding a camera).
4. **The only two male assets in the library were removed from `public/` as "unused"** in commit `cefe556` (`public/images/site/hero-2.jpg`, `public/images/site/tech-1.jpg`) and survive only in `research/assets-sourced/`. `tech-1.jpg` is byte-identical (md5 `b28824f1…`) to the live `public/images/site/service-management.jpg`, so it is already on the page — just labelled as Services, not as a creator vertical.
5. **Repetition is concentrated in the only 5 real creator stills.** All 4 `HERO_MATCHES` are exactly 4 of the 5 `REELS`, and Vashu Jain's still is the single image used by three different homepage sections (Hero deck, HyugaLife Work feature card, Reels card #1) plus the `/work/hyugalife` hero.
6. **Highest misrepresentation risk is on real client case cards/pages, not in Verticals.** Three of four case heroes (`/work/mosaic-wellness`, `/work/flipkart`, `/work/muscleblaze`) and two homepage Work cards (Mosaic, MuscleBlaze) use stock people directly next to real client logos, real metrics and captions/alt text that call them "A creator…" — that is where a visitor is most likely to think a stock model is an actual campaign creator.
7. **`research/assets-sourced/gender-balance/` does not exist yet** (checked 2026-12-30 03:39 IST; `research/assets-sourced/` still has the original 18 files, no subfolders). The new male fitness/finance/lifestyle sourcing is **still pending** at time of writing.

---

## 2. Library-level gender inventory

### 2.1 `research/assets-sourced/` (18 files)

| File | Primary subject | Notes |
|---|---|---|
| `hero-1.jpg` | Woman | Yellow floral saree + cropped denim jacket + sunglasses, teal door. Live as `service-sourcing.jpg`. |
| `hero-1-alt.jpg` | Woman | Floral saree, red blouse, armchair, teal mug, lime-green studio backdrop. Live as `wellness-1.jpg` (Mosaic card + case hero). |
| `hero-2.jpg` | **Man** | Stylish Indian man, navy floral blazer, black turban, tinted sunglasses, lamp post + yellow wall, Jaipur. **Not in `public/`** (removed in `cefe556`). |
| `fitness-1.jpg` | Woman | Black activewear, blue dumbbells, dim gym. Live as Verticals fitness tile. |
| `fitness-1-alt.jpg` | Woman | Loaded trap bar / barbell in commercial gym with visible "Plus Fitness 24/7" signage. Live as `fitness-2.jpg` (MuscleBlaze card + case hero). Manifest says tagged "Indian Girl Gym", Ahmedabad photographer — but styling and visible third-party gym signage read generic international gym stock. |
| `beauty-1.jpg` | Woman | White tee, laughing, holding one lip liner; compact mirror on lap. Visible third-party cosmetic mark (**MARS / "Edge of Desire"** on the liner — manifest calls it MAC). Live as Verticals beauty tile. |
| `beauty-1-alt.jpg` | Woman | Editorial skincare portrait, holding 3 tubes with visible **"Miss Lary"** brand text. Not clearly India-tagged per manifest. Unused. |
| `lifestyle-1.jpg` | Woman | Black turtleneck, grey coffee cup, café table. Live as Verticals lifestyle tile. |
| `d2c-1.jpg` | Woman | Magenta/green salwar kameez with dupatta (not a saree), walking through a sunlit market, carrying **one white plastic carrier bag** (manifest says two shopping bags). Reads as a member of the public shopping, not a creator. Live as Verticals D2C tile. |
| `d2c-1-alt.jpg` | Woman | Small shop owner seated among coats/textiles, phone in hand, face mask pulled under chin. Near-square (1200×1095). Unused. |
| `finance-1.jpg` | Woman | Cream/ivory tweed blazer (not white), arms crossed, neutral studio backdrop. Reads as corporate headshot/executive. Live as Verticals finance tile. |
| `finance-1-alt.jpg` | Woman | Mustard polka-dot dress + denim shirt, desk with sticky notes/lamp/notebook, no screen or analytics cue. Live as `service-reporting.jpg`. |
| `tech-1.jpg` | **Man** | Young Indian man, pale sage shirt, holding DSLR with both hands, smiling, terracotta backdrop. **Not in `public/` as `tech-1.jpg`** (removed in `cefe556`), but byte-identical copy is live as `service-management.jpg`. |
| `creator-cta.jpg` | Woman | Dark ring-light portrait, glamorous. Landscape 3:2. Manifest: Pexels tags model **Latina**, photographer based in Georgia. Live as Creators CTA image, cropped to 4:5. |
| `creator-cta-alt.jpg` | Woman | Green/gold half-saree, laughing on a phone, yellow sofa, teal curtain. Live as `service-ambassador.jpg`. |
| `collab-1.jpg` | Women (2) | Golden hour; woman in yellow kurta (back to camera) photographs a friend in an ivory saree. Reads festive/wedding-adjacent, not live-commerce. Unused on homepage; live as `/work/flipkart` hero. |
| `collab-2.jpg` | Women (2, on phone screen) | Smartphone on tripod recording two women in a studio; women are blurred on the screen. Live as Verticals consumer-tech tile. |
| `texture-1.jpg` | No person | Orange handmade-paper texture. Unused. |

**Totals:** 15 female-subject photos, 2 male-subject photos, 1 no-person, **0 mixed-gender**. Male share of person photos = 2/17 ≈ **12%**.

### 2.2 Live production files

- `public/images/site/` people photos (13): beauty-1 (F), collab-1 (2F), collab-2 (2F on screen), creator-cta (F), d2c-1 (F), finance-1 (F), fitness-1 (F), fitness-2 (F), lifestyle-1 (F), service-ambassador (F), service-management (**M**), service-reporting (F), service-sourcing (F), wellness-1 (F) → **12 female / 1 male** stock photos (**92% female**).
- `public/images/reels/` (5, real creators): Vashu Jain (M), Hardik Arora (M), Dr. Abhinav Garg (M), Rachana Bijlani (**F**), Lucky Flexx (M) → **4 men / 1 woman**.
- `public/images/testimonials/hyugalife-testimonial-poster.jpg` (1, real client): Gaurav Ojha, HyugaLife (per `research/content-audit.md`) → **man**.

---

## 3. Section-by-section audit

Counts = primary-subject count per rendered image slot on the homepage (unique image files; hero back-card duplicates are not double-counted).

| # | Section | Files in use | Woman | Man | Mixed | No person | Real / Stock | Verdict |
|---|---|---|---:|---:|---:|---:|---|---|
| 1 | **Hero deck** (`HERO_MATCHES`, `lib/content.ts:478-519`) | rachana-muscleblaze, vashu-hyugalife, hardik-hyugalife, luckyflexx-recovery | 1 | 3 | 0 | 0 | 4 Real creators | **Male-skewed (75%)** but authentic, named creators with handles; front card is Rachana (F), back card is Vashu (shirtless back). 4 of 4 photos reused in Reels. |
| 2 | **Work section** (`components/home/work-section.tsx`, `CASES` images) | HyugaLife: vashu-hyugalife · Mosaic: wellness-1 · Flipkart: none (typographic card) · MuscleBlaze: fitness-2 | 2 | 1 | 0 | 1 | 1 Real + 2 Stock | Mixed counts, but **both stock photos are women**, both have mismatch problems (see §4/§5). Hyuga uses the shirtless-back still under an "In the wild" chip. |
| 3 | **Testimonial band** (`components/home/testimonial-band.tsx` + `testimonial-player.tsx`) | hyugalife-testimonial-poster.jpg + hyugalife logo | 0 | 1 | 0 | 0 | 1 Real client | **Authentic, keep.** Speaker is a man; poster is a webcam-style still. No gender issue; name/role not yet on-page (already tracked in content audit). |
| 4 | **Services** (`components/home/services.tsx:10-31`, `SERVICE_MEDIA`) | service-sourcing (=hero-1, F) · service-management (=tech-1, M) · service-reporting (=finance-1-alt, F) · service-ambassador (=creator-cta-alt, F) | 3 | 1 | 0 | 0 | 4 Stock | **75% female.** The only man on the whole stock side is here, holding a camera, inside a panel titled "Campaign management". Panel imagery is all solo stock portraits with a "One team, start to finish" chip overlaid. |
| 5 | **Verticals** (`lib/content.ts:323-378`) | fitness-1 (F) · beauty-1 (F) · lifestyle-1 (F) · d2c-1 (F) · finance-1 (F) · collab-2 (2 women on phone screen) | **6** | **0** | **0** | 0 | 6 Stock | **Client-reported issue confirmed: 100% female.** Also the most prominent grid on the page (dark full-bleed section) — strongest driver of the "female-only network" read. |
| 6 | **Reels rail** (`lib/content.ts:414-465`, `components/home/reels.tsx`) | vashu (M) · hardik (M) · dr-abhinav-glp1 (M) · rachana (F) · luckyflexx (M) | 1 | 4 | 0 | 0 | 5 Real creators | **80% male**, first card is a shirtless gym back. Authentic (real handles/URLs), so the fix is ordering + adding real non-wellness reels when available, **not** adding stock. All 5 are health/fitness/wellness — 0 beauty, lifestyle, D2C, finance or tech. |
| 7 | **Creators CTA** (`components/home/creators-cta.tsx`) | creator-cta.jpg | 1 | 0 | 0 | 0 | 1 Stock | **100% female**; also the only shirt-light glam studio portrait and, per manifest, the model is Pexels-tagged Latina by a Georgia-based photographer — an India-first agency's "Join as a creator" visual is a non-Indian-coded woman in a beauty-glam idiom. Copy also lists only **five** verticals (see §6). |
| 8 | **Proof band / Why / Process / Contact / Footer** | logos + text only | — | — | — | — | — | No people imagery. |

**Homepage totals (rendered slots):** Woman **14**, Man **10**, No person 1.
**Homepage unique people photos (18 content + 1 poster):** **13 female / 6 male** — but split by provenance: **Stock = 12F / 1M; Real = 1F / 5M** (5 reel stills 1F/4M + testimonial 1M).

### 3.1 Case pages (`app/work/[slug]/page.tsx`, hero image = `CASES[n].image`)

| Case page | Hero image | Who appears | Real / Stock | Issue |
|---|---|---|---|---|
| `/work/hyugalife` | `vashu-hyugalife.jpg` | Man (shirtless back) | Real creator | Authentic, but same still is reused from homepage hero/work/reels; shirtless frame as case hero. |
| `/work/mosaic-wellness` | `wellness-1.jpg` | Woman (saree, mug, green studio) | **Stock** | Stock model sits directly under real Mosaic logo + "GLP-1 Campaign" + "Multi-creator" claims. Image content (carefree mug pose) has nothing to do with a GLP-1 weight-loss campaign. Alt says "A creator enjoying a cup of tea…". **Highest misread risk on the site.** |
| `/work/flipkart` | `collab-1.jpg` | Two women (golden hour, one photographing the other) | **Stock** | Real Flipkart logo + "Live Commerce" claims over a festive/wedding-adjacent ethnic-wear photo. Nothing depicts live commerce. Alt: "A creator photographing a friend…". |
| `/work/muscleblaze` | `fitness-2.jpg` | Woman (loaded trap bar, commercial gym) | **Stock** | Real MuscleBlaze logo + "15+ fitness micro-creators" over a stock athlete in a gym with visible **"Plus Fitness 24/7"** third-party signage. Alt: "A fitness creator mid-session with a barbell in a gym." |

Case-page heroes: **3 stock women subjects + 1 real man**; all three stock case heroes use women.

---

## 4. Repetition & awkward-usage register

| Asset | Homepage placements | Issue |
|---|---|---|
| `vashu-hyugalife.jpg` | Hero deck match #2 (front/back), Work section HyugaLife feature card (**"In the wild"** chip), Reels card #1, `/work/hyugalife` hero | **Used in 3 different homepage sections + 1 case hero.** Shirtless back photo is the visual anchor for "100+ creators managed" and is the first reel card. Brand-safety / awkwardness flag, not a gender one. |
| `rachana-muscleblaze.jpg` | Hero match #1, Reels card #4 | 2 homepage placements. Fine. |
| `hardik-hyugalife.jpg` | Hero match #3, Reels card #2 | 2 placements. Fine. |
| `luckyflexx-recovery.jpg` | Hero match #4, Reels card #5 | 2 placements. Fine. |
| `dr-abhinav-glp1.jpg` | Reels card #3 only | Only reel not duplicated in Hero (Hero has no GLP-1 doctor). Has baked-in title text + play-button overlay, so it is a messy candidate for static cards. |
| `hero-1` / `hero-1-alt` / `finance-1-alt` / `collab-2` | Services / Verticals only | Not duplicated across sections. Note `hero-1-alt` is reused for Mosaic (Work card + case hero) — same single photo in two adjacent homepage anchors. |
| `tech-1.jpg` (= `service-management.jpg`) | Services panel 02 (already live) + proposed Consumer Tech vertical | If `tech-1` is added to Verticals, the same man appears twice within two consecutive sections (Services → Verticals). Needs a resolution (see §5/§6). |
| Alt-text/visual mismatches | — | `beauty-1` alt says "holding makeup brushes" (she holds **one lip liner**, with a visible MARS mark). `d2c-1` alt says "pink saree carrying shopping bags" (magenta **salwar kameez**, **one white plastic bag**). `finance-1` alt says "white blazer" (cream/ivory tweed). `fitness-1` alt says "training" (standing with dumbbells). |
| Style repetition in the stock set | 5 of 13 live stock photos use traditional/ethnic wear (hero-1 saree, wellness-1 saree, collab-1 saree, service-ambassador half-saree, d2c-1 salwar kameez) | "Indian creator = saree" visual shorthand is already repetitive; worth diversifying in the next sourcing batch alongside gender. |

---

## 5. Proposed rebalanced six-vertical mapping (concrete)

### 5.1 What exists right now

- Confirmed available male-subject assets: **`research/assets-sourced/hero-2.jpg`** (stylish Indian man, Jaipur, portrait 1200×1800) and **`research/assets-sourced/tech-1.jpg`** (young Indian man with DSLR, terracotta backdrop, portrait 1000×1500; md5-identical to `public/images/site/service-management.jpg`).
- **Pending:** `research/assets-sourced/gender-balance/` **does not exist yet** (still to be delivered by the sourcing agent). No male fitness / finance / lifestyle candidates have landed in the repo at audit time.

### 5.2 Target mapping

| # | Vertical (slug) | Current image → | **Proposed image** | Who | Rationale / dependency |
|---|---|---|---|---|---|
| 01 | Fitness & Nutrition (`fitness`, big 2-row tile) | `fitness-1.jpg` (F) | **NEW male fitness asset from `research/assets-sourced/gender-balance/`**, copied to `public/images/site/` (e.g. `fitness-2-m.jpg` — pick a name that does not collide with live `fitness-2.jpg`). **Fallback until it lands: keep `fitness-1.jpg` (F).** | **M** (pending) | Male fitness is the #1 gap (`assets-manifest.md` §6 already noted "No Indian male fitness frame"). Target a portrait or square-croppable image: the tile is the hero tile of the grid (~1.1:1 crop at desktop, full-width 4:5-ish on mobile), so a centered subject with headroom is required. `objectPosition` ≈ `"50% 30%"`, verify visually. |
| 02 | Beauty (`beauty`) | `beauty-1.jpg` (F) | **`beauty-1.jpg` — keep** | **F** | Strongest, most human tile in the grid; beauty audiences/creators are credibly represented by a woman here. Do not token-swap. Fix alt (lip liner, not brushes). |
| 03 | Lifestyle (`lifestyle`) | `lifestyle-1.jpg` (F) | **`hero-2.jpg` (M, copy from `research/assets-sourced/` → `public/images/site/hero-2.jpg`)** | **M** | Stylish Jaipur menswear/lifestyle creator — perfect "everyday-life feed = product discovery" read. Portrait 2:3 crops cleanly to the ~1.1:1 tile. Suggested `position: "50% 22%"`. Frees `lifestyle-1.jpg`. |
| 04 | D2C (`d2c`) | `d2c-1.jpg` (F) | **`d2c-1.jpg` — keep for now** (or `d2c-1-alt.jpg` if the "market shopper with plastic bag" feels off-brand for a D2C product-drop story) | **F** | Keeps a woman in a commerce vertical. Alt must stop calling her a "creator in a pink saree with shopping bags" (see §6). If the pending folder delivers a strong male D2C/product or unboxing-style frame, it can compete for this slot — but a woman should not be removed from D2C just to hit a quota. |
| 05 | Finance (`finance`) | `finance-1.jpg` (F) | **`finance-1.jpg` — keep**, *or* swap to a pending male finance asset if one arrives and crops well | **F** (or M pending) | A woman in a blazer and arms-crossed stance is a credible finance explainer and avoids the "men = finance / women = beauty" cliché. If pending delivers a male finance creator, either swap here (stay 3/3) or keep and leave finance female. |
| 06 | Consumer Tech (`consumer-tech`, wide ~3:1 tile) | `collab-2.jpg` (2 women on phone screen, faceless gear) | **`tech-1.jpg` (M, copy from `research/assets-sourced/` → `public/images/site/tech-1.jpg`)** | **M** | Young Indian man with a DSLR = reviewer/photographer/tech creator; adds a man to the grid and finally shows a person in the area that previously had only a phone screen. **Wide-crop caveat:** the tile is ~2.5–3.1:1 landscape; a portrait file needs `position` around `"50% 16%"` (roughly `"50% 15%"`–`"50% 18%"`) so the face is not cropped at the hairline; verify at lg and xl. |

### 5.3 Resulting balance

| Scenario | Men | Women | Grid |
|---|---|---|---|
| **Today, existing assets only** (hero-2 → Lifestyle, tech-1 → Consumer Tech, keep fitness-1/beauty-1/d2c-1/finance-1) | 2 (Lifestyle, Consumer Tech) | 4 (Fitness, Beauty, D2C, Finance) | 0 → **2 men visible**, no longer female-only |
| **Pending male fitness lands** (recommended final) | 3 (Fitness, Lifestyle, Consumer Tech) | 3 (Beauty, D2C, Finance) | **3 / 3** |
| **If pending delivers male finance instead of fitness** (fitness-1 stays) | 3 (Finance, Lifestyle, Consumer Tech) | 3 (Fitness, Beauty, D2C) | **3 / 3** |
| **If pending delivers male lifestyle / D2C too** | pick the better crop for the remaining slot; keep 3/3 max | | |

Copy/alt/position edits needed in `lib/content.ts` (`VERTICALS`, lines 323–378):

- `lifestyle.image` → `"/images/site/hero-2.jpg"`; `alt` → e.g. `"Lifestyle creator in a navy floral blazer, black turban and tinted sunglasses standing by a street lamp against a yellow wall in Jaipur."`; `position: "50% 22%"`.
- `consumer-tech.image` → `"/images/site/tech-1.jpg"`; `alt` → e.g. `"Consumer-tech creator smiling at the camera while holding a DSLR camera against a terracotta backdrop."`; `position: "50% 16%"`.
- `fitness.image` → pending male asset path when delivered; otherwise unchanged. If male fitness arrives, move `fitness-1.jpg` into the MuscleBlaze Work card / case hero slot (replacing `fitness-2.jpg`) — see Fix 2.
- Do **not** change slugs or `TILE_LAYOUT`/`TITLE_SIZES` keys in `components/home/verticals.tsx` — they are keyed by slug, not image.

### 5.4 Loose ends this creates

1. **`tech-1` duplication:** `tech-1.jpg` is already live as `public/images/site/service-management.jpg` (Services panel 02 "Campaign management"). Putting it in Consumer Tech means the same face appears in two consecutive sections (Services → Verticals) on the homepage. Preferred resolution: when the pending gender-balance assets land, use one of them for `SERVICE_MEDIA[1]` in `components/home/services.tsx` (or use the freed `collab-2.jpg` somewhere better — see Fix 2 — and put a new male/mixed asset in Services), leaving `tech-1.jpg` unique to Consumer Tech. If nothing else is available at ship time, accept the repeat for now and note it.
2. **Freed `collab-2.jpg`:** after Consumer Tech moves to `tech-1.jpg`, `collab-2.jpg` (phone on tripod recording, faceless gear) is no longer used on the homepage. It is landscape 3:2 and a better fit for the `/work/flipkart` hero than `collab-1.jpg` (it at least shows content being filmed), if you want to reuse it (see Fix 2).
3. **Freed `lifestyle-1.jpg`:** portrait woman with coffee; could optionally replace `creator-cta.jpg` (also female, keeps CTA 100% female — not a gender fix, only an India-coded swap) or be kept as a spare. Not required.

---

## 6. Prioritised fixes

### Fix 1 (P0) — Rebalance the six Verticals tiles
**Files/section:** `lib/content.ts` → `VERTICALS` (lines 323–378); copy `research/assets-sourced/hero-2.jpg` and `research/assets-sourced/tech-1.jpg` into `public/images/site/`; check `research/assets-sourced/gender-balance/` for a male fitness/finance/lifestyle asset before shipping.
**Change:** Apply the mapping in §5.2: Lifestyle → `hero-2.jpg` (M), Consumer Tech → `tech-1.jpg` (M), Fitness → pending male fitness if delivered (else keep `fitness-1.jpg` F), Beauty → keep `beauty-1.jpg` (F), D2C → keep `d2c-1.jpg` (F), Finance → keep `finance-1.jpg` (F). Update `alt` and `position` as listed in §5.3. This directly answers the client complaint and moves the grid from **6F / 0M** to **4F / 2M today** with existing assets, then **3F / 3M** once one pending male fitness/finance asset lands.

### Fix 2 (P1) — Stop stock people being presented as real client campaign creators
**Files/sections:** `lib/content.ts` → `CASES` images & `imageAlt`; `components/home/work-section.tsx` (Mosaic card, MuscleBlaze strip, HyugaLife feature); `app/work/[slug]/page.tsx` (hero renders `CASES[n].image`).
**Changes:**
- **Mosaic Wellness (highest risk):** `CASES[1].image` currently `/images/site/wellness-1.jpg` + alt "A creator enjoying a cup of tea in a floral saree." Shown on homepage dark card with a "GLP-1 campaign" chip, and as the `/work/mosaic-wellness` hero next to real Mosaic logo/metrics. **Replace with a real, approved Mosaic/GLP-1 campaign still if one can be supplied; otherwise use a non-person brand-green typographic/graphic hero (like the Flipkart homepage card) or a faceless product/abstract crop.** Do **not** simply swap in `dr-abhinav-glp1.jpg`: `docs/DESIGN.md:197` and `README.md:88` explicitly say his reel is credited as a health explainer, **not** a Mosaic deliverable, and the still has baked-in title text + a play overlay. If no replacement exists at ship time, at minimum change alt to neutral ("Studio portrait used for illustration") and remove the "creator" claim.
- **MuscleBlaze:** `CASES[3].image` currently `/images/site/fitness-2.jpg` (stock woman, visible "Plus Fitness 24/7" gym signage, alt "A fitness creator mid-session with a barbell in a gym."). **Replace with `fitness-1.jpg`** (Indian woman, dark gym, no third-party brand marks) as soon as male fitness takes the Fitness vertical, and change alt to `"Athlete holding dumbbells in a dimly lit gym."` (Also removes the third-party gym mark.)
- **Flipkart:** `/work/flipkart` hero uses `CASES[2].image` = `/images/site/collab-1.jpg` (two women in ethnic wear at golden hour — wedding/festive read, not live commerce). **Replace the Flipkart case hero** with either a brand-cobalt typographic/graphic hero, the freed `collab-2.jpg` (phone-on-tripod filming; generic content-production, no real-person claim), or a real approved Flipkart live-commerce still. If `collab-2.jpg` is used, keep alt `"A phone mounted on a tripod recording a video."`
- **HyugaLife feature card (`work-section.tsx` Hyuga block, `vashu-hyugalife.jpg`):** the shirtless-back frame is the first thing under "100+ creators managed" with an "In the wild" chip. Consider switching the Work feature card (not the reel) to the clothed `hardik-hyugalife.jpg` still, or ask the client for another approved HyugaLife campaign still; if nothing else exists, keep but be aware of the brand-safety awkwardness. (Gender unchanged — both are men.)

### Fix 3 (P2) — Creators CTA: align copy with six verticals + de-risk the single female glam stock portrait
**Files/section:** `components/home/creators-cta.tsx`.
**Changes:**
1. **Copy bug:** both lists omit Consumer Tech — line 10 `PERKS` item `"Fitness, beauty, lifestyle, D2C & finance"` and the paragraph lines 33–35 `"…across fitness, beauty, lifestyle, D2C and finance."` Change both to include **Consumer Tech**: e.g. `"Fitness, beauty, lifestyle, D2C, finance & consumer tech"` and `"…across fitness, beauty, lifestyle, D2C, finance and consumer tech."` (The rest of the site, `VERTICALS`, `CATEGORIES`, JSON-LD and footer all promise six verticals; this section says five.)
2. **Image:** `creator-cta.jpg` is the only stock image whose model is explicitly noted in the manifest as non-Indian-tagged (Latina) and it crops a 3:2 landscape into 4:5 around a glam beauty portrait, reinforcing "creator = young woman, glam". **Once the pending gender-balance folder lands a male or mixed/duo creator photo, swap it in here** (portrait, creator-energy, not necessarily a re-used vertical tile). Immediate low-cost alternative: use a two-up composition or keep the ring-light image but make it clearly illustrative — do not present it as a named Conbray creator. Also change alt from `"A creator lit by a ring light, ready to film."` to a neutral `"Ring-light portrait representing creator production."` if kept.
3. Do not use `hero-2.jpg` here if it is already the Lifestyle vertical tile (same page, same face twice).

### Fix 4 (P2) — Services visuals: 3 women / 1 man, all solo stock portraits, weak image-to-service fit
**Files/section:** `components/home/services.tsx` → `SERVICE_MEDIA` (lines 10–31), panel chip "One team, start to finish" (line 82).
**Changes:**
- **`service-management.jpg`** (`tech-1`, man with camera, alt "A creator holding a camera, ready to shoot.") — duplicates Consumer Tech vertical once Fix 1 lands; when any new male/mixed asset arrives, swap this slot to it so `tech-1` is unique to Verticals.
- **`service-reporting.jpg`** (= `finance-1-alt`, woman at a creative desk with sticky notes, no screen/metrics) — weak fit for "Performance tracking"; if a male/mixed or analytics-coded asset is in the pending set, swap it here. Alt should note it is illustrative (`"Creator working at a desk with notes and a lamp."`).
- **`service-ambassador.jpg`** (= `creator-cta-alt`, woman in green/gold half-saree laughing on a phone) — reads as a personal/festive phone call, not a multi-month ambassador partnership, and adds to the "saree = Indian creator" repetition (5 of 13 stock photos). Consider swapping for one of the pending assets or a different freed image.
- **Chip wording:** the "One team, start to finish" badge sits over a stock model's face in every panel. Either keep it strictly as a caption on the Conbray service (current position, top-right) or reword to `"Managed end to end"` so it cannot be read as "this person is Conbray's team". If the preference is zero risk, add the global disclosure in Fix 6.

### Fix 5 (P2) — Reels rail & Hero deck: ordering, duplication and the shirtless-back opener
**Files/section:** `lib/content.ts` → `REELS` (lines 414–465), `HERO_MATCHES` (lines 478–519), `components/home/reels.tsx`, `components/home/hero.tsx`.
**Changes:**
- **Reorder `REELS`** so card 01 is **Rachana Bijlani × MuscleBlaze** (currently card 04; the only woman in the rail and a fully-clothed creator-with-product frame) instead of Vashu Jain's shirtless gym back. Suggested order: Rachana → Hardik → Dr. Abhinav Garg → Vashu → Lucky Flexx (or Rachana → Hardik → Vashu → Dr. Abhinav → Lucky). This is a zero-content-change fix that changes the first impression of the rail from "shirtless man" to a mixed, product-led lineup.
- **Add real creator reels when available:** the rail is 4M/1F and 5/5 health/fitness/wellness. If Conbray has any Beauty, Lifestyle, D2C, Finance or Consumer Tech creator reels (already posted or with usage rights), adding 1–2 — ideally including another woman creator — is the only authentic way to broaden it. Do not insert stock people into the Reels rail or Hero deck; those sections are labelled with real handles and Instagram links.
- **Hero deck:** front card already opens with Rachana (good). Keep `HERO_MATCHES` = real creators only; if a second real female-creator reel is licensed, swap it in for one of the three Hyuga/HK male matches (e.g. keep Rachana + Vashu + Hardik + new female reel). Note 4 of 5 reels are already in the deck; if new reels arrive, let the deck pull from the expanded set instead of duplicating 80% of the rail.

### Fix 6 (P2/P3) — Alt-text & disclosure hygiene (single global fix for "stock read as real creator")
**Files/section:** `lib/content.ts` (alt strings), `components/site-footer.tsx` (existing disclaimer line: *"Brand names belong to their respective owners and are used only to describe work we've done with them. No endorsement is implied."*).
**Changes:**
1. **Footer disclaimer:** append one sentence to that existing paragraph: *"Some photography is licensed stock used for illustration; people shown are models, not Conbray clients, creators or staff."* This is the lowest-cost, site-wide guard against a stock model being misread as an actual client/creator or as someone who endorses a brand (Pexels licence also prohibits implying endorsement).
2. **Remove "creator" claims from stock alts** in `lib/content.ts` (`VERTICALS` lines 330–376, `CASES` 126, 200). Suggested replacements:
   - `fitness-1`: `"Athlete holding dumbbells in a dimly lit gym."` (drop "training").
   - `beauty-1`: `"Beauty creator smiling while holding a lip liner, compact mirror on her lap."` (lip liner, not brushes).
   - `finance-1`: `"Finance professional in a cream tweed blazer, arms crossed, against a neutral studio backdrop."` (cream, not white; drop "creator").
   - `d2c-1`: `"Shopper in a magenta salwar kameez carrying a white bag through a sunlit market."` (not saree/shopping bags; drop "creator").
   - `wellness-1`: `"Woman in a floral saree holding a mug in a studio portrait."` (drop "A creator").
   - `fitness-2`: `"Athlete standing with a loaded trap bar in a commercial gym."` (if kept anywhere; better replaced per Fix 2).
   - Lifestyle/Consumer Tech alts per §5.3.
3. **Third-party marks inside stock photos** (manifest §3 notes Pexels does not license these): `beauty-1.jpg` has a legible **MARS "Edge of Desire"** lip-liner mark; `beauty-1-alt.jpg` (unused) shows **Miss Lary** tubes; `fitness-2.jpg` shows **Plus Fitness 24/7** gym signage; `d2c-1-alt.jpg` (unused) has a pulled-down face mask. Crop/retouch or avoid the unused ones; replacing `fitness-2.jpg` per Fix 2 removes the most legible one.

### Fix 7 (P3, longer-term) — Commission one India-forward creator shoot
All stock is third-party Pexels imagery; the repo has only 2 male-subject photos to draw on until the sourcing agent delivers `research/assets-sourced/gender-balance/`. A single commissioned shoot (e.g. 3 men + 3 women across Fitness, Beauty, Lifestyle, D2C, Finance, Consumer Tech, plus candid campaign/team scenes) would replace stock in Verticals, Services and CTA, and approved real campaign stills should replace stock on the Mosaic, Flipkart and MuscleBlaze case pages. `docs/DESIGN.md:62` already names this as the intent.

---

## 7. Status of the pending gender-balance sourcing

- Checked `research/assets-sourced/gender-balance/` at **2026-12-30 03:39 IST**: **folder does not exist**; `research/assets-sourced/` still contains exactly the original 18 files and no subdirectories. **Male fitness/finance/lifestyle candidates are still pending.**
- Until they arrive, the best achievable Verticals balance with existing assets is **4 women / 2 men** (`hero-2.jpg` → Lifestyle, `tech-1.jpg` → Consumer Tech). Once **any one** strong male fitness *or* finance (or D2C/lifestyle) asset lands, the grid reaches **3 / 3** using the mapping in §5.2 (keep the woman in Fitness or Finance respectively so both halves of the grid contain both genders).
- Needed from the sourcing agent for the Fitness slot specifically: an Indian man in a real gym/training/nutrition context, portrait or square-croppable with headroom (tile crop ≈ 1.1:1 desktop), no legible third-party gym/supplement brand marks, no shirtless/awkward framing, and documented Pexels source URL + photographer + licence for `research/assets-manifest.md`.

---

## 8. Quick reference — what NOT to change

- **Testimonial (`hyugalife-testimonial-poster.jpg`)**: real HyugaLife client (Gaurav Ojha, per content audit); authentic, leave as-is (only add name/role when client approves, per existing content-audit items).
- **Reels / Hero creator identities & links**: real handles and Instagram URLs; do not replace with stock. Only reorder and expand with real, licensed reels.
- **Verticals layout keys** (`components/home/verticals.tsx` `TILE_LAYOUT`, `TITLE_SIZES`) and case slugs: no changes needed — this is an image/alt/position + copy fix.
- **No code was edited during this audit**; only this file was written.
