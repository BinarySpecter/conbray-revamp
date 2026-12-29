# Conbray Copy Deck

**Concept:** "Culture, made to click." / "We make it click."
**Status:** Final copy, ready to build. Every factual claim traces to the source site; nothing is invented.
**Reviewed sources:** `research/original/index.html`, `research/original/privacy-policy.html`, `research/original/terms.html`, `research/original/script.js`, `research/original/sitemap.xml`, `research/ig-Dbvvk-XCyKx.txt`, `research/ig-Dd32RKdyREJ.txt`, `research/ig-DZKCQaqJqJb.txt`, `research/ig-Daw4UEapNFK.txt`, `research/ig-DUVphIrDFtP.txt`, plus the five reel screenshots in `research/screenshots/` and the five cropped stills in `research/reels-cropped/`.
**Cross-checked against:** `research/ux-motion-blueprint.md` (sibling document; conflicts and unverified placeholders are flagged in 0.5).

---

## 0. Ground rules

### 0.1 Locked values (use exactly)

| Item | Locked value | Notes |
|---|---|---|
| Canonical base URL | `https://conbray.com/` | Per brief. The source HTML's canonical, sitemap and JSON-LD point to `conbray-net.com` while the live site is served on `conbray.com`. Standardize on `conbray.com` and 301 the other domain. |
| Email | `connect@conbray-net.com` | Verified in source. Keep until the client confirms a `@conbray.com` mailbox exists. `mailto:connect@conbray-net.com` |
| Phone | `+91 74280 64683` | Link: `tel:+917428064683`. Schema format: `+91-7428064683` |
| Creator application | `https://docs.google.com/forms/d/e/1FAIpQLSfq8HsYBpY2YUfk9p4xqU7b6ypQ9HCW9Mvg6YhTkLIdfWzJKw/viewform?usp=header` | Opens in a new tab, `rel="noopener noreferrer"`. |
| Testimonial video | `https://drive.google.com/file/d/1PHeZCULVDzrQVajLHFxU_BvNYBbBj3LX/view` | Embed preview: `https://drive.google.com/file/d/1PHeZCULVDzrQVajLHFxU_BvNYBbBj3LX/preview` |
| Reels (in page order) | 01 `Dbvvk-XCyKx` · 02 `Dd32RKdyREJ` · 03 `DZKCQaqJqJb` · 04 `Daw4UEapNFK` · 05 `DUVphIrDFtP` | Public URLs: `https://www.instagram.com/reel/<id>/`. Embed: `https://www.instagram.com/reel/<id>/embed` |
| Budget bands | `Under ₹1 Lakh` · `₹1L–₹5L` · `₹5L–₹20L` · `₹20L+` | Brief's exact strings, no spaces around the en dash. |
| Category options | `Fitness & Nutrition` · `Lifestyle` · `Beauty` · `D2C` · `Finance` · `Consumer Tech` · `Something else` | Same seven options as the source form. |
| Legal pages | Privacy Policy and Terms of Use, both "Last updated: September 2026" | Carry the existing legal text over; update the date only if the policy text changes. |

### 0.2 Verified claims ledger

Only these facts may appear as claims. Source line numbers refer to `research/original/index.html` unless noted.

| Claim | Approved wording | Source |
|---|---|---|
| Who Conbray is | India-based influencer marketing agency connecting brands with vetted creators across fitness, beauty, lifestyle, D2C, finance and consumer tech | `index.html:7, 1072, 1110` |
| Scale | 50+ brands worked with | `index.html:7, 13, 1124-1125` |
| Categories | 6 verticals | `index.html:1128-1129, 1416-1459` |
| Model | No layers between brief and execution; brief goes straight to whoever is running the campaign | `index.html:1117, 1132-1133, 1387, 1400-1401` |
| Vetting | Every creator screened for audience quality (and content fit) before being pitched to a brand | `index.html:1118, 1394` |
| HyugaLife | Built creator program from the ground up: sourcing, vetting and managing a roster grown to 100+ creators over an ongoing six-month partnership. Referred Conbray to another brand. | `index.html:1171-1178` |
| HyugaLife video | Client testimonial video from the HyugaLife team on building their creator program with Conbray (no written transcript in source) | `index.html:1187-1202` |
| Mosaic Wellness | Ran a multi-creator influencer campaign for Mosaic Wellness's GLP-1 weight-loss line. Category where creator credibility and careful messaging matter more than reach alone. | `index.html:1214-1220` |
| Flipkart | Partnered to help build out Flipkart's live-commerce program. Ongoing, long-term collaboration, still hands-on today. | `index.html:1228-1234` |
| MuscleBlaze | Contributed to a MuscleBlaze campaign via a partner agency, running outreach and execution across a roster of 15+ micro-creators in the fitness space. | `index.html:1250-1256` |
| Also in the mix | HealthKart, Alpino, Pintola, Rareism, Bear House, Purple, Brillare, + more. Consults, one-off collabs and conversations still in motion. | `index.html:1266-1287` |
| Creator posts | Five Instagram posts "from campaigns we've run"; individual themes per `research/ig-*.txt` | `index.html:1289-1344` |
| Services | Creator sourcing & matching; campaign management; performance tracking; ambassador programs | `index.html:1357-1378` |
| Why Conbray | Vetted network not a directory; no account-layer telephone game; built for six verticals not all of them | `index.html:1389-1411` |
| Process | Brief, Shortlist, Execute, Report | `index.html:1471-1492` |
| Creators | Paid brand campaigns; long-term brand partnerships; no spam, no random DMs; no follower minimum obsession; five recruitment verticals: fitness, beauty, lifestyle, D2C, finance | `index.html:1497-1513` |
| Response time | "We reply within one business day." | `index.html:1580`; `script.js:35` |
| Privacy | Details used only to respond to the enquiry and keep a record; not sold, rented or shared for marketing; no cookies, tracking pixels or third-party analytics at this time | `privacy-policy.html:55-77` |
| Legal | Informational showcase; no payments; brand names belong to their owners and do not imply endorsement; governed by laws of India | `terms.html:55-79` |

### 0.3 Never claim, never imply

1. **No invented numbers.** Only these figures exist: 50+ brands, 6 verticals, 100+ creators (HyugaLife only), 6 months (HyugaLife partnership), 15+ micro-creators (MuscleBlaze), one business day (reply time). No reach, engagement, ROAS, sales, EMV, retention, "since" year or campaign counts beyond these.
2. **Scope the 100+.** Always tie 100+ to HyugaLife ("100+ creators managed for HyugaLife"). Never show it as total network size or "creators managed across campaigns".
3. **No fabricated quotes.** The only client asset is the HyugaLife video. No written quote exists in the source. Do not print a text quote until a line is transcribed from that video and HyugaLife approves it in writing. Editorial pull-lines are house lines and must never appear in quotation marks or with a client attribution.
4. **Keep the referral unnamed.** "Referred us to another brand" is verified. The brand's name is not in the source. Do not guess it.
5. **Keep the partner agency unnamed.** MuscleBlaze copy must always disclose "via a partner agency". Never state or imply Conbray was the lead agency.
6. **Do not name a partner agency, founder, team member, founding year or location city.** None are in the source.
7. **"Also in the mix" brands are not case-study clients.** HealthKart, Alpino, Pintola, Rareism, Bear House, Purple and Brillare are described in the source as "consults, one-off collabs, and conversations still in motion". Never label them retained clients, campaign clients or "worked with" in a way that flattens that distinction. The "+ more" tile stays if the wall is used.
8. **Do not tie the GLP-1 reel to Mosaic Wellness.** `ig-DZKCQaqJqJb` (Dr. Abhinav Garg, "Top GLP-1 Questions on Reddit") is a GLP-1 education post from `dr.abhi.nextgenmd` and `theabsolutescience`. Nothing in the post names Mosaic Wellness. Use it under "Creator collabs" or leave it unassigned unless Mosaic confirms it was part of their campaign.
9. **Do not attribute `ig-DUVphIrDFtP` to HealthKart.** The creator's post names `Hkvitals.com` and code `LUCKY10`. HealthKart is listed separately under "Also in the mix". Credit the post as "luckyflexx × HK Vitals (hkvitals.com)" only.
10. **Creator recruitment is five verticals, not six.** The source lists fitness, beauty, lifestyle, D2C and finance for creators. Do not add Consumer Tech unless Conbray confirms it recruits there too.
11. **No social links or `sameAs`.** No Conbray Instagram, LinkedIn or other profile URL appears in the source. Add none until the client supplies verified handles.
12. **No "coming soon".** Drop the source line about more case studies coming soon. Do not promise future pages or recaps.
13. **No new promises.** Do not add turnaround times ("30 min call", "shortlist in 48 hours"), "Monday to Friday", "monthly cadence", "single point of contact", "one person owns your account", payment terms, or creator reply windows. They are not in the source.
14. **No "since 2023".** The source has no founding year or "since" date. Do not publish one without client confirmation.
15. **No customer logos as endorsement.** If brand logos are shown, keep the Terms line: brand names belong to their respective owners and are referenced solely to describe work done with them; no endorsement implied.
16. **Analytics caveat.** The Privacy Policy says no cookies, tracking pixels or third-party analytics "at this time". If the rebuild adds Vercel Analytics or GA4, update the policy before launch.

### 0.4 Voice rules

- Confident, plain-spoken, sharp, culturally fluent. Write like a person who has run campaigns and has nothing to pad.
- Banned: `elevate`, `unlock`, `seamless`, `leverage`, `empower` (and all variants). Also avoid agency filler: game-changer, cutting-edge, next-level, world-class, best-in-class, tailored solutions, robust, holistic, dynamic, vibrant, unleash, supercharge, foster, harness, navigate the landscape, resonate, journey, storytelling, raise the bar, take it to the next level, at the end of the day.
- No em-dashes anywhere in site copy. Use a full stop, comma, colon or parentheses. (En dashes appear only in the three budget ranges.)
- No exclamation marks in brand copy. No rhetorical questions except the locked "Creator? We should talk."
- One idea per line. Prefer concrete nouns and verbs: creators, budget, brief, roster, shortlist, report, live commerce.
- Headlines are short declaratives. Subtext carries the facts.
- Uppercase is a display treatment (Anton). Strings below are written in sentence case; apply CSS/typographic uppercase at build.
- Editorial pull-lines are framed as house opinion. Never render them with quote marks or a person's name.

### 0.5 Reconciliation notes for sibling documents

`research/ux-motion-blueprint.md` and the in-progress `lib/content.ts` contain placeholder or inferred lines that conflict with the verified ledger. Replace them with the copy in this deck:

| Placeholder seen in sibling files | Why it fails | Use instead |
|---|---|---|
| "Since 2023, across 6 categories" | Founding year is not in the source | Proof cell 1: "50+ / Brands we've worked with / Including HyugaLife, Mosaic Wellness and Flipkart." |
| "100+ creators managed ... in HyugaLife's ongoing program alone" | "alone" implies unverified totals elsewhere | "100+ / Creators managed for HyugaLife / Ongoing six-month partnership" |
| "six months and counting", "the roster passed 100 creators" (beyond source) | Source says "ongoing six-month partnership" and "grown to 100+ creators" | Keep "ongoing six-month partnership" and "100+ creators managed" |
| Flipkart "wanted to build ... Not a one-off campaign, but a long-term capability"; "built the live-commerce program from the ground up" | Source says only "partnered with Flipkart to help build out their live-commerce program" | "Partnered with Flipkart to help build out its live-commerce program." |
| GLP-1 reel shown as a Mosaic campaign output | Reel does not name Mosaic | Show under creator collabs, or wait for Mosaic confirmation |
| Creator list adds "Consumer Tech" | Source lists five verticals for creators | Keep the five listed in section 8 |
| "Monthly cadence", "single point of contact", "one person owns your account", "Monday to Friday", "(Call: 30 min)", shortlist turnaround | Not in source | Omit, or mark "client to confirm" and do not publish |
| "A real person replying" (creator benefit) | Warm, but not a source claim | Use the four verified creator bullets in section 8 |
| Hero headline "Creators have the reach. Brands have the budget. We make it click." (12 words, subline 30 words) | Breaks the brief's limits (headline 7 words max, subtext 20 words max) | Use Hero Option A, B or C in section 2.2 |
| Budget option "Not sure yet"; Category forced required | Brief lists four bands; source form leaves budget, category and phone optional | Keep four bands and optional fields; see 9.2 for the required-Category variant |
| `/privacy-policy` route vs `/privacy` in brief | Two route names in flight | Pick one canonical URL; metadata in 13.1 works for either |
| "More case studies coming soon" (source) | Blueprint correctly removes it | Omit |

---

## 1. Brand one-liner, meta and OG

### 1.1 Brand one-liner

- **Primary one-liner (16 words):** "Conbray is an India-based influencer marketing agency. Vetted creators, six verticals, campaigns run end to end."
- **Boilerplate (for press, directories, schema):** "Conbray is an India-based influencer marketing agency connecting brands with vetted creators across fitness, beauty, lifestyle, D2C, finance and consumer tech. 50+ brands worked with."
- **Tagline:** "Culture, made to click."
- **Alt tagline / campaign sign-off:** "We make it click."
- **Brand descriptor line (original):** "Creators X Brands"

### 1.2 Homepage metadata

| Element | Final copy | Length | Limit |
|---|---|---|---|
| Meta title | `Conbray \| Influencer Marketing Agency in India` | 46 chars | 60 max |
| Meta description | `Conbray is an India-based influencer marketing agency. Vetted creators, six verticals, campaigns run end to end. 50+ brands. Reply in one business day.` | 151 chars | 155 max |

Table note: the pipe in the title is escaped as `\|` for Markdown only. The live `<title>` uses a single `|`: `Conbray | Influencer Marketing Agency in India`.

### 1.3 Open Graph and Twitter/X card

| Property | Final copy |
|---|---|
| `og:type` | `website` |
| `og:site_name` | `Conbray` |
| `og:locale` | `en_IN` |
| `og:url` | `https://conbray.com/` |
| `og:title` | `Conbray \| Culture, made to click.` (33 chars) |
| `og:description` | `An India-based influencer marketing agency. Vetted creators across six verticals, campaigns run end to end. 50+ brands. Reply in one business day.` (146 chars) |
| `og:image` | New 1200×630 asset with wordmark and "Culture, made to click." (Source asset was `https://conbray-net.com/images/og-image.jpg`; serve the new one from `https://conbray.com/`.) |
| `og:image:alt` | `Conbray wordmark with the line Culture, made to click.` |
| Text on the OG image (design) | Wordmark + **Culture, made to click.** + small line: `India-based influencer marketing agency. 50+ brands. Six verticals.` |
| `twitter:card` | `summary_large_image` |
| `twitter:title` | `Conbray \| Culture, made to click.` |
| `twitter:description` | Same as `og:description` |
| `twitter:image` | Same as `og:image` |
| `twitter:image:alt` | Same as `og:image:alt` |

**Note:** OG title carries the concept; meta title carries the search keyword. Keep both. Do not use "Creators have the reach. Brands have the budget." in metadata; it is 8 words and less searchable than the final strings.

---

## 2. Navigation and hero

### 2.1 Navigation copy

| Slot | Label | Destination |
|---|---|---|
| Desktop / mobile primary links | `Work` · `Services` · `Verticals` · `Process` · `Creators` · `Contact` | `/#work` · `/#services` · `/#verticals` · `/#process` · `/#creators` · `/#contact` |
| Nav CTA (desktop and mobile menu) | `Start a campaign` | `/#contact` |
| Mobile sticky bar | `Call` (tel link) + `Start a campaign` | `tel:+917428064683` / `/#contact` |
| Mobile menu contact block | `connect@conbray-net.com` · `+91 74280 64683` · `Replies within one business day` | mailto / tel |
| Header phone icon `aria-label` | `Call Conbray at +91 74280 64683` | `tel:+917428064683` |
| Menu toggle `aria-label` | `Open menu` / `Close menu` | n/a |
| Skip link | `Skip to content` | `#main` |
| Wordmark `aria-label` | `Conbray, creators X brands` | `/` |

Notes:
- If a `Collabs` link is added to the nav (section 11), swap it in for `Process` so the nav stays at six items; keep `Process` in the footer.
- `Call` and `Start a campaign` are the only two sticky-bar labels.
- CTA vocabulary mirrors `research/ux-motion-blueprint.md` §5.1: "Start a campaign", "Get a proposal", "See the work", "Read the full case", "Join as a creator", "Send brief".

### 2.2 Hero options

All three meet the brief: headline <= 7 words, subtext <= 20 words.

| Element | Option A (recommended) | Option B | Option C |
|---|---|---|---|
| Eyebrow | `Conbray · Creators X Brands` | `Conbray · Influencer marketing, India` | `Conbray · Culture, made to click.` |
| Headline | **Culture, made to click.** (4 words) | **We make it click.** (4 words) | **Creators. Brands. We make it click.** (6 words) |
| Subtext | An India-based influencer marketing agency. Vetted creators across six verticals. Campaigns run end to end, not just the intro email. (20 words) | Creators have the reach. Brands have the budget. Conbray runs the campaign end to end across six verticals. (18 words) | Conbray is an India-based influencer marketing agency. Vetted creators, six verticals, campaigns run end to end, 50+ brands worked with. (20 words) |
| Primary CTA | `Get a proposal` → `/#contact` | `Get a proposal` → `/#contact` | `Get a proposal` → `/#contact` |
| Secondary CTA | `See the work` → `/#work` | `See the work` → `/#work` | `See the work` → `/#work` |

**Why Option A is recommended:** it puts the concept in the H1, lands the category keyword and the two things that make Conbray different (vetted creators, end to end) inside the word limit, and ends on the source's sharpest honest line: "not just the intro email." Option B is the strongest alternative if the team wants the H1 to be the plain promise "We make it click." Option C is the boldest display-poster option and reads well as three stacked lines.

**Display note for Option A:** stack it as three lines: "Culture," / "made to" / "click." Put the highlight block on "click." Never split the word "Culture," across lines.

### 2.3 Hero side notes (use both under the CTAs or in the right rail)

| Index | Bold lead | Supporting line |
|---|---|---|
| A | `Straight to execution.` | Your brief goes directly to whoever is running the campaign. No rotating cast of account managers, no game of telephone. |
| B | `Vetted, not just listed.` | Every creator in the network is screened for audience quality before a brand ever sees the name. |

### 2.4 Hero ticker strip (decorative, `aria-hidden="true"`)

`FITNESS & NUTRITION ✳ LIFESTYLE ✳ BEAUTY ✳ D2C ✳ FINANCE ✳ CONSUMER TECH ✳ 50+ BRANDS WORKED WITH ✳ 100+ CREATORS MANAGED FOR HYUGALIFE ✳`

Keep each item intact (no line breaks mid-item). The ticker repeats; screen readers skip it, so nothing in the ticker may be the only place a claim appears.

---

## 3. Proof bar

### 3.1 Proof band header

- Label: `The short version`
- Subline: "No layers, no telephone game. The person you brief is the person running the campaign."

### 3.2 Proof stats

**Recommended 4-cell bar:**

| # | Value | Label | Qualifier |
|---|---|---|---|
| 01 | `50+` | Brands we've worked with | Including HyugaLife, Mosaic Wellness and Flipkart |
| 02 | `6` | Verticals, deep not wide | Fitness, beauty, lifestyle, D2C, finance, consumer tech |
| 03 | `100+` | Creators managed for HyugaLife | Ongoing six-month partnership |
| 04 | `Direct` | No layers between brief and execution | Your brief goes straight to whoever is running the campaign |

Cell 04 value note: `Direct` is the source's own stat value and stays truthful. If the build wants a numeric rhythm, `01` is acceptable as a design numeral only if the label carries the meaning ("01 line from brief to execution"). Never render `01` in a way that reads as one employee, one office or one year.

**Minimal 3-cell variant (matches the original stat row):**

| Value | Label |
|---|---|
| `50+` | Brands we've worked with |
| `6` | Verticals covered |
| `Direct` | No layers between brief and execution |

**Do not use:** a "creators in our network" total, a founding year, an "offices/cities" count, or any rating/review number.

### 3.3 Client marquee caption

- Caption below the logo/wordmark row: "A mix of brands we've worked with, consulted for and talked shop with."
- Wordmarks for the marquee, in this order: `HYUGALIFE` · `MOSAIC WELLNESS` · `FLIPKART` · `MUSCLEBLAZE` · `HEALTHKART` · `ALPINO` · `PINTOLA` · `RAREISM` · `BEAR HOUSE` · `PURPLE` · `BRILLARE`
- If the four case brands use logo files, give each `<img>` the alt text `<Brand> logo` (HyugaLife, Mosaic Wellness, Flipkart, MuscleBlaze). Text wordmarks need no alt beyond the text.
- Keep the "+ more" idea alive in the caption or a trailing `+ more` token; the source wall ends with "+ more".

---

## 4. Case studies

### 4.0 Shared section and card copy

- Section kicker: `Selected work`
- Section headline: "Brands who've put us to work." (6 words; source headline)
- Section note: "Creator programs, multi-creator campaigns and live commerce. Four partnerships, four different jobs."
- Card link label: `Read the full case` (arrow optional). Make the whole row/card clickable.
- Back link on case pages: `All work` → `/#work` (or `/work` if a work index ships)
- Case page bottom CTA band:
  - Headline: "Have a brief like this?"
  - Body: "Tell us what you're launching. We reply within one business day, then come back with a creator shortlist and a plan."
  - Primary: `Start a campaign` → `/#contact`
  - Secondary: `See more work` → `/#work`
- Case page breadcrumb: `Home / Work / <Brand>` (current page not linked).
- Case page section headings: `Where it started` (context), `What we did`, `The numbers`, `Campaign outputs` (only where outputs exist), `More work` (next case).

**Pull-line rule:** each case includes three house editorial lines. Render them as large display statements or margin notes, never inside quote marks, never with a client name or job title beside them. Mark them up with a small `Conbray on the work` label if the design needs to make their authorship explicit.

---

### 4.1 HyugaLife

**Homepage card**

| Field | Copy |
|---|---|
| Eyebrow | `Creator program · Wellness` |
| Name | HyugaLife |
| Summary | Built HyugaLife's creator program from the ground up: sourcing, vetting and managing a roster that grew to 100+ creators through an ongoing six-month partnership. |
| Stats | `100+` Creators managed · `6 mo` Ongoing partnership · `Referred` Referred us to another brand |
| Link | Read the full case → `/work/hyugalife` |

**Case page `/work/hyugalife`**

- **H1:** "HyugaLife: 100+ creators, built from the ground up." (8 words)
- **Standfirst:** "We built HyugaLife's creator program from the ground up, sourcing, vetting and managing a roster that grew to 100+ creators over an ongoing six-month partnership." (25 words)
- **Where it started:**
  "HyugaLife's creator program was built from the ground up. That meant sourcing creators, vetting every name before it joined the roster, and managing the program as it grew to 100+ creators over an ongoing six-month partnership."
- **What we did:**
  1. "Built the creator program from the ground up."
  2. "Sourced and vetted the creator roster."
  3. "Managed the program as the roster grew to 100+ creators."
  4. "Ran it as an ongoing partnership across six months."

**The numbers:**

| Value | Label | Plain-language note |
|---|---|---|
| `100+` | Creators managed | Roster built and managed by Conbray for HyugaLife's creator program |
| `6 mo` | Ongoing partnership | The partnership has run as an ongoing six-month engagement |
| `Referred` | Referred us to another brand | HyugaLife introduced Conbray to another brand (name not disclosed in source) |

- **Testimonial module (verified asset):**
  - Kicker: `Client testimonial`
  - Title: "Don't take our word for it." (6 words)
  - Body copy while no written quote is approved: "Hear it straight from the HyugaLife team on what it's been like building their creator program with Conbray."
  - Attribution: `HyugaLife` / `Creator program · 6-month partnership`
  - Video: `VideoTestimonial` facade, poster with play control, opens Drive preview. Fallback link: `Video not loading? Watch it here.` (opens the Drive view URL in a new tab).
  - **Quote guardrail:** the source has no written quote. If a text pull quote is wanted beside the video, transcribe an exact line from the video and get HyugaLife's written sign-off first. Until then, the body copy above is the only text that sits in the quote slot, and it must not be styled as a quotation from a named person.
- **Editorial pull-lines (house lines):**
  1. "Built from zero. Still running at six months."
  2. "100+ creators is not a list. It's a roster someone manages."
  3. "The best pitch was the work: HyugaLife referred us to another brand."
- **Guardrails:** never say "six months and counting", "100+ creators in our network", or name the brand HyugaLife referred. Do not say Conbray "created HyugaLife's creator network"; the source says creator program.

---

### 4.2 Mosaic Wellness

**Homepage card**

| Field | Copy |
|---|---|
| Eyebrow | `Influencer campaign · Health & wellness` |
| Name | Mosaic Wellness |
| Summary | A multi-creator influencer campaign for Mosaic Wellness's GLP-1 weight-loss line, where creator credibility and careful messaging matter more than reach alone. |
| Stats | `Multi-creator` Campaign format · `GLP-1` Weight-loss category |
| Link | Read the full case → `/work/mosaic-wellness` |

**Case page `/work/mosaic-wellness`**

- **H1:** "Mosaic Wellness: credibility over reach." (5 words)
- **Standfirst:** "A multi-creator influencer campaign for Mosaic Wellness's GLP-1 weight-loss line, in a category where creator credibility and careful messaging matter more than reach alone." (24 words)
- **Where it started:**
  "Mosaic Wellness's GLP-1 weight-loss line sits in a category where creator credibility and careful messaging matter more than reach alone. Conbray ran a multi-creator influencer campaign for the line."
- **What we did:**
  1. "Ran a multi-creator influencer campaign for Mosaic Wellness's GLP-1 weight-loss line."

  The source records one verified action for this engagement. The category context ("creator credibility and careful messaging matter more than reach alone") lives in the standfirst and pull-lines, not as an invented deliverable. Do not add specifics (creator count, platforms, formats, results) until Mosaic approves them.

**The numbers:**

| Value | Label | Plain-language note |
|---|---|---|
| `Multi-creator` | Campaign format | More than one creator ran content for the campaign |
| `GLP-1` | Weight-loss category | The campaign was for Mosaic Wellness's GLP-1 weight-loss line |
| `Health & wellness` | Vertical | Category the campaign sits in |

Do not show a numeric creator count, reach, engagement, conversion or sales figure. None exists in the source.

- **Quote:** none available. Omit the testimonial module entirely on this page unless Mosaic supplies a written, approved quote.
- **Editorial pull-lines (house lines):**
  1. "In GLP-1, credibility does the heavy lifting."
  2. "Careful beats loud."
  3. "In a category this sensitive, one careless line costs more than reach."
- **Guardrails:** no medical claims, no efficacy or weight-loss outcome claims, no implied endorsement by a doctor or platform, no mention of specific medicines, dosages or results. Do not show the Dr. Abhinav Garg reel here unless Mosaic confirms it was produced for this campaign. Do not describe the campaign as "educational" or "doctor-led" unless the client confirms that scope.

---

### 4.3 Flipkart

**Homepage card**

| Field | Copy |
|---|---|
| Eyebrow | `Long-term partnership · Live commerce` |
| Name | Flipkart |
| Summary | Partnered with Flipkart to help build out its live-commerce program: an ongoing, long-term collaboration that's still hands-on today. |
| Stats | `Live` Commerce program · `Ongoing` Long-term partner |
| Link | Read the full case → `/work/flipkart` |

**Case page `/work/flipkart`**

- **H1:** "Flipkart: live commerce, still hands-on." (5 words)
- **Standfirst:** "We partnered with Flipkart to help build out its live-commerce program. It's an ongoing, long-term collaboration, and we're still hands-on today." (21 words)
- **Where it started:**
  "Flipkart was building out its live-commerce program and partnered with Conbray to help. It has been an ongoing, long-term collaboration, and we're still hands-on today."
- **What we did:**
  1. "Partnered with Flipkart to help build out its live-commerce program."
  2. "Stayed hands-on as an ongoing, long-term partner."

**The numbers:**

| Value | Label | Plain-language note |
|---|---|---|
| `Live` | Commerce program | The work sits inside Flipkart's live-commerce program |
| `Ongoing` | Long-term partner | The collaboration is ongoing and long-term |

Do not add anything about streams, creators, GMV, categories, hours, launch dates or results. None are in the source.

- **Quote:** none available. Omit unless Flipkart supplies a written, approved quote.
- **Editorial pull-lines (house lines):**
  1. "Still in the room."
  2. "Anyone can launch with a brand. We're still on this one."
  3. "Live commerce isn't a one-off post. Neither is this partnership."
- **Guardrails:** do not say the program was built "from the ground up" (source says "help build out"); do not say Conbray is Flipkart's agency of record; do not claim any sales, view or seller metrics; do not use Flipkart's logo or assets in ways their brand guidelines don't allow.

---

### 4.4 MuscleBlaze

**Homepage card**

| Field | Copy |
|---|---|
| Eyebrow | `Micro-creator campaign · Fitness` |
| Name | MuscleBlaze |
| Summary | Ran outreach and execution across a roster of 15+ fitness micro-creators on a MuscleBlaze campaign, delivered via a partner agency. |
| Stats | `15+` Micro-creators · `Fitness` Category focus |
| Link | Read the full case → `/work/muscleblaze` |

**Case page `/work/muscleblaze`**

- **H1:** "MuscleBlaze: 15+ micro-creators, fitness-first." (4 words)
- **Standfirst:** "We ran outreach and execution across a roster of 15+ fitness micro-creators on a MuscleBlaze campaign delivered via a partner agency." (21 words)
- **Where it started:**
  "MuscleBlaze ran a campaign in the fitness space through a partner agency. Conbray contributed to the campaign, running outreach and execution across a roster of 15+ micro-creators."
- **What we did:**
  1. "Ran outreach across a roster of 15+ fitness micro-creators."
  2. "Ran execution for the campaign."
  3. "Delivered the work via a partner agency."

**The numbers:**

| Value | Label | Plain-language note |
|---|---|---|
| `15+` | Micro-creators | Creators in the fitness space briefed and coordinated on the roster |
| `Fitness` | Category focus | The campaign sat in the fitness category |
| `Partner agency` | Engagement structure | Conbray contributed via a partner agency |

- **Quote:** none available. Omit unless MuscleBlaze supplies a written, approved quote.
- **Editorial pull-lines (house lines):**
  1. "15+ micro-creators, all in one lane."
  2. "Micro-creators, matched to the category."
  3. "A partner brought us in. Outreach and execution were ours."
- **Guardrails:** "via a partner agency" must appear on the card and in the first two screenfuls of the case page. Do not name the partner agency. Do not say Conbray "led" or "won" the campaign. Do not claim sales, engagement or reach results. If the Rachana Bijlani reel is shown, present it as a creator post from the campaign only if the client confirms it ran under this brief; otherwise keep it in the collabs strip.

---

### 4.5 "Also in the mix" logo wall (if kept as a standalone section)

| Element | Copy |
|---|---|
| Kicker | `Also in the mix` |
| Headline | "Brands we've talked shop with." (5 words) |
| Note | "Consults, one-off collabs, and conversations still in motion." |
| Tiles | `HealthKart` · `Alpino` · `Pintola` · `Rareism` · `Bear House` · `Purple` · `Brillare` · `+ more` |
| Microcopy under the grid (optional) | "A mix of work and conversations. These aren't all full campaigns." |

Do not add job titles, campaign names, results or dates to these brands. If this section is folded into the proof band (as the blueprint suggests), use the marquee caption in 3.3 and keep the same honesty: a mix of worked-with, consulted-for and talked-shop-with brands.

---

## 5. Services

**Section copy**

- Kicker: `What we do`
- Headline: "Four ways in, no hand-offs." (5 words; source headline)
- Note: "Whatever the brief looks like on day one, it moves through the same hands the whole way through." (source line)
- Rail link: "Not sure which one fits? Tell us the goal." → `/#contact`
- Per-service CTA (end of each panel): `Brief us on this` → `/#contact`. No category preselection for services; vertical panels handle that (section 7).

| # | Index label | Title | One-line summary | Deliverables (3 bullets) | Proof link |
|---|---|---|---|---|---|
| 01 | `Influencer campaigns` | **Creator sourcing & matching** | A shortlist built around your brief, not a generic follower count. | 1. "Creators matched to your goals, budget and category, with a reason for every pick." 2. "Audience fit, content quality and past brand performance weighed before a name reaches you." 3. "Every creator vetted for audience quality before joining the network." | `See it: HyugaLife's 100+ creator roster` → `/work/hyugalife` |
| 02 | `Execution` | **Campaign management** | Briefing, negotiation, approvals, posting schedules and usage rights, handled. You review the outputs, not chase creators. | 1. "Creator briefing and negotiation." 2. "Content approvals and posting schedules." 3. "Usage rights handled as part of the run." | `See it: Flipkart live commerce` → `/work/flipkart` |
| 03 | `Reporting` | **Performance tracking** | Reach, engagement and content performance in one clear report you can take into your next budget conversation. | 1. "Reach and engagement rolled up across the campaign." 2. "Content performance, so you know what landed." 3. "A clear post-campaign report with what to do next." | `See it: a GLP-1 campaign handled with care` → `/work/mosaic-wellness` |
| 04 | `Long-term` | **Ambassador programs** | For brands that want a consistent face over months, not a one-off post. | 1. "Ongoing creator partnerships built and managed for you." 2. "Roster sourcing, vetting and management handled on our side." 3. "A roster your audience gets used to seeing, month after month." | `See it: six months with HyugaLife` → `/work/hyugalife` |

Notes:
- Service 02 proof link to Flipkart is a fit (long-term execution) even though campaign management deliverables are a general service description. It does not claim Flipkart used every deliverable.
- Service 04 proof link says "six months" not "six months and counting".
- Do not add "monthly cadence", "weekly reporting", "24-hour approvals" or other cadence promises.

---

## 6. Why Conbray and Process

### 6.1 Why Conbray

- Kicker: `Why Conbray`
- Statement: "Most agencies put layers of account managers between you and the work. We don't. Your brief goes straight to whoever is running the campaign."

| # | Principle | Body |
|---|---|---|
| 01 | **A vetted network, not a directory.** | Every creator in our network is screened for audience quality and content fit before they are pitched to a brand. |
| 02 | **Straight to whoever is running the campaign.** | Your brief goes straight to the person running the campaign. Nothing gets lost getting passed down a chain. |
| 03 | **Six verticals. Deep, not wide.** | Fitness, beauty, lifestyle, D2C, finance and consumer tech. We know these spaces well enough to push back on a bad brief. |

**If the standalone Why block is folded into other sections (blueprint option):**
- Proof band subline: 3.1.
- Services rail or footnotes: principle 01 against service 01, principle 02 in the section note, principle 03 in the Verticals note.
- Never drop principle 03's best line: "We know these spaces well enough to push back on a bad brief."

### 6.2 Process

- Kicker: `How it runs`
- Headline: "Brief to report, in four steps." (6 words; source headline)
- Note: "What happens after you send the brief. The same hands stay on it from first read to final report."
- Final note line: "We reply within one business day."

| # | Step | Body | "What lands" (use only if a deliverable line is wanted) |
|---|---|---|---|
| 01 | **Brief** | We get clear on goals, budget and category before a single creator name comes up. | None |
| 02 | **Shortlist** | You get a curated set of creators matched to the brief, with a reason for every pick. | A shortlist with rationale for each pick |
| 03 | **Execute** | We handle negotiation, briefing, content approvals and posting from our side. | A campaign run, from approvals to go-live |
| 04 | **Report** | A clear performance report lands after go-live: reach, engagement, and what to do next. | A post-campaign report with next steps |

Do not add durations, call lengths or turnaround numbers ("30 min call", "shortlist in 48 hours"). If the client later confirms a duration, add it as a small mono note under the step.

---

## 7. Six verticals

**Section copy**

- Kicker: `Where we play`
- Headline: "Six verticals. Deep, not wide." (5 words; source headline)
- Note: "Our creator network is organised around these categories, so the shortlist you get is already relevant."
- Panel link pattern: `Brief us in <vertical>` → `/#contact` with the category preselected.

| # | Chip label | Display name | One-line description | Words |
|---|---|---|---|---|
| 01 | `Fitness` | **Fitness & Nutrition** | Trainers, athletes and nutrition creators with audiences that actually act on a recommendation. | 13 |
| 02 | `Lifestyle` | **Lifestyle** | Everyday-life creators whose feeds double as a product discovery channel for their audience. | 13 |
| 03 | `Beauty` | **Beauty** | From skincare routines to full glam: creators with real credibility in the category. | 13 |
| 04 | `D2C` | **D2C** | Creators experienced at turning a single product drop into a launch moment. | 12 |
| 05 | `Finance` | **Finance** | Finance and fintech explainers who can make a product feature sound like useful advice. | 14 |
| 06 | `Consumer Tech` | **Consumer Tech** | Reviewers and unboxers whose opinion audiences wait for before they buy. | 11 |

Notes:
- Names stay locked to the six form options and the source. Do not rename `Finance` to `Finance & Fintech` or `D2C` to anything else without updating the form and the verticals ledger.
- Panel CTA example: `Brief us in Fitness & Nutrition` / `Brief us in Consumer Tech`.
- All six descriptions are <= 14 words as required.

---

## 8. Creators section

| Element | Copy |
|---|---|
| Kicker | `For creators` |
| Headline | "Creator? We should talk." (4 words; source headline) |
| Body | "We're always looking to add creators across fitness, beauty, lifestyle, D2C and finance. No follower minimum obsession. We care more about who's actually watching you." (25 words) |
| Bullets | `Paid brand campaigns` · `Long-term brand partnerships` · `No spam, no random DMs` · `Fitness · Beauty · Lifestyle · D2C · Finance` |
| Primary CTA | `Join as a creator` → Google Form URL (opens in a new tab) |
| CTA microcopy | "Opens a Google Form in a new tab." |
| Secondary CTA (optional) | `Or email your media kit` → `mailto:connect@conbray-net.com?subject=Creator%20application` |
| Secondary microcopy | "Prefer email? Send it across and we'll take a look." |

**If a `/creators` page ships (blueprint §3.5):**
- Homepage CTA may point to `/creators`; that page must still link to the existing Google Form as the primary application path until a replacement form is live and tested.
- Reuse the copy above for the hero and benefits. Any additional sections (what happens after you apply, payment terms, reply window) are **[client to confirm]**. Do not publish payment terms, reply windows or a new application form with invented questions and options.
- The roster of recruitment verticals remains the five above. Do not add Consumer Tech.
- If a secondary email application path is offered, use the subject line `Creator application`.

**Guardrails:** no follower-count minimum, no payment amounts, no response-time promise for creators, no "we'll match you within X days", no claims about how many brands creators will work with. "No spam, no random DMs" is a source promise and can stay.

---

## 9. Contact section

### 9.1 Left column

| Element | Copy |
|---|---|
| Kicker | `Start a campaign` |
| Headline | "Let's put your brand in front of the right people." (10 words; source headline; highlight `the right people`) |
| Subtext | "Tell us about the campaign and we'll come back with a creator shortlist and a plan. Prefer to skip the form? Email or call and we'll pick it up from there." (31 words) |
| Email rail | Label: `Email` · Link text: `connect@conbray-net.com` · `mailto:connect@conbray-net.com?subject=Campaign%20enquiry` · Copy button `aria-label`: `Copy email address` · Copied state: `Copied` |
| Phone rail | Label: `Call` · Link text: `+91 74280 64683` · `tel:+917428064683` · `aria-label`: `Call Conbray at +91 74280 64683` |
| Response promise | "We reply within one business day." |
| Direct-rail note | "Prefer to skip the form? Email or call us directly and we'll pick it up from there." |

Do not add WhatsApp, a physical address, office hours or "Monday to Friday".

### 9.2 Form fields

Form heading (optional, above the card): `Send a brief`
Required legend: `* Required`

| Order | Label | Type | Required | Placeholder | Helper text | Options |
|---|---|---|---|---|---|---|
| 1 | `Full name *` | text | Yes | `Your name` | None | None |
| 2 | `Brand / company *` | text | Yes | `Brand or company name` | None | None |
| 3 | `Work email *` | email | Yes | `you@company.com` | None | None |
| 4 | `Phone (optional)` | tel | No | `+91 98XXX XXXXX` | `Optional. Helps if we need to clarify the brief.` | None |
| 5 | `Budget range (optional)` | select | No | Default option: `Select a range` | `If you're not sure, leave it blank.` | `Under ₹1 Lakh` · `₹1L–₹5L` · `₹5L–₹20L` · `₹20L+` |
| 6 | `Category (optional)` | select | No | Default option: `Select a category` | None | `Fitness & Nutrition` · `Lifestyle` · `Beauty` · `D2C` · `Finance` · `Consumer Tech` · `Something else` |
| 7 | `Tell us about the campaign *` | textarea | Yes | `What are you launching, who are you trying to reach, and when does it need to go live?` | `Two or three lines is plenty.` | None |

- Submit button: `Send brief`
- Under-button line: "We reply within one business day."
- Privacy line: "We only use these details to reply about your campaign. No lists, no spam. Read our Privacy Policy." (link `Privacy Policy` → `/privacy` or the chosen legal route)
- Honeypot field: hidden, not labelled, no copy.
- **Required-field variant:** the source form leaves phone, budget and category optional. If the build makes Category required (blueprint §5.3), change the label to `Category *`, the default option to `Select a category`, and use the error message in 9.3. Do not make Budget required, and do not add a "Not sure yet" option unless the client approves a fifth band.
- **Autocomplete / inputmode:** `name`, `organization`, `email` + `inputmode="email"`, `tel` + `inputmode="tel"`.

### 9.3 Validation messages

Validate on blur; after a field has shown an error, revalidate on change. On submit, validate all fields, move focus to the first invalid field, and announce the error summary in a `role="alert"` region.

| Field | Rule | Message |
|---|---|---|
| Full name | Required, non-blank | `Enter your full name.` |
| Brand / company | Required, non-blank | `Enter your brand or company name.` |
| Work email | Required, non-blank | `Enter your work email.` |
| Work email | Invalid format | `Enter a valid email address, like name@company.com.` |
| Phone | Optional; if filled, must be 7 to 15 digits after stripping spaces, `+`, `-` and brackets | `Enter a valid phone number, or leave this field blank.` |
| Budget range | Optional; if a value is submitted, it must be one of the four bands | `Choose a budget range from the list.` |
| Category | Optional; if a value is submitted, it must be one of the seven options | `Choose a category from the list.` |
| Tell us about the campaign | Required, non-blank | `Tell us a line or two about the campaign.` |
| Tell us about the campaign | If a 20-character minimum is enforced | `Tell us a little more about the campaign (at least 20 characters).` |
| Error summary (on failed submit) | One or more fields invalid | `Check the highlighted fields and try again.` |

Tone notes: no "Oops", no "Invalid input", no blame, no exclamation marks. Error text sits directly under the field and is tied to the input with `aria-describedby` and `aria-invalid="true"`.

### 9.4 Submission states

**A. Pending**

| Mode | Button label | Status line (`role="status"`) |
|---|---|---|
| Endpoint POST | `Sending brief…` (disabled) | `Sending your brief…` |
| Mailto handoff (no backend) | `Preparing your brief…` (disabled) | `Preparing your brief…` |

**B. Success: endpoint POST mode (real submit)**

- Heading: `Brief received.`
- Body: "Thanks for sending it. We'll reply within one business day from connect@conbray-net.com. Need us sooner? Call +91 74280 64683."
- Secondary action: `Send another brief` (resets the form)
- Live region announcement: "Brief received. We'll reply within one business day."

**C. Success: mailto handoff mode (no backend; blueprint default)**

- Heading: `Your brief is ready to send.`
- Body: "We've prepared an email to connect@conbray-net.com. Open it in your email app and hit send, or copy the brief into an email yourself."
- Small note: "Nothing sends until you hit send in your email app."
- Primary button: `Open email draft` (mailto link with prefilled subject and body)
- Secondary button: `Copy brief` → after click, label becomes `Copied` for two seconds; live region: `Brief copied to clipboard.`
- Direct links: `connect@conbray-net.com` · `+91 74280 64683`
- Text button: `Start over` (resets the form for a new brief)
- Email subject line: `Campaign brief: <Brand / company> (<Category>)` (omit the category if it was left blank). Do not put em-dashes in the subject or body.
- If the brief is too long for an email link: heading and body stay; primary button becomes `Copy brief` with the note: "This brief is a little long for an email link. Copy it and paste it into an email to connect@conbray-net.com."

**D. Error and fallback states**

| Situation | Role | Copy |
|---|---|---|
| Endpoint error or timeout | `role="alert"` | Heading: `Your brief didn't send.` Body: "Something went wrong on the way. Try again, or email connect@conbray-net.com or call +91 74280 64683. Everything you typed is still here." Keep all field values. Links: `Email your brief` (mailto with prefilled subject and body), `Call +91 74280 64683`, and a `Try again` button. |
| Copy to clipboard fails | `role="status"` | "Couldn't copy automatically. Select the brief text above and copy it, or use Open email draft." |
| Email draft fails to open | Inline under button | "The draft didn't open. Copy the brief and email it to connect@conbray-net.com." |
| Form script fails / no JS | Visible fallback block | "The form isn't loading. Email connect@conbray-net.com or call +91 74280 64683 and we'll take it from there." Include direct mailto and tel links. |
| Double submit | Prevent | Disable the submit button while pending; ignore repeat submits until the request resolves. |

Server-side validation failure (if an endpoint is added later): return the same field messages in 9.3 and the summary line; never replace the user's answers.

---

## 10. Footer

### 10.1 Top block

| Element | Copy |
|---|---|
| Wordmark | Conbray (SVG wordmark, `aria-label="Conbray, creators X brands"`) |
| Tagline | "Culture, made to click." |
| Statement | "India-based influencer marketing agency. Vetted creators, six verticals, campaigns run end to end." |
| CTA | `Start a campaign` → `/#contact` |

### 10.2 Link groups

| Group | Label | Links |
|---|---|---|
| 1 | `Work` | `HyugaLife` (/work/hyugalife) · `Mosaic Wellness` (/work/mosaic-wellness) · `Flipkart` (/work/flipkart) · `MuscleBlaze` (/work/muscleblaze) · `Creator collabs` (/#collabs, if the section ships) |
| 2 | `Company` | `What we do` (/#services) · `Verticals` (/#verticals) · `Process` (/#process) · `Why Conbray` (/#why, if the section ships) |
| 3 | `Connect` | `Start a campaign` (/#contact) · `Join as a creator` (Google Form, new tab) · `connect@conbray-net.com` (mailto) · `+91 74280 64683` (tel) |
| 4 | `Legal` | `Privacy Policy` · `Terms of Use` |

On case pages, anchor links point back to the homepage (`/#services`, `/#contact`), never to bare `#` anchors that don't exist on the page.

### 10.3 Bottom bar and microcopy

- Copyright: `© <year> Conbray. All rights reserved.` (year generated at build/run time)
- Legal labels: `Privacy Policy` and `Terms of Use` (exact labels; do not shorten to "Privacy" or "Terms" in the footer links)
- Brand ownership line (small text): "Brand names belong to their respective owners and are used only to describe work we've done with them. No endorsement is implied."
- Motion control (if built): toggle label `Reduce motion` with state text `On` / `Off`; no extra tagline needed.
- Domain display (optional): `conbray.com`
- Do not add social icons, handles or a `sameAs` row until the client supplies verified profiles.
- Do not put "No cookies, no analytics" in the footer microcopy. That statement belongs in the Privacy Policy and must be updated there if analytics are switched on.

---

## 11. Five reel captions

**Section copy (if the collabs strip ships as its own section)**

- Kicker: `On camera`
- Headline: "Past collabs, straight from Instagram." (5 words; source headline)
- Note: "A handful of creator posts from campaigns we've run, across brands and verticals."
- Play hint (facade version): "Tap play to load any reel right here, or open it on Instagram."
- Card link (visible under or beside the embed): `Watch on Instagram` (opens `https://www.instagram.com/reel/<id>/` in a new tab)
- Card rule: caption sits above the credit line. Do not add engagement numbers, follower counts or dates to the visible cards; they change and are not claims Conbray needs. They are listed below only as source verification.

| # | Instagram ID | Card caption (final) | Credit line | Verified theme in the post | Embed `title` (accessibility) |
|---|---|---|---|---|---|
| 01 | `Dbvvk-XCyKx` | "HyugaLife's app, from the gym floor." | `vashu_jain_ × HyugaLife` | Fitness creator films on a gym floor. Post text: "App that brings health to life" with `@thehyugalife` and `#freedomflexsale`. (101K followers, 881 likes, 27 comments at capture.) | `Instagram reel: HyugaLife creator collab by vashu_jain_` |
| 02 | `Dd32RKdyREJ` | "10% off HyugaLife, for every gym bro." | `hardik.aroraa × HyugaLife` | Creator talks to camera at home; on-screen text "for every gym bro". Post text: "Use HARDIK10 on @thehyugalife to get extra 10% off". (42K followers, 356 likes, 22 comments at capture.) | `Instagram reel: HyugaLife creator collab by hardik.aroraa` |
| 03 | `DZKCQaqJqJb` | "GLP-1 therapy questions, answered by a doctor." | `dr.abhi.nextgenmd × theabsolutescience` | Doctor in a white coat answers "Top GLP-1 Questions on Reddit" (on-screen credit: Dr. Abhinav Garg). Post text addresses frequent GLP-1 questions from his clinic and includes an educational disclaimer urging consultation with an Internal Medicine doctor or Endocrinologist. (224K followers, 171 likes, 40 comments at capture.) | `Instagram reel: Dr. Abhinav Garg answering top GLP-1 questions on Reddit` |
| 04 | `Daw4UEapNFK` | "Protein oats for a schedule that never sits still." | `rachna.bijlani × MuscleBlaze Fit` | Creator holds a MuscleBlaze Ready-to-Eat Protein Oats Cup in front of MuscleBlaze branding. Post text: "My schedule is unpredictable, but my meals don't have to be." (27K followers, 371 likes, 29 comments at capture.) | `Instagram reel: MuscleBlaze Fit creator collab by rachna.bijlani` |
| 05 | `DUVphIrDFtP` | "Recovery is the routine: magnesium glycinate." | `luckyflexx × HK Vitals (hkvitals.com)` | Creator holds a supplement capsule up to camera. Post text recommends Magnesium Glycinate from Hkvitals.com and offers code LUCKY10. (61K followers, 348 likes, 40 comments at capture.) | `Instagram reel: HK Vitals recovery supplement reel by luckyflexx` |

**Caption guardrails**

- 01 and 02 are both HyugaLife posts, which supports the HyugaLife case. They can sit in the collabs strip or as outputs beside the HyugaLife case without any extra claim.
- 03 (GLP-1) belongs to `dr.abhi.nextgenmd` and `theabsolutescience`. Do not add "Mosaic Wellness" to the card, caption, alt text or embed title unless the client confirms it.
- 04 names `@muscleblazefit` and the product. Keep "MuscleBlaze Fit" in the credit. Do not say it ran through the partner agency unless confirmed.
- 05 names `Hkvitals.com`. Keep the credit as `luckyflexx × HK Vitals (hkvitals.com)` and do not reframe it as a HealthKart corporate campaign.
- Neutral fallback only if the client does not want creator names shown: `Creator collab 01` through `Creator collab 05` with captions `Creator collab 01` etc. Keep the reel order and URLs unchanged.
- If a post is removed or set private, replace its card with a static poster and link where permitted, or remove the card; do not fill the slot with another creator's post.

---

## 12. Image slot alt text

**Rule:** write alt text for the photo that actually ships, not for the slot. The drafts below describe each slot's intended subject generically so the build can proceed before final images are in `public/images/site/`. **Finalize every line against the final image before launch.** Keep each under 125 characters, skip "image of" / "photo of", and do not name a real creator, brand or product unless it is visible in the photo and cleared for use.

| Slot | Draft alt text (generic) | Chars |
|---|---|---|
| `hero-1` | Creator holding a phone and filming a vertical video in warm daylight. | 70 |
| `hero-2` | Creator on set with a phone in hand and a ring light in frame. | 62 |
| `fitness-1` | Fitness creator in workout gear mid-session in a gym. | 53 |
| `beauty-1` | Beauty creator applying makeup in a bright bathroom mirror. | 59 |
| `lifestyle-1` | Lifestyle creator filming an everyday morning routine at home. | 62 |
| `d2c-1` | Creator opening a product delivery beside a phone on a table. | 61 |
| `finance-1` | Finance creator explaining a chart beside a laptop and phone. | 61 |
| `tech-1` | Tech reviewer holding a gadget up to the camera. | 48 |
| `creator-cta` | Creator setting up a phone on a tripod at home. | 47 |
| `collab-1` | Two creators filming a joint reel with a phone on a tripod. | 59 |
| `collab-2` | Creator holding a product up to the camera in a home studio. | 60 |

**Slot notes:**
- If the image is decorative (behind a headline, repeated beside text that already says the same thing), use `alt=""` and let the section heading carry meaning. Use the draft above when the image adds information or sits in a card that users scan independently.
- At the time of writing, `lib/content.ts` maps `collab-1.jpg` to the Flipkart case image. If that mapping ships, use the Flipkart variant: "Creator filming a live-commerce video on a phone in a studio." (61 chars) and move the generic collab draft out.
- Avoid generic "team meeting" and "handshake" imagery in these slots; it flattens the editorial tone. If the final photo differs from the draft, rewrite the alt to match what is visible.

**Verified stills already cropped (`research/reels-cropped/`, copied to `public/images/reels/`):**

| File | Exact alt text | Chars |
|---|---|---|
| `vashu-hyugalife.jpg` | Fitness creator vashu_jain_ on the gym floor, still from a HyugaLife Instagram reel. | 84 |
| `hardik-hyugalife.jpg` | Creator hardik.aroraa speaking to camera at home, still from a HyugaLife Instagram reel. | 88 |
| `dr-abhinav-glp1.jpg` | Dr. Abhinav Garg in a white coat explaining GLP-1 questions, still from an Instagram reel. | 90 |
| `rachana-muscleblaze.jpg` | Creator rachna.bijlani holding a MuscleBlaze protein oats cup, still from an Instagram reel. | 92 |
| `luckyflexx-recovery.jpg` | Creator luckyflexx holding a supplement capsule, still from an HK Vitals Instagram reel. | 88 |

If `collab-1` and `collab-2` use reel stills instead of site photography, use the matching exact line above. Client logos in cards use `<Brand> logo` (HyugaLife logo, Mosaic Wellness logo, Flipkart logo, MuscleBlaze logo), which matches the source.

---

## 13. SEO, metadata and JSON-LD

### 13.1 Route metadata

All descriptions are unique and <= 155 characters; all titles are <= 60 characters. Pipes inside title strings are escaped as `\|` below for Markdown table rendering only; use a single `|` in the actual `<title>` and metadata.

| Route | Meta title | Chars | Meta description | Chars | Robots / notes |
|---|---|---|---|---|---|
| `/` | `Conbray \| Influencer Marketing Agency in India` | 46 | `Conbray is an India-based influencer marketing agency. Vetted creators, six verticals, campaigns run end to end. 50+ brands. Reply in one business day.` | 151 | `index, follow`; canonical `https://conbray.com/` |
| `/work/hyugalife` | `HyugaLife Creator Program Case Study \| Conbray` | 46 | `How Conbray built HyugaLife's creator program from the ground up, with a roster that grew to 100+ creators over an ongoing six-month partnership.` | 145 | `index, follow`; canonical `https://conbray.com/work/hyugalife` |
| `/work/mosaic-wellness` | `Mosaic Wellness GLP-1 Creator Campaign \| Conbray` | 48 | `Inside Conbray's multi-creator influencer campaign for Mosaic Wellness's GLP-1 weight-loss line, where credibility and careful messaging lead.` | 142 | `index, follow`; canonical `https://conbray.com/work/mosaic-wellness` |
| `/work/flipkart` | `Flipkart Live Commerce Case Study \| Conbray` | 43 | `Conbray partnered with Flipkart to help build its live-commerce program, an ongoing, long-term collaboration that's still hands-on today.` | 137 | `index, follow`; canonical `https://conbray.com/work/flipkart` |
| `/work/muscleblaze` | `MuscleBlaze Micro-Creator Campaign \| Conbray` | 44 | `How Conbray ran outreach and execution for 15+ fitness micro-creators on a MuscleBlaze campaign, delivered via a partner agency.` | 128 | `index, follow`; canonical `https://conbray.com/work/muscleblaze` |
| `/work` (optional hub) | `Case Studies \| Conbray` | 22 | `Selected work by Conbray: HyugaLife, Mosaic Wellness, Flipkart and MuscleBlaze. Creator programs, multi-creator campaigns and live commerce.` | 140 | `index, follow` only if the hub page ships |
| `/privacy` | `Privacy Policy \| Conbray` | 24 | `How Conbray collects, uses and stores the details you share through our contact form, and how to ask us to correct or delete them.` | 130 | Keep `noindex, follow` (source legal pages were noindex) |
| `/terms` | `Terms of Use \| Conbray` | 22 | `The terms governing use of Conbray's website, covering acceptable use, intellectual property, liability and governing law.` | 122 | Keep `noindex, follow` |

**Route note:** the brief names `/privacy` and `/terms`; the blueprint and the source file name use `/privacy-policy`. Pick one canonical URL and 301 the other. The titles and descriptions above work unchanged on either route. If `/privacy-policy` is kept to preserve the source URL, render the title as "Privacy Policy | Conbray" and link footer + form copy to that path consistently.

**OG titles for case pages (optional, use if route-specific OG images ship):**

| Route | `og:title` | `og:description` |
|---|---|---|
| `/work/hyugalife` | `HyugaLife: 100+ creators, built from the ground up. \| Conbray` | `Sourcing, vetting and managing 100+ creators over an ongoing six-month partnership. Referred us to another brand.` |
| `/work/mosaic-wellness` | `Mosaic Wellness: credibility over reach. \| Conbray` | `A multi-creator campaign for a GLP-1 weight-loss line, where careful messaging matters more than reach alone.` |
| `/work/flipkart` | `Flipkart: live commerce, still hands-on. \| Conbray` | `An ongoing, long-term partnership helping build out Flipkart's live-commerce program. Still hands-on today.` |
| `/work/muscleblaze` | `MuscleBlaze: 15+ micro-creators, fitness-first. \| Conbray` | `Outreach and execution across 15+ fitness micro-creators, delivered via a partner agency.` |

### 13.2 JSON-LD: Organization

Only source-verified fields are included. `url` uses the new canonical domain `https://conbray.com/`; the source JSON-LD pointed at `conbray-net.com`, which must be reconciled at launch (one domain canonical, the other 301'd).

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Conbray",
  "description": "India-based influencer marketing agency connecting brands with vetted creators across fitness, beauty, lifestyle, D2C, finance and consumer tech.",
  "email": "connect@conbray-net.com",
  "telephone": "+91-7428064683",
  "url": "https://conbray.com/",
  "sameAs": []
}
```

Notes for the implementer:
- Keep `sameAs` as an empty array until verified social profiles exist. Do not add guessed Instagram, LinkedIn or Google Business URLs.
- Do not add `address`, `foundingDate`, `founder`, `numberOfEmployees`, `award`, `aggregateRating`, `review`, `logo` or `areaServed` unless the client supplies verified data and the field is true for the final site. (`areaServed: IN` appeared in the source JSON-LD and is true; it is omitted here to keep the block to the fields requested.)
- If the team prefers the source's subtype, `MarketingAgency` is a schema.org subtype of Organization. The requested `Organization` type above is the safest base type and is what the build should ship.
- If the mailbox moves to `@conbray.com` later, update email, schema and the Google Form notification routing in one pass.

### 13.3 Other SEO notes

- OG image alt for all routes: `Conbray wordmark with the line Culture, made to click.` (swap for route-specific art if created).
- Keep the legal pages carry-over copy; if the site adds analytics, cookies or embedded third-party players that set cookies on load, update the Privacy Policy's "no cookies, tracking pixels, or third-party analytics" paragraph before launch. (Click-to-load embeds are the safer pattern.)
- Sitemap: include `/`, four `/work/*` pages, and the chosen legal routes. Optional `/work` and `/creators` only if those pages ship. Use `https://conbray.com/` as host. 301 `conbray-net.com` URLs.
- Terms page keeps the line that brand names belong to their respective owners and do not imply endorsement.

---

## Appendix A. Source traceability (quick map)

| Copy block | Source |
|---|---|
| Brand category, 50+ brands, 6 verticals | `research/original/index.html:7, 1110, 1122-1135, 1141-1152` |
| Hero originals ("Creators have the reach...", "Straight to execution", "Vetted, not just listed") | `index.html:1109-1119` |
| HyugaLife card, stats, referral badge, testimonial module | `index.html:1168-1205` |
| Mosaic Wellness card and stats | `index.html:1207-1223` |
| Flipkart card and stats | `index.html:1225-1241` |
| MuscleBlaze card and stats | `index.html:1243-1259` |
| Logo wall and framing | `index.html:1266-1287` |
| Five reels, order, labels | `index.html:1289-1344` |
| Services and descriptions | `index.html:1347-1380` |
| Why Conbray | `index.html:1383-1413` |
| Verticals | `index.html:1416-1459` |
| Process | `index.html:1462-1494` |
| Creator section and Google Form URL | `index.html:1497-1513` |
| Contact section, form fields, budget bands, category options | `index.html:1516-1583` |
| Form success/error strings | `research/original/script.js:22-44` |
| Footer, legal links, copyright | `index.html:1587-1606` |
| Privacy Policy facts | `research/original/privacy-policy.html:51-86` |
| Terms facts | `research/original/terms.html:51-85` |
| Reel themes and creator credits | `research/ig-Dbvvk-XCyKx.txt`, `ig-Dd32RKdyREJ.txt`, `ig-DZKCQaqJqJb.txt`, `ig-Daw4UEapNFK.txt`, `ig-DUVphIrDFtP.txt`; screenshots in `research/screenshots/`; crops in `research/reels-cropped/` |
| Domain, email, phone, Drive ID, form URL | `index.html:1067-1079, 1199-1201, 1503, 1522-1523, 1596` |

## Appendix B. Limit checklist (for QA)

| Constraint | Item | Result |
|---|---|---|
| Meta title <= 60 | Home | 46 chars |
| Meta description <= 155 | Home | 151 chars |
| OG title <= 60 / OG description <= 155 | Home | 33 / 146 chars |
| SEO titles <= 60 | 4 case pages, optional /work, /privacy, /terms | 46, 48, 43, 44, 22, 24, 22 chars |
| SEO descriptions <= 155 | 4 case pages, optional /work, /privacy, /terms | 145, 142, 137, 128, 140, 130, 122 chars |
| Hero headline <= 7 words | Options A / B / C | 4 / 4 / 6 words |
| Hero subtext <= 20 words | Options A / B / C | 20 / 18 / 20 words |
| Vertical descriptions <= 14 words | 01 through 06 | 13 / 13 / 13 / 12 / 14 / 11 words |
| Alt text <= 125 chars | 11 slot drafts and 5 reel stills | all 47 to 92 chars |
| Banned words absent from final copy | elevate, unlock, seamless, leverage, empower | checked |
| Em-dashes absent | whole deck and all copy strings | checked |
| Verified numbers only | 50+, 6, 100+, 6 mo, 15+, 1 business day | checked |

## Appendix C. Open items for the client (copy cannot settle these)

1. **Domain and mailbox:** confirm `conbray.com` as canonical and whether email moves off `conbray-net.com`. Metadata and schema above assume canonical `conbray.com` with email unchanged.
2. **HyugaLife written quote:** transcribe from the Drive video and get written approval if a text pull quote is wanted. Also confirm permission to host the video outside Google Drive.
3. **"Since" date and logo permissions:** if the client wants "since 20XX" in the proof band, supply the year and approval. Confirm public use of all 11 brand names.
4. **Mosaic reel link:** confirm whether the Dr. Abhinav Garg GLP-1 reel was part of the Mosaic Wellness campaign.
5. **Partner agency:** confirm whether the partner agency on MuscleBlaze can be named (default: keep unnamed and keep the disclosure).
6. **Creator recruitment verticals:** confirm whether Consumer Tech is open to creators; source lists five verticals only.
7. **Social handles:** supply verified profile URLs before adding footer icons or `sameAs`.
8. **Process durations and creator terms:** publish only after the client commits to them.
9. **Form backend:** endpoint vs mailto handoff. Both sets of success copy are in 9.4.
10. **Route names:** `/privacy` vs `/privacy-policy`; `/work` hub vs direct case pages only; `/creators` page vs Google Form only.
