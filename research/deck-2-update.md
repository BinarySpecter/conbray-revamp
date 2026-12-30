# Conbray Deck (2) — extracted facts & site changes

**Source:** `research/deck-2/Conbray-Deck-2.pdf` (10 pages, 960×540 pt image slides; supplied by the client on 30 Dec 2026). Text was read page by page from the embedded slide images; PDF link annotations were also read with `pypdf`.

---

## 1. Slide-by-slide extraction

| Slide | Content on the deck | Incorporated on the site |
|---|---|---|
| 01 — Cover | **WE MAKE IT CLICK.** "Influencer marketing, built around the right creators." creators × brands · conbray.com | Hero subtext now reads "Influencer marketing, built around the right creators. 1,000+ vetted creators, campaigns run end to end." Footer tagline updated. |
| 02 — Good Company | "A few of the brands Conbray has worked with": HyugaLife, Gritzo, Flipkart, HealthKart, MuscleBlaze*, MyProtein, PURPLE, and more. Footnote: "*MuscleBlaze campaign delivered via a partner agency. Separate brand conversations: Amazon and The Whole Truth." | Brand wall expanded to 8 logo cards (also keeping Mosaic Wellness from the previous site): HyugaLife, Gritzo, Flipkart, HealthKart, MuscleBlaze, MyProtein, PURPLE, Mosaic Wellness. Footnote and separate brand conversations added under the wall. Old mix brands Alpino, Pintola, Rareism, Bear House and Brillare retained under "Also in the mix". |
| 03 — HyugaLife | "A long-term creator partnership built campaign by campaign." **500+ creators gone live.** **12+ months working together.** "Creator sourcing, campaign execution and ongoing programme management." | Replaced the old 100+ / six-month figures everywhere: proof band, Work feature card, `/work/hyugalife` metrics, story, facts, proof, pull-line and testimonial attribution. |
| 04 — Gritzo | "A regional campaign across Gujarat. Tight timeline, efficient delivery." **30+ creators live.** **₹0.20 cost per view.** **2 weeks to go live.** "Delivered on time. Now moving into larger campaigns with Gritzo." | New Gritzo case study added: featured Work card, full `/work/gritzo` page with a dedicated results graphic, sitemap entry, client message quote, and proof-band stat for Flipkart/HyugaLife etc. |
| 05 — Flipkart | LIVE COMMERCE. **100+ creators went live.** "We helped build their live creator programme, bringing creators onto the Flipkart app." "Creators went live on the Flipkart app through the programme." | Flipkart metrics, summary, Work cobalt card (now "100+ WENT LIVE."), case page facts/approach/proof and pull-line updated. Existing "ongoing, long-term, still hands-on" detail retained from the previous site. |
| 06 — Testimonials | "DON'T TAKE OUR WORD FOR IT — Directly from the people we work with." HyugaLife video review + Gritzo WhatsApp message: **"Nice work on taking the campaign live on time"** (11:17 PM, heart reaction). | Testimonial band lead updated; Gritzo client message added to the homepage/HyugaLife testimonial band and to the Work card and `/work/gritzo`. |
| 07 — Past work | "OUR PAST WORK — Real creator content from campaigns we have run. WATCH THE REELS" and five watch-reel links. Link annotations point to the same five Instagram reels already hosted on the site. | Reels rail already hosts and plays those same five reels. Section copy tightened to "Real creator content from campaigns we have run..." |
| 08 — Why Conbray? | "Here is what our team actually does differently." **The Right Creators:** "We have 1,000+ vetted creators. If your brief needs someone outside that network, we go and find them." **Deadlines Mean Deadlines:** "We run the approvals and posting schedules ourselves, so the campaign stays on track." **We Show Up:** "Your brief goes directly to the team running it. And yes, we work Sundays when the campaign needs us." | Why section rewritten with these exact three principles (plus "Why Conbray?" heading). Proof band adds **1,000+ Vetted creators**. Services and marquee copy updated. |
| 09 — Brief to Report | "One team owns the campaign from the first conversation to the final insights." Brief: "Tell us your goal, budget, audience and campaign timeline." Shortlist: "We match creators to the brief, including fresh outreach where needed." Execute: "We handle negotiation, content, approvals and scheduled go-live." Report: "We share spend, views, reach, engagement, CPM and what we recommend next." Footer lines: INFLUENCER CAMPAIGNS / CREATOR PROGRAMMES / LIVE COMMERCE. | Process lead, four steps and service-line strip updated. Services ledger updated: sourcing/matching (1,000+ vetted, fresh outreach), campaign management (negotiation, content, approvals, scheduled go-live), performance tracking (spend, views, reach, engagement, CPM, recommendations) and creator programmes. |
| 10 — Close | **ENOUGH TALK — SEND US YOUR NEXT BRIEF.** "Let us show you how we work." connect@conbray-net.com · +91 74280 64683 · conbray.com. Phone mockup: "CONBRAY CAMPAIGN DESK" — "Need creators for a launch." / "Vetted shortlist. We run the rest." / "Send it." / "Write a brief". | Contact heading changed to "Enough talk. Send us your next brief." with lead "Let us show you how we work..." and a Campaign Desk chat card in the contact rail. |

---

## 2. PDF link annotations

- Slide 1 → `https://conbray.com`
- Slide 6 → `https://drive.google.com/file/d/1PHeZCULVDzrQVajLHFxU_BvNYBbBj3LX/view`
- Slide 7 → the five Instagram reels: `Dbvvk-XCyKx`, `Dd32RKdyREJ`, `DZKCQaqJqJb`, `Daw4UEapNFK`, `DUVphIrDFtP` (identical to the five reels already hosted and playable on the site)
- Slide 10 → `mailto:connect@conbray-net.com`, `https://conbray.com`

---

## 3. Brand logo supplied separately

The client supplied the official full lockup (1600×1600 JPG, identical artwork to the original site's `logo.png`):

- Cream background `#EFEBDA`, charcoal wordmark, orange blocks behind `CO` and `AY`, orange tagline bar `creators X brands`.
- Used **as supplied** without redrawing or recolouring. Site paper token changed from `#F3EFE6` to `#EFEBDA` so the logo blends seamlessly.
- Exported for use without altering pixels: `public/images/brand/conbray-lockup.png` (empty padding trimmed) and `public/images/brand/conbray-logo.png` (full square).
- Used in header, footer (on a cream card against ink, since the cream background is part of the supplied logo), OG image and structured data.
- Favicons/apple touch icon now use the original Conbray C-block assets from the previous site.
- The previous custom typographic `[CO] NB R [AY]` wordmark and the giant footer "CONBRAY" typographic watermark were removed.

---

## 4. Superseded facts (deck is newer than the previous site)

| Topic | Previous site | Deck (now used) |
|---|---|---|
| HyugaLife creators | 100+ creators managed | **500+ creators gone live** |
| HyugaLife duration | Ongoing six-month partnership | **12+ months working together** |
| HyugaLife framing | Creator program built from the ground up | **Long-term creator partnership built campaign by campaign**; sourcing, campaign execution, ongoing programme management |
| Flipkart result | Live-commerce program, ongoing / long-term | Adds **100+ creators went live on the Flipkart app** and live creator programme scope |
| Network size | Not stated | **1,000+ vetted creators** |
| Why Conbray | Vetted, no layers, six verticals | **The right creators / Deadlines mean deadlines / We show up** |
| Report metrics | Reach, engagement, performance | **Spend, views, reach, engagement, CPM and recommendations** |
| Brands | 4 case logos + mix list | Adds **Gritzo, HealthKart, MyProtein, PURPLE** to worked-with logo wall; separate conversations **Amazon and The Whole Truth** |

Older details not contradicted by the deck remain: 50+ brands, six verticals, Mosaic Wellness GLP-1 campaign, MuscleBlaze 15+ micro-creators via partner agency, old mix brands, the five reels, HyugaLife testimonial and contact details.

---

## 5. Assets created from the deck

- `public/images/clients/gritzo.png` — square Gritzo logo from slide 2 for case chips/cards.
- `public/images/clients/{hyugalife,gritzo,flipkart,healthkart,muscleblaze,myprotein,purple,mosaic}-card.png` — 600×250 brand cards for the logo wall (clean crops from slide 2; Mosaic rebuilt from the existing Mosaic logo on the same cream card background).
- `public/images/work/gritzo-campaign.jpg` — 1600×700 results graphic for the Gritzo case hero, created from the deck's slide-4 facts and palette.
