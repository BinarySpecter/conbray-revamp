# Conbray — Gender-Balance Photo Set & Manifest

**Prepared:** 2026-12-30  
**Scope:** 7 newly sourced, India-forward editorial photos to rebalance the six-verticals grid, saved in [`research/assets-sourced/gender-balance/`](assets-sourced/gender-balance/)  
**Source:** Pexels (free commercial use under the Pexels License). Pexels search/photo pages were Cloudflare-blocked (HTTP 403) from this environment, so candidates were sourced through Pexels' own web search API and every file was downloaded directly from the Pexels image CDN at `?auto=compress&cs=tinysrgb&w=1200&q=85`. All metadata below (photographer, location, original dimensions, tags, licence) comes from the Pexels records for each photo ID, and every candidate was visually inspected before selection.

---

## 1. Why this set exists / art direction

The six-verticals grid currently reads as female-only (or nearly so). These seven files add Indian male and mixed-gender creator frames in the same warm, editorial, India-forward visual language as the existing set:

- **Contemporary India-forward casting and places** — Prayagraj, Chandigarh, New Delhi/Bangalore, Surat, a Himalayan roadside, a warm wood café. No "saree = Indian creator" shorthand; only one frame uses traditional clothing, and it is mixed with contemporary streetwear.
- **Warm editorial colour blocking that sits beside Conbray's cream `#efebda` / orange `#f14c2f` / charcoal `#393636`** — mustard + dark teal + olive (`male-fitness-1`), red + black + warm bokeh (`male-fitness-2`), camel + coral + lime chair (`male-finance-1`), dark teal + pale screen + red/green chart (`male-finance-2`), teal sweater + warm wood (`male-lifestyle-1`), amber sunlight + deep shadow (`male-d2c-1`), orange kurta/hoodie + plaid + grey mountains (`mixed-creators-1`).
- **Real creator energy, not corporate handshake stock** — gym action, founder at work on a phone, a trader at a chart screen, a café portrait, a fragrance/product creator in golden light, and a mixed crew filming on location. No handshakes, no generic suit line-ups, no AI imagery.
- **Logo-aware** — the primary seven avoid legible third-party brand marks (one finance frame has small trading-UI text on a screen, noted below). Brand-labelled alternates are listed only as runner-ups with caveats.

---

## 2. Master manifest

All files are in `research/assets-sourced/gender-balance/`. "Downloaded px" is the actual file in this repo; "Original px" is the Pexels full-resolution size. Object-position values assume CSS `object-fit: cover` percentage semantics, and 4:5 crops were simulated with Pillow and visually checked.

| File | Recommended vertical(s) | Source page URL | Photographer (Pexels profile) | Visual description | Downloaded px | Original px | Size | Object-position hint | Licence note |
|---|---|---|---|---|---|---|---|---|---|
| `male-fitness-1.jpg` | **Fitness & Nutrition** (landscape / wide card; also MuscleBlaze work card or service panel) | [pexels.com/photo/…-17559311](https://www.pexels.com/photo/man-in-tank-top-practicing-at-gym-17559311/) | Mohammad Ubaid, Prayagraj, Uttar Pradesh, India ([@mohammad-ubaid-584981963](https://www.pexels.com/@mohammad-ubaid-584981963)) | Fit young Indian man with dark hair and short beard, side profile, in a mustard-yellow racerback tank and olive cargo trousers doing a triceps rope pushdown on a cable machine in a dark teal-toned gym; dumbbell rack and numbered weight stack behind. Shirtless-free, moody editorial gym light. | 1200 × 800 (landscape 3:2) | 5574 × 3716 | 102 KB | Full landscape: `50% 40%`. 4:5 / 3:4: `38% 40%`. Square: `40% 40%`. | Pexels License. Tiny unreadable equipment badge at top-right is cropped out in narrower crops. Pexels tags do not say "Indian"; India read comes from the Prayagraj-based photographer and South Asian subject. |
| `male-fitness-2.jpg` | **Fitness & Nutrition** (primary for the big portrait/square hero tile) | [pexels.com/photo/…-13278075](https://www.pexels.com/photo/man-working-out-13278075/) | AMAN DEEP, Chandigarh, India ([@amann](https://www.pexels.com/@amann)) | Focused young Indian man with dark hair and stubble in a black crew-neck tee, leaning over a bright red preacher-curl bench and curling a loaded dumbbell with his right arm; intense downward gaze, warm blurred gym with bokeh people and equipment behind. | 1200 × 1797 (portrait 2:3) | 2832 × 4240 | 222 KB | 4:5: `50% 28%`. Square / 1.1:1: `50% 25%`. 3:4: `50% 25%`. Keep y between 20–35%. | Pexels License. Pexels tags: `india`, `indian gym`, `south asian man`. Tiny embossed lettering on dumbbell end-cap at bottom-right falls outside 4:5/square crops. |
| `male-finance-1.jpg` | **Finance** (primary warm founder-at-work landscape; also works for Services "Performance tracking" panel) | [pexels.com/photo/…-39459406](https://www.pexels.com/photo/professional-man-smiling-at-phone-in-office-39459406/) | Anil Sharma, Bangalore, Karnataka, India ([@shootsaga](https://www.pexels.com/@shootsaga)) | Confident Indian man with voluminous curly hair, beard and clear glasses, in a camel/tan blazer over a white shirt, seated in a lime-green mesh office chair, smiling down at a smartphone in both hands; open silver laptop on the desk to the right, bright modern office with whiteboard, coral-orange table frame and warm window light. | 1200 × 800 (landscape 3:2) | 4608 × 3072 | 99 KB | Full landscape: `center 42%`. 4:5 / portrait: `36% 42%`. Square: `38% 40%`. | Pexels License. Laptop lid has a generic black-and-white sticker (no readable brand); tighter crops remove it. Whiteboard scribbles are out of focus. No third-party marks. |
| `male-finance-2.jpg` | **Finance** (fintech / trading / analytics alternative, landscape card; also Services "Performance tracking" panel) | [pexels.com/photo/…-32228271](https://www.pexels.com/photo/young-professional-analyzing-stock-market-data-32228271/) | Kaushal Moradiya, Surat, Gujarat, India ([@mkvisuals](https://www.pexels.com/@mkvisuals)) | Young Indian man in a light sage/cream button-down shirt on the left in three-quarter profile, pointing his right index finger at a large bright monitor showing a technical-analysis candlestick chart (red/green candles, green trend lines) against a dark teal-black background; focused expression. Fintech/trader energy. | 1200 × 900 (landscape 4:3) | 4032 × 3024 | 138 KB | Full landscape: `center 40%`. 4:5 / 3:4: `40% 35%` (face + pointing hand + chart). Square: `38% 35%`. Keep x ≥ 25% for portrait crops so the pointing hand stays in frame. | Pexels License. **Third-party UI text on screen**: small `BINANCE`, `BTCUSD`, `Trading Panel`, `Pine Editor` labels at top-left/bottom of monitor (not licensed by Pexels). Crop or retouch if a strict logo-free frame is needed. Partial `ADAP…` wall lettering behind head is barely visible. |
| `male-lifestyle-1.jpg` | **Lifestyle** (café / everyday creator alternative to `hero-2.jpg`; also fine for D2C or creator CTA) | [pexels.com/photo/…-1854932](https://www.pexels.com/photo/selective-focus-photography-of-man-having-a-drink-1854932/) | Balljinder Singh, India ([@balljinder-singh-666149](https://www.pexels.com/@balljinder-singh-666149)) | Stylish young Indian man with swept-back dark hair and a curled handlebar moustache, deep teal turtleneck and light grey trousers, seated at a wooden café table holding a green-patterned paper coffee cup and looking off-camera left; warm wood-panelled café interior with soft blurred background figures and ceiling downlights. Warm/teal cinematic palette. | 1200 × 1800 (portrait 2:3) | 4000 × 6000 | 164 KB | 4:5: `50% 32%`. Square / 1.1:1: `50% 30%`. 3:4: `50% 30%`. | Pexels License. Pexels tags include `india`. Paper cup has a green argyle-and-stars motif (no readable wordmark). Blurred background bystanders only. |
| `male-d2c-1.jpg` | **D2C** (primary male creator-with-product; also Beauty/grooming alt) | [pexels.com/photo/…-13039123](https://www.pexels.com/photo/close-up-shot-of-a-man-holding-a-perfume-bottle-13039123/) | DEBRAJ ROY ([@debraj-roy-282189167](https://www.pexels.com/@debraj-roy-282189167)) | Editorial close-up of a young South Asian man with tousled dark hair and light stubble in a charcoal waffle-knit crewneck, holding a small faceted clear-glass perfume flacon up into a shaft of golden sunlight with his left hand; eyes gently closed, head tilted slightly back, sunlit mist/sparkle in the dark background, out-of-focus dark green leaf shadow in the bottom-left foreground. Unbranded bottle, amber light + deep shadow, fragrance-campaign product-creator feel. | 1200 × 1801 (portrait 2:3) | 3517 × 5277 | 249 KB | 4:5: `55% 35%`. Square / 1.1:1: `55% 33%`. 3:4: `55% 35%`. Keeps face + hand/bottle in the left third. | Pexels License. **Unbranded bottle — no visible third-party label or mark** (preferred over runner-up `13039122`, which shows a legible "COTTON CLUB PARIS" label). Pexels metadata tags `south asian` and `warm tones` but does not name a shoot location; photographed by India-based Debraj Roy. |
| `mixed-creators-1.jpg` | **D2C / Lifestyle / mixed-creator collab**; ideal for the **Services panel** (replaces `tech-1.jpg` there) or **Creators CTA** | [pexels.com/photo/…-37879985](https://www.pexels.com/photo/group-of-young-photographers-outdoors-37879985/) | Harsh Kukadiya, Surat, Gujarat, India ([@harsh-kukadiya-244412142](https://www.pexels.com/@harsh-kukadiya-244412142)) | Candid documentary frame of a mixed-gender group of young Indian creators on a Himalayan roadside with bare trees and grey mountain slopes behind. Left: woman in a bright orange embroidered kurta with navy waist bag shooting on a DSLR. Centre: woman in black cut-out top and woman in navy hoodie and glasses filming with smartphones, bearded man in white tee between them. Right: man in yellow-blue plaid shirt, arms crossed, watching; person in orange hoodie seen from behind in right foreground. Overcast natural light. | 1200 × 800 (landscape 3:2) | 7008 × 4672 | 153 KB | Full landscape: `center 45%`. Square / 1.1:1: `40% 45%`. 4:5 / 3:4 portrait: `40% 45%` (keeps DSLR shooter + filming trio + plaid-shirt man at right edge). Keep x ≥ 35% for portrait crops. | Pexels License. No legible third-party brands (generic DSLR and smartphones). Mixed group: 3 women and 2 men clearly visible + a foreground figure in an orange hoodie seen from behind (plus a partial head at the far right edge). |

**Total:** 7 JPEGs, 1,128 KB (~1.10 MiB). All open cleanly in Pillow, RGB, long edge 1200–1801 px, file sizes 99–249 KB (within the ideal 80–450 KB range; `male-finance-1.jpg` is 99 KB, just under 100 KB, with a 1200 × 800 frame).

---

## 3. Per-file detail: exact description, crop check & suggested alt

### 3.1 `male-fitness-1.jpg` — 17559311
- **Exact visual:** A fit young Indian man with thick dark hair and a short beard, seen in left-facing side profile, wearing a mustard-yellow racerback tank top and olive-green cargo trousers. He is bent slightly forward performing a triceps rope pushdown on a cable machine; the black rope attachment and weight stack are in front of him. The gym behind is dark and teal-graded with a dumbbell rack, a white/grey machine frame and numbered weight plates on the right. His left arm and shoulder are sharply lit; the mood is focused and strong. No face-to-camera, no shirtless.
- **Crop check:** 4:5 at `38% 40%` (simulated) frames his yellow tank, head, working arm and rope cleanly, cutting most of the right-hand machine. Landscape card at `50% 40%` keeps the whole movement.
- **Suggested alt:** `"Male fitness creator in a yellow tank top doing a triceps rope pushdown on a cable machine in a dark gym."`

### 3.2 `male-fitness-2.jpg` — 13278075
- **Exact visual:** A focused young Indian man with dark hair and light stubble in a black crew-neck tee leans over a vivid red preacher-curl bench, gripping a loaded black dumbbell with his right hand mid-curl. He looks down at the weight with a serious, concentrated expression. The red bench forms a strong diagonal across the middle of the frame; the background is a warm-lit gym with blurred people and equipment in bokeh. The strongest "athlete in action" portrait in the set.
- **Crop check:** 4:5 at `50% 30%` (simulated) gives a tight editorial crop: face top-centre, red bench across the lower middle, forearm and dumbbell entering bottom-right. Square/1.1:1 at `50% 25%` (current app position) keeps the hairline with a little headroom and the full bench line.
- **Suggested alt:** `"Focused athlete doing a preacher curl with a dumbbell on a red bench in a gym."`

### 3.3 `male-finance-1.jpg` — 39459406
- **Exact visual:** A confident Indian man with voluminous curly black hair, a full beard and thin metal-frame glasses, wearing a camel/tan blazer over an open-collar white shirt, sits in a lime-green mesh office chair. He smiles warmly while looking down at a smartphone held in both hands. An open silver laptop sits on the desk to the right (with a small generic black-and-white sticker on its lid); behind him are a glass office partition, a whiteboard with soft-focus writing, a coral-red table frame and warm daylight. Modern founder / operator energy rather than a stiff suit portrait.
- **Crop check:** 4:5 at `36% 42%` (simulated) centres his face and blazer, keeps the phone in frame and crops the laptop sticker out. Full 3:2 landscape at `center 42%` works as-is for a ~1.5:1 finance tile.
- **Suggested alt:** `"Finance founder in a tan blazer smiling at his smartphone beside a laptop in a bright modern office."`

### 3.4 `male-finance-2.jpg` — 32228271
- **Exact visual:** A young Indian man with neatly combed dark hair and a light moustache, wearing a pale sage/cream button-down shirt, stands on the left in profile, looking at a large bright display and pointing at the chart with his right index finger. The monitor shows a technical-analysis candlestick chart with red and green candles and green trend lines on a white/pale background. The left wall is dark teal-black with partial lettering behind his head. The hand and chart make the finance/fintech intent unmistakable.
- **Crop check:** 4:5 at `40% 35%` (simulated) keeps his face in the upper-left and the pointing hand reaching into the chart on the right; `25% 40%` is an alternative focused more on his profile with less chart. Landscape 4:3 at `center 40%` works as-is; `center 30%` trims the bottom UI bar.
- **Suggested alt:** `"Young finance creator pointing at a candlestick chart on a large screen in a dark office."`

### 3.5 `male-lifestyle-1.jpg` — 1854932
- **Exact visual:** A stylish young Indian man with thick swept-back black hair and a curled handlebar moustache, wearing a deep teal turtleneck sweater and light grey trousers, sits at a wooden café table with one arm resting on it and a green argyle-patterned paper coffee cup in his hand. He looks thoughtfully off-camera to the left. The background is a warm wood-panelled café with blurred seated figures and round ceiling downlights. Cinematic warm/teal palette, strong eye-line and negative space at the top.
- **Crop check:** 4:5 at `50% 32%` (simulated) keeps his face, cup and table edge with headroom. Square/1.1:1 at `50% 30%` is equally clean. Good candidate to pair with the existing `lifestyle-1.jpg` (woman with coffee) as a two-up if ever needed — though avoid placing both in adjacent tiles.
- **Suggested alt:** `"Stylish man in a teal turtleneck holding a coffee cup at a warm wood café table."`

### 3.6 `male-d2c-1.jpg` — 13039123
- **Exact visual:** An editorial close-up of a young South Asian man with tousled dark hair and light stubble in a charcoal waffle-knit crewneck sweater. He holds a small faceted clear-glass perfume flacon up into a beam of golden sunlight with his left hand (left side of frame), eyes gently closed and face tilted up toward the light. Fine sunlit mist/sparkle drifts in the dark brown-black background; a blurred dark-green leaf shape partly veils the bottom-left foreground. The bottle has no visible label or branding. Reads as a male fragrance/grooming product creator in warm golden-hour light.
- **Crop check:** 4:5 at `55% 35%` (simulated) keeps his face top-right and the bottle/hand at the left edge with the dark leafy shadow anchoring the bottom-left. Square/1.1:1 at `55% 33%` works too. Avoid crop centres left of 35% (cuts the bottle) or right of 65% (bottle overlaps the face awkwardly).
- **Suggested alt:** `"Male grooming creator holding an unbranded glass perfume bottle into warm golden sunlight."`

### 3.7 `mixed-creators-1.jpg` — 37879985
- **Exact visual:** A candid, documentary-style frame of six or seven young Indian creators on a mountain roadside (bare trees, grey-brown Himalayan slopes and an overcast sky behind). On the left, a woman in a bright orange embroidered kurta with a navy crossbody bag holds a DSLR to her eye, photographing or filming. At centre, a woman in a black cut-out top films with a pink-cased smartphone, a woman in a navy hoodie and glasses films with a second phone, and a bearded man in a white tee stands between them; on the right, a man in a yellow-and-blue plaid shirt stands with arms crossed, watching, while a person in an orange hoodie is seen from behind in the right foreground (with a partial extra head at the far-right edge). Natural daylight, authentic "creator crew on location" energy with orange accents that match the Conbray palette.
- **Crop check:** Landscape 3:2 at `center 45%` shows the whole crew. 4:5 at `40% 45%` (simulated) keeps the DSLR shooter, the three central filming creators and the plaid-shirt man at the right edge; `48% 45%` tightens onto the centre trio but clips the DSLR. Square/1.1:1 at `40% 45%` also works.
- **Suggested alt:** `"Mixed group of young Indian creators filming and photographing on a mountain roadside."`

---

## 4. Recommended use in the six-verticals grid (with `hero-2.jpg` and `tech-1.jpg`)

Tile shapes in the current `components/home/verticals.tsx`: Fitness is the big ~1.1:1 desktop tile (square-ish full-width on mobile); Beauty is a tall ~9:16 portrait; Lifestyle and D2C are ~1.15:1 near-square cards; Finance is a ~1.5:1 landscape card; Consumer Tech is a wide ~3:1 landscape card. Object-position values below are tuned for those crops.

| # | Vertical | Best pick | Who | Alternate / notes |
|---|---|---|---|---|
| 01 | **Fitness & Nutrition** | **`gender-balance/male-fitness-2.jpg`** (new, portrait, `50% 25%`) | M | `male-fitness-1.jpg` (new, landscape, `50% 40%`) is the wide-card / MuscleBlaze case-card option. Both are shirtless-free, colour-rich and action-led. Existing `fitness-1.jpg` (F, dark gym) can move to the MuscleBlaze card / case hero. |
| 02 | **Beauty** | **Keep `beauty-1.jpg`** (portrait, `50% 25%`) | F | No token swap needed; keep a woman credibly leading Beauty. `beauty-1-alt.jpg` is the alternate. |
| 03 | **Lifestyle** | **`assets-sourced/hero-2.jpg`** (existing unused, portrait 1200 × 1800, `50% 22%`) | M | New `male-lifestyle-1.jpg` (café, `50% 30%`) is the everyday-lifestyle alternative if you prefer a less festive, warmer café read or want to save `hero-2.jpg` for another slot. Use only one of the two in the grid. |
| 04 | **D2C** | **`gender-balance/male-d2c-1.jpg`** (new, portrait 2:3, `55% 33%`) — male creator with product | M | To keep more women in commerce, keep existing `d2c-1.jpg` (F shopper) and use `male-d2c-1.jpg` in a Services/Work slot; or use **`mixed-creators-1.jpg`** (mixed group, `40% 45%`) here for a mixed-gender D2C read. |
| 05 | **Finance** | **`gender-balance/male-finance-1.jpg`** (new, landscape, `center 42%`) — warm founder at desk with phone + laptop | M | **`male-finance-2.jpg`** (new, landscape, `center 40%`) is the distinct fintech/trading-chart option (note small screen UI text). If you want to keep a woman in Finance, keep `finance-1.jpg` / `finance-1-alt.jpg` in the grid and use `male-finance-1.jpg` in the Services "Performance tracking" panel. |
| 06 | **Consumer Tech** | **`assets-sourced/tech-1.jpg`** (existing, portrait 1000 × 1500, `50% 16%` for the wide ~3:1 tile; `50% 25%` for tighter crops) | M | Move `tech-1.jpg` from the Services panel into Consumer Tech. Replace it in the Services panel with **`mixed-creators-1.jpg`** (mixed crew filming on location) — or `male-finance-1.jpg` — so the same face does not appear in two consecutive sections. `mixed-creators-1.jpg` is also a strong Creators CTA / collab visual. |

**Balanced example mappings**

- **3 men / 2 women / 1 mixed (recommended):** Fitness `male-fitness-2.jpg` (M), Beauty `beauty-1.jpg` (F), Lifestyle `hero-2.jpg` (M), D2C `mixed-creators-1.jpg` (mixed), Finance `male-finance-1.jpg` or keep `finance-1.jpg` (M/F), Consumer Tech `tech-1.jpg` (M). Services panel: `mixed-creators-1.jpg` (if not in D2C), `male-d2c-1.jpg`, `male-finance-2.jpg`.
- **4 men / 2 women:** Fitness `male-fitness-2.jpg` (M), Beauty `beauty-1.jpg` (F), Lifestyle `hero-2.jpg` (M), D2C `male-d2c-1.jpg` (M), Finance `finance-1.jpg` (F, kept), Consumer Tech `tech-1.jpg` (M); `mixed-creators-1.jpg` goes to the Services panel that `tech-1.jpg` vacated.
- Whichever mapping is chosen, avoid showing `tech-1.jpg` in both Services and Consumer Tech, and avoid showing `hero-2.jpg` in both Lifestyle and Creators CTA.

---

## 5. Researched runner-ups (viewed and verified, not downloaded)

These are strong alternates that were viewed and metadata-checked but not saved into `gender-balance/`, to keep the set at seven files. They can be downloaded with the Pexels CDN pattern `https://images.pexels.com/photos/<ID>/pexels-photo-<ID>.jpeg?auto=compress&cs=tinysrgb&w=1200&q=85` or via their page URL.

| Pexels ID | Section | Photographer | Original px | Pexels page | Why shortlisted / why runner-up |
|---|---|---|---|---|---|
| 2105493 | Fitness | Kuldeep Singhania | 3200 × 4000 | [link](https://www.pexels.com/photo/man-holding-black-dumbbells-2105493/) | Clean full-body gym portrait: black tee, white cap, neon-green trainers, holding two dumbbells against a teal wall and equipment. Very editorial; slightly static, so third behind `17559311` / `13278075`. |
| 23158705 | Fitness | Prithiv Raj | 2640 × 3520 | [link](https://www.pexels.com/photo/a-man-working-out-in-a-gym-23158705/) | Man in pale tee and camo trousers doing a bicep curl in an industrial gym with warm window light; 3:4 portrait. Good alt if you need a full-body standing fitness frame. |
| 10795063 | Fitness | vansh mehta | 3888 × 2592 | [link](https://www.pexels.com/photo/a-man-doing-push-ups-10795063/) | Muscular South Asian man doing push-ups outdoors in warm greenery; cinematic landscape. Shirtless, so less safe for a general brand grid. |
| 35964702 | Finance | Amirul Islam | 4000 × 5328 | [link](https://www.pexels.com/photo/contemplative-businessman-at-a-desk-indoors-35964702/) | Studio founder portrait: man in white shirt seated at desk, hand to chin, phone + laptop, deep black backdrop. Excellent confident-founder alt with zero third-party marks; portrait only. |
| 37556617 | Finance | Amirul Islam | 4000 × 6000 | [link](https://www.pexels.com/photo/portrait-of-a-young-south-asian-businessman-37556617/) | Thoughtful young South Asian businessman in a dark modern office, navy sweater over white shirt, hands clasped, laptop nearby. Strong moody founder portrait. |
| 39459421 | Finance | Anil Sharma | 4672 × 7008 | [link](https://www.pexels.com/photo/young-professional-checking-smartphone-in-office-39459421/) | Portrait outtake from the `male-finance-1.jpg` shoot: tan blazer, glasses, focused on phone, no laptop/sticker in frame. Good vertical-only alternative. |
| 38947237 | Lifestyle | Jibin Yesudasan | 3000 × 4000 | [link](https://www.pexels.com/photo/casual-urban-fashion-in-front-of-arched-window-38947237/) | Minimal editorial colour-block: man in white shirt and black trousers beside a terracotta-red arched window on a white wall (Kerala). Very on-brand palette; subject is small in a 3:4 frame. |
| 13725271 | Lifestyle | Balljinder Singh | 2535 × 3802 | [link](https://www.pexels.com/photo/man-wearing-sunglasses-drinking-coffee-in-an-outdoor-cafe-13725271/) | Man in sunglasses and a blue shirt leaning on a wooden café table with a cold coffee, colourful café interior. Stylish and warm; slightly busier composition than `male-lifestyle-1.jpg`. |
| 4698175 | Lifestyle | AMBADY KOLAZHIKKARAN | 5369 × 2956 | [link](https://www.pexels.com/photo/portrait-of-a-man-wearing-a-hat-4698175/) | Wide landscape of a man in glasses, hat and patterned shirt lounging in a leather booth against a brick wall with hanging lamps. Great moody editorial café frame if a landscape lifestyle crop is needed. |
| 13039122 | D2C | DEBRAJ ROY | 3712 × 5568 | [link](https://www.pexels.com/photo/close-up-shot-of-a-man-holding-a-perfume-bottle-13039122/) | Same shoot as `male-d2c-1.jpg`, direct eye contact while holding an amber perfume bottle in golden light. **Caveat:** bottle label reads "COTTON CLUB PARIS" / "EAU DE TOILETTE POUR HOMME" — third-party trademark not licensed by Pexels; retouch/crop if used. |
| 38957356 | D2C | Harsh Kukadiya | 3355 × 5032 | [link](https://www.pexels.com/photo/stylish-man-holding-perfume-bottle-outdoors-38957356/) | Man in cream linen shirt holding a black perfume bottle outdoors, face cropped above the nose. **Caveat:** bottle label reads "ORCHID TOMO". |
| 16498505 | D2C | Soubhagya Maharana | 6000 × 4000 | [link](https://www.pexels.com/photo/smiling-man-posing-in-clothes-store-16498505/) | Landscape: smiling man in a peach shirt browsing a colourful clothes/sunglasses store in Katra (Jammu & Kashmir), mannequins and bright fabrics behind. Great no-logo retail/shopping D2C option. |
| 41144116 | D2C | Ekam Juneja | 7558 × 5039 | [link](https://www.pexels.com/photo/small-shop-in-bustling-street-market-41144116/) | Landscape documentary frame: man seated inside a small street-market shop surrounded by stocked goods and bags. Real small-retail / shop-owner energy. |
| 29679403 | D2C | Nishant Aneja | 5231 × 3840 | [link](https://www.pexels.com/photo/colorful-fabric-display-in-vibrant-market-stall-29679403/) | Man standing in a vivid, multi-colour fabric store in Chandigarh. Strong Indian retail colour; visible Puma wordmark on his sweatshirt, so minor brand caveat. |
| 8489773 | Mixed creators | Thirdman | 6720 × 4480 | [link](https://www.pexels.com/photo/a-man-taking-a-picture-of-a-woman-with-his-smartphone-8489773/) | Bold teal-and-yellow studio-style frame: man in yellow kurta photographing a smiling woman in traditional attire on a smartphone. Very on-brand colour; more staged/posed than `mixed-creators-1.jpg`, and photographer is based in Brest, Belarus. |
| 8489759 | Mixed creators | Thirdman | 6521 × 4347 | [link](https://www.pexels.com/photo/man-taking-a-photo-of-woman-carrying-a-stainless-steel-plate-8489759/) | Same shoot, wider two-person composition with both faces visible. Same staged-shoot caveat. |

---

## 6. Licensing note (Pexels)

All 7 files are published on Pexels under the **Pexels License** (Pexels metadata `license: Pexels` on every photo record).

- **Free to use** for commercial and non-commercial purposes — websites, ads, social, marketing and modified creative.
- **Attribution is not required** (credit to photographer/Pexels is appreciated, optional).
- **Modification allowed** — crop, colour-grade, overlay text, retouch.
- **Not allowed:** selling unaltered copies (prints, posters, stock/wallpaper); redistributing or selling the photos on other stock/wallpaper platforms; depicting identifiable people in a bad light or offensive way; implying endorsement of a product by the people or brands shown; using the image as part of a trade-mark, logo, business name or service mark.
- **Third-party marks inside photos are not licensed by Pexels.** Primary seven: `male-finance-2.jpg` contains small trading-platform UI labels on the monitor (BINANCE / BTCUSD / Trading Panel / Pine Editor); `male-fitness-1.jpg` has a tiny unreadable equipment badge at top right and numbered weight plates; `male-finance-1.jpg` has a generic non-branded laptop sticker; `male-lifestyle-1.jpg` has a patterned paper cup with no readable wordmark; `male-fitness-2.jpg` has tiny debossed lettering on the dumbbell end-cap. `male-d2c-1.jpg` and `mixed-creators-1.jpg` show no legible third-party marks. Crop/retouch if a strict logo-free frame is needed.
- **People are illustrative, not Conbray creators/clients/employees.** Do not caption these stock subjects as named Conbray creators or imply they endorse Conbray or any client brand; keep alt text descriptive and neutral.

Suggested optional credit line: `Photos via Pexels — photographers: Mohammad Ubaid, AMAN DEEP, Anil Sharma, Kaushal Moradiya, Balljinder Singh, DEBRAJ ROY, Harsh Kukadiya.`

---

## 7. File integrity check

Verified with `file` (all `JPEG image data`) and Pillow `Image.open(...).load()` (all open cleanly, RGB):

| File | Format | Dimensions | Long edge | Size |
|---|---|---|---|---|
| `male-fitness-1.jpg` | JPEG | 1200 × 800 | 1200 | 102 KB |
| `male-fitness-2.jpg` | JPEG | 1200 × 1797 | 1797 | 222 KB |
| `male-finance-1.jpg` | JPEG | 1200 × 800 | 1200 | 99 KB |
| `male-finance-2.jpg` | JPEG | 1200 × 900 | 1200 | 138 KB |
| `male-lifestyle-1.jpg` | JPEG | 1200 × 1800 | 1800 | 164 KB |
| `male-d2c-1.jpg` | JPEG | 1200 × 1801 | 1801 | 249 KB |
| `mixed-creators-1.jpg` | JPEG | 1200 × 800 | 1200 | 153 KB |

**Total folder size:** 1,128 KB / 1.10 MiB for 7 files. All meet the brief: valid JPEG, 1000 px+ on the long edge, 99–249 KB each, printed/object-position hints checked with simulated crops.
