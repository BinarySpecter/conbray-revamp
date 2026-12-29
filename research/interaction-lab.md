# Conbray Interaction Lab

**Research + build-ready motion design for the Conbray revamp**  
Stack: Next.js App Router · Tailwind v4 · Motion 15 (`motion/react`) · no GSAP, no WebGL, no extra animation packages.

Written against the current build tokens: `--paper #F3EFE6`, `--ink #111110`, `--signal #FC471A`, `--gold #FFC53D`, `--cobalt #2743FF`; Bricolage Grotesque / Manrope / DM Mono. If the type or palette shifts, the timings and interaction logic below still stand.

> **Thesis — “Print, not pixels.”**  
> Conbray motion should feel like a campaign being stamped, cropped and pasted onto a press sheet: type snaps up from behind rules, images are cropped into register, a big orange stamp lands, verified numbers tick once, and a single orange thread runs through the process. One authored interaction (the **CLICK** stamp). One continuous loop (the **proof strip**). Everything else is a quiet, one-shot reveal with a job to do.

---

## 0. Rules of the game

### Motion tokens

| Token | Value | Use |
|---|---|---|
| `EASE_OUT` | `cubic-bezier(0.16, 1, 0.3, 1)` / `[0.16, 1, 0.3, 1]` | Entrances, mask reveals, crops, stays |
| `EASE_IN_OUT` | `cubic-bezier(0.65, 0, 0.35, 1)` | On-screen movement / wipes |
| `STAMP` | `[0.34, 1.28, 0.64, 1]`, 360ms | The CLICK disc landing; the only overshoot |
| `PRESS` | 140ms | `:active` scale/translate |
| `HOVER` | 160–200ms, `ease` | Color, border, arrow nudge |
| `REVEAL` | 420–600ms | Text / masks / rules |
| `MEDIA` | 560–750ms | Image crops, veils |
| `FOCAL` | ≤ 1.1s total | Hero load, once per visit |
| Magnetic spring | `stiffness 260, damping 22, mass 0.5` | Closing CTA only |
| Deck spring | `stiffness 360, damping 32, mass 0.7` | CLICK pairing stack only |

### Non-negotiables

- **Transform, opacity and deliberate `clip-path` only.** No `transition: all`, no layout-driven width/height/top/left, no `scale(0)`, no blur above 10px.
- **CSS for predetermined loops and above-the-fold one-shots; Motion for state, scroll progress and pointer-driven springs.** Cheapest tool that works.
- **One entrance per container.** Never fade/rise a parent and then stagger its children. Components and copy are visible by default.
- **State changes on activation, not when an animation finishes.** Never disable a button while it is animating; use transitions/springs that retarget from the current value.
- **Reduced motion is a designed end state, not a 0.01ms executioner.** `useReducedMotion()` + `@media (prefers-reduced-motion: reduce)` + the manual `html[data-motion="reduced"]` toggle. Keep opacity/color feedback; remove movement, particles, loops and scroll-choreography. The CLICK button stays operable; its flourish is what turns off.
- **Hover motion is gated** by `@media (hover: hover) and (pointer: fine)`. Touch gets static info + active press feedback. Nothing essential lives only in hover.
- **Loops stop offscreen and in background tabs.** Exactly **one** auto-moving marquee on the page (see §3 and Anti-pattern 1).
- **SSR and no-JS stay visible.** Motion's `initial` styles are serialized; add one global reduced-motion + `<noscript>` override for `[data-hero-reveal]`, `[data-motion-reveal]` and clipped media:

```css
@media (prefers-reduced-motion: reduce) {
  [data-hero-reveal], [data-motion-reveal] {
    opacity: 1 !important; transform: none !important; clip-path: none !important;
  }
}
:root[data-motion="reduced"] [data-hero-reveal],
:root[data-motion="reduced"] [data-motion-reveal] {
  opacity: 1 !important; transform: none !important; clip-path: none !important;
}
```

```html
<noscript><style>[data-hero-reveal],[data-motion-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}</style></noscript>
```

---

## 1. Research synthesis

### 1.1 React Bits — components are source you own, so audit the dependency before borrowing the look

The live library has ~240 free components in five families (Text Animations, Animations, Components, Backgrounds, Micro), each in JS/TS × CSS/Tailwind. The patterns below come from the live catalog, `llms.txt` and the component source in `DavidHDev/react-bits/src/content`.

| Component | What the source actually does | What Conbray borrows | What Conbray leaves |
|---|---|---|---|
| **Split Text** (`TextAnimations/SplitText`) | Splits chars/words/lines with **GSAP + ScrollTrigger + GSAP SplitText**; effects rise/flip/blur/pop/skew/wave; mask, loop, hover lift spring; reduced motion settles instantly | Line masks, one strong ease-out, whole-line timing | GSAP, per-character splitting of long headlines, loop/hover replays. Split by line in CSS/Motion. |
| **Blur Text** (`TextAnimations/BlurText`) | `motion/react`; per-word spans; blur 10px + 50px travel default; view/load/hover/click triggers; `MotionConfig reducedMotion="user"`; SR-only full string + `aria-hidden` animated pieces | Semantic full text + decorative animated pieces; bounded blur (<8–10px) only for secondary copy if used at all | Blurring the hero headline (we use masks), looping blur, per-word 200ms cadence |
| **Count Up** (`TextAnimations/CountUp`) | Motion `animate()` + `useInView`; writes numbers through refs, not React state; `tabular-nums`; skips animation and finishes instantly under reduced motion | Ref-driven text updates, final-value semantics, one-shot in-view trigger, tabular/sizer layout stability | Count-up on words or unverified numbers; loading the full odometer/blur machinery for three stats |
| **Click Spark** (`Animations/ClickSpark`) | Per-burst canvas clipped to spark bounds, DPR capped at 2, max 32 bursts, 8 radial dashes default; pointerdown for mouse, center-sparked click for keyboard (`event.detail === 0`); reduced motion shortens to 320ms | Burst anchored to the control, keyboard fallback at center, hard particle cap, reduced-motion off switch | A new canvas per burst, sparks on every click on the page, canvas/rAF overhead. 16 deterministic DOM dashes are enough. |
| **Magnet Lines** (`Backgrounds/MagnetLines`) | **WebGL2 shader**; up to 30,000 lines; orbit/attract/spiral/dipole fields, intro spin, click pulses, pointer inertia; pauses offscreen; static field under reduced motion | The idea of a field responding to attention (used once, softly, on the closing CTA) | WebGL2, shader bundle, thousands of lines, click spin, idle wandering. Wrong weight for an agency proof strip. |
| **Rolling / Rotating Text** (`TextAnimations/RotatingText`) | “Rolling text” is now Rotating Text; per-character spans, flip/slide/blur/drop effects, measured width spring, `AnimatePresence mode="wait"`, pause on hover, SR-only current text | Whole-block number swap (01→02), SR-only/static text, predictable state | Character-by-character rolling, auto-cycling copy, width/layout animations |
| **Marquees** (`LogoLoop`, `ScrollVelocity`; `InfiniteMarquee` no longer exists, 404) | LogoLoop uses a rAF engine, seamless repeat, hover/focus/offscreen pause, reduced-motion freeze; ScrollVelocity links skew/speed to scroll velocity via motion values + rAF | Duplicated seamless track, paused when hovered/focused/offscreen, duplicate copy `aria-hidden`, reduced-motion wrap | rAF loops, scroll-velocity skew/surge, draggable marquee for a proof strip. CSS keyframes are lighter. |

### 1.2 landing.love — what featured sites actually do

As of 2026-12-30 the index lists **2,377 sites / 12,236 section clips**, with **1,542 scroll-animation**, **1,019 text-animation**, **1,036 image-animation**, **307 cursor/hover**, **250 CTA** and **402 footer** clips. Scroll reveals and text splits are table stakes; the featured breakdowns stand out because motion is *authored as part of one world*, not sprinkled as a layer.

- **Nika Agency:** hero holds, then pushes through a wall of project cards; scroll-scrubbed parallax card field; pinned horizontal slides; a curved black panel wipes up over services; CTA thumbnail arcs. One cinematic arc across the whole page.
- **The Fold:** a web page dressed as a broadsheet with page tilt reveal, page-crumple footer drop and link-row fill. Motion comes from the **material metaphor** (print/paper), not generic WebGL.
- **Interaction Library:** a lamp-lit bookcase; books slide off the shelf and open; the open book is the layout. One **named physical object** carries the brand's playful interaction.
- **Our read:** pick one material metaphor (campaign press sheet), one named object (the CLICK stamp), and one continuous proof loop. Skip page-crumple WebGL, 3D camera pushes, horizontal scroll-jacking and 3D book metaphors — they fight the speed and clarity an agency site needs to convert.

### 1.3 Emil Kowalski skills (`emilkowalski/skills`)

- **Gate first (`emil-design-eng`).** Name the purpose before animating: feedback, spatial consistency, state indication, preventing a jarring change, explanation, or delight (only at rare/first-time moments). If you can't name it, don't build it.
- **Cheapest tool that works.** CSS transition/keyframes for hover, press, state toggles and predetermined entrances; Motion for springs, interruptible state, gesture and dynamic values. CSS animations beat JS under load because they can stay off the main thread.
- **Curves and durations.** Entering/exiting = `ease-out`; moving on screen = `ease-in-out`; hover/color = `ease`; marquee/progress = `linear`. Never `ease-in` on UI. Built-in easings are weak; use a strong custom curve. UI stays under 300ms; marketing/explanatory may run longer.
- **Choreograph as relationships (`choreograph`).** Cast Lead / Support / Decoration / Static. Overlap by default; sequence only when order carries meaning. Product stagger 30–80ms, marketing 100–150ms; vary treatment and distance by role; decoration fades only. One entrance per container. Never block interaction. Collapse choreography under reduced motion.
- **Performance (`improve-animations/PERFORMANCE.md`).** rAF/JS runs on the main thread; Motion 14.2+ can hand accelerated transforms/clip-path/filter to WAAPI, but layout animations (`layout`, `layoutId`), `onUpdate`, and motion-value-driven transforms stay on the main thread. Animate `transform`/`opacity`; avoid per-frame React state, inherited CSS variables, heavy blur, and blanket `will-change`. `transition: all` is banned.
- **Interruption (`INTERRUPT.md`).** State changes on click; never remove the animation to "fix" waiting; never disable the trigger or guard with `isAnimating`. Transitions/springs retarget from the current value; keyframes restart from zero. Exits are faster than entrances; `AnimatePresence mode="wait"` often creates avoidable waiting.
- **Details cheatsheet.** `font-variant-numeric: tabular-nums`; `scale(0.97)` on `:active`; ~65ch body; explicit transition properties; no `scale(0)`.

### 1.4 Impeccable (`pbakaus/impeccable`)

- **One authored focal sequence (`animate.md`).** On Persuade/Experience surfaces, motion may carry the voice — prefer one rehearsed focal sequence to repeated section reveals. A generic fade-and-rise is not a thesis. Pick properties for meaning: masks/clip paths for reveal, material/energy for emphasis. One strong material idea carried through the focal moment plus quiet supporting states is enough.
- **Timing bands.** 100–150ms feedback · 150–300ms routine state change · 300–500ms layout/overlay · 500–800ms deliberately authored focal entrance. Exit faster. No bounce/elastic by reflex.
- **Hover.** Hover motion never moves a neighbor or steals its own pointer target. Keep the hovered element still; let a child carry the motion.
- **Accessibility & loops.** Content visible in default state; nonessential loops stop offscreen/hidden; every animation has an intentional reduced-motion alternative; reduced motion = fewer/gentler, not all feedback erased.
- **Delight & overdrive (`delight.md`, `overdrive.md`).** Delight is product character revealed through a useful interaction, not stock whimsy; it must survive the 100th use. Technical ambition is context-dependent; layer competing wow moments and you get noise. Progressive enhancement is non-negotiable; target 60fps and simplify if you drop below 50.
- **Anti-slop posture (README, `DESIGN.md`).** Reject the tasteful default (cream + serif + italic accent, pill stacks, purple-blue gradients, cards inside cards, icon tile above every heading). “Gold is jewelry”: our orange is a stamp/ink accent, not a gradient wash.

### 1.5 Net principles for Conbray

1. **One click, one loop, one reveal grammar.** CLICK stamp = authored interaction. Proof marquee = only continuous loop. Everywhere else = static layout + one specific reveal (crop, rule draw, thread fill).
2. **Every moving property has a meaning:** mask = a line arriving; crop = a real post entering the page; count = a verified number landing; magnetic pull = a call to action inviting contact; thread fill = one team, no hand-offs.
3. **Fast, interruptible, SSR-visible.** State on activation; retargetable springs; no blocked clicks; no invisible content if JS or motion is off.
4. **Honest numbers only.** `50+`, `6`, `100+`, `6 mo`, `15+`. Mosaic and Flipkart have no published numeric outcomes: words only, never counters.
5. **Single budget.** Hero finishes in ~1.1s; only one CTA is magnetic; only one stamp overshoots; everything else stays crisp and compositor-friendly.

---

## 2. The six moments

### Moment 1 — Hero load: “Off the press”

**Purpose:** Establish the editorial poster world and reading order before the visitor consciously decides to scroll: type is the lead, the real creator tiles are the proof, the CLICK stamp is the invitation. No preloader, no spinner, no blank hero.

**Trigger:** Mount of the hero (above the fold). For default visitors the Motion sequence starts at hydration — or at first paint if you use the CSS-keyframe variant noted below. For reduced-motion and no-JS visitors the §0 guards make everything visible immediately.

**Scroll range:** None. Hero is 100% load-time; optionally let the page scroll naturally, with no pinned/scrubbed hero hand-off. The title can leave normally.

**Placement assumption:** Typographic poster on the left, creator × brand media deck on the right (2–3 portrait tiles / front + back cards). The index badge sits above the headline; subcopy + CTAs under the headline; CLICK stamp overlaps the seam between the third headline line and the media deck.

#### Exact timeline (t = 0 when the hero choreography starts; all values in ms)

| Start | Element | Role | Motion | Duration / easing | Ends |
|---:|---|---|---|---|---:|
| 0 | Index badge / eyebrow (`Issue 01 · Creators × Brands`) | Decoration | Opacity 0→1 only | 240ms `EASE_OUT` | 240 |
| 60 | H1 line 1 | Lead | Mask reveal: inner `y: 112% → 0%` | 600ms `EASE_OUT` | 660 |
| 120 | H1 line 2 (contains orange highlight block) | Lead | Mask reveal: inner `y: 112% → 0%` | 600ms `EASE_OUT` | 720 |
| 180 | H1 line 3 (`We make it click.`) | Lead | Mask reveal: `y: 112% → 0%`; owns the longest line | 680ms `EASE_OUT` | 860 |
| 240 | Tile 1 (front pair) | Support | Wrapper `clip-path: inset(100% 0 0 0 → 0)` + inner image `scale 1.08→1` | clip 560ms; image 720ms `EASE_OUT` | 800 / 960 |
| 310 | Tile 2 (back pair) | Support | Same crop + scale | 560ms / 720ms | 870 / 1030 |
| 380 | Tile 3 (if 3-tile layout) | Support | Same crop + scale | 560ms / 720ms | 940 / 1100 |
| 340 | Subcopy | Support | Opacity 0→1, `y: 12px → 0` | 420ms `EASE_OUT` | 760 |
| 410 | CTA row | Support | Opacity 0→1, `y: 10px → 0` | 400ms `EASE_OUT` | 810 |
| 460 | CLICK stamp | Support / interactive | Opacity 0→1, `scale 0.92→1`, `y: 8→0` | 360ms `STAMP` | 820 |
| 520 | Hairline rule + micro proof meta under CTAs (if present) | Decoration | Rule `scaleX(0→1)` origin left; label opacity 0→1 | rule 420ms; label 240ms | 940 / 760 |

**Wave shape:** lines lead and overlap each other by ~480ms; tiles start arriving while line 3 is still rising; CTAs finish by 810ms; everything settles by **1.10s** (only the third tile image if present). Nav, grid lines, rules and margins are present at t = 0 — no chrome entrance. Unrelated hover/press states are live immediately.

**Initial / animate variants (Motion):**

```tsx
"use client";
import type { ReactNode } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;
const hero = { hidden: {}, show: {} };

const line = (delay: number, duration = 0.6) => ({
  hidden: { y: "112%" },
  show: { y: "0%", transition: { delay, duration, ease: EASE_OUT } },
});
const crop = (delay: number) => ({
  hidden: { clipPath: "inset(100% 0 0 0)" },
  show: { clipPath: "inset(0% 0 0 0)", transition: { delay, duration: 0.56, ease: EASE_OUT } },
});
const fadeUp = (delay: number, y = 12, duration = 0.42) => ({
  hidden: { opacity: 0, y },
  show: { opacity: 1, y: 0, transition: { delay, duration, ease: EASE_OUT } },
});
const stamp = {
  hidden: { opacity: 0, scale: 0.92, y: 8 },
  show: { opacity: 1, scale: 1, y: 0, transition: { delay: 0.46, duration: 0.36, ease: [0.34, 1.28, 0.64, 1] as const } },
};

export function HeroChoreography({ lines, tiles, children }: {
  lines: string[]; tiles: { src: string; alt: string }[]; children: ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div data-hero initial={reduce ? false : "hidden"} animate="show" variants={hero}>
      <motion.p data-hero-reveal variants={fadeUp(0, 0, 0.24)}>Issue 01 · Creators × Brands</motion.p>

      <h1>
        {lines.map((copy, i) => (
          <span key={copy} className="line-mask">
            <motion.span
              data-hero-reveal className="block"
              variants={line([0.06, 0.12, 0.18][i], i === 2 ? 0.68 : 0.6)}
            >
              {copy}
            </motion.span>
          </span>
        ))}
      </h1>

      <motion.div data-hero-reveal variants={fadeUp(0.34)}>{/* subcopy */}</motion.div>
      <motion.div data-hero-reveal variants={fadeUp(0.41, 10, 0.4)}>{/* CTAs */}</motion.div>
      <motion.div data-hero-reveal variants={stamp}>{children}</motion.div>

      {tiles.map((tile, i) => {
        const delay = 0.24 + i * 0.07;
        return (
          <motion.figure
            key={tile.src} data-hero-reveal variants={crop(delay)}
            className="relative aspect-[3/4] overflow-hidden rounded-[20px]"
          >
            <motion.div
              className="absolute inset-0"
              initial={reduce ? false : { scale: 1.08 }} animate={{ scale: 1 }}
              transition={{ delay, duration: 0.72, ease: EASE_OUT }}
            >
              <Image src={tile.src} alt={tile.alt} fill sizes="(min-width: 1024px) 220px, 160px" className="object-cover" />
            </motion.div>
          </motion.figure>
        );
      })}
    </motion.div>
  );
}
```

```css
.line-mask {
  display: block;
  overflow: clip;
  /* keep descenders and orange highlight blocks from being clipped */
  padding-block-end: 0.08em;
  margin-block-end: -0.08em;
}
```

**Performance notes:** Only `transform`, `opacity` and `clip-path` animate. No JS layout reads. Each line is one element; tiles are two nested transforms each. Under 1.1s total. `next/font` avoids a swap-driven line-wrap after the mask starts. For the absolute fastest LCP, the same table can be expressed as CSS keyframes with per-element `--d` delays inside `@media (prefers-reduced-motion: no-preference)` so it paints before hydration; the Motion version above is the 1:1 source of truth. Either way, no element is `opacity: 0` in the server HTML without the CSS guards in §0.

**Mobile fallback:** Same order and tokens, compressed: lines wrap naturally inside their masks (no fixed `<br>`), tiles become a 2-card stack or a 2-card contact-sheet row below the CTAs, skip inner image scale on `< 640px`, and drop tile 3. CLICK stamp enters at 420ms. Keep the poster edge-to-edge; don't shrink the CLICK disc below a 64px visual / 88px touch target.

**Reduced-motion fallback:** `initial={false}` on the parent and images; everything is at rest from first paint. The CSS override in §0 plus `MotionConfig reducedMotion="user"` guarantees visibility before hydration. No transforms, no clip masks, no stagger.

---

### Moment 2 — Signature: “Make it click” stamp

**Purpose:** Turn the brand's verbal hook into one physical, repeatable gesture. Pressing the big orange stamp cycles real creator × brand pairings, pulses the new pairing's verified proof line, and fires a short burst of ink/cream/gold sparks. It is the one place where the site is allowed to be playful — and it should still feel like a deliberate product interaction on the 100th press.

**Trigger:** Press (click, tap, Enter/Space) on a real `<button type="button">`. Not hover, not scroll, not page load. State updates instantly on activation; sparks are flourish only. No press-anywhere particles.

**Scroll range:** None. Fully usable at first paint; the button is never disabled while cards animate.

**Placement:** Overlapping the seam between the third headline line (`click.`) and the media deck, or top-right of the deck. Static at rest — no spinning ring text, no idle pulse.

#### Pairing data (verified only)

| # | Creator | Brand | Category | Proof line on ticket | Image |
|---:|---|---|---|---|---|
| 1 | Rachana Bijlani (`@rachna.bijlani`) | MuscleBlaze | Fitness & Nutrition | `15+ micro-creators · via partner agency` | `research/reels-cropped/rachana-muscleblaze.jpg` |
| 2 | Vashu Jain (`@vashu_jain_`) | HyugaLife | Wellness | `100+ creators managed in the HyugaLife program` | `research/reels-cropped/vashu-hyugalife.jpg` |
| 3 | Hardik Arora (`@hardik.aroraa`) | HyugaLife | Wellness | `6-month ongoing HyugaLife partnership` | `research/reels-cropped/hardik-hyugalife.jpg` |

- **Keep the “via partner agency” disclosure on the MuscleBlaze ticket or adjacent case card.**
- **Dr. Abhinav Garg's GLP-1 reel is real imagery, but the captured post tags `@theabsolutescience`, not Mosaic Wellness.** Use it as a “GLP-1 creator explainer” tile only, or get client confirmation before printing a Dr. Abhinav × Mosaic pairing.
- `LuckyFlexx × HK Vitals` is another captured collab (`Hkvitals.com`), but it is not a selected-work case and has no numeric proof; leave it out of the hero cycle.

#### Interaction spec

1. **Press:** CSS active state flattens the stamp's hard offset shadow and nudges it 2px down-right + `scale(0.965)` over 140ms. No hover scale.
2. **State:** `active = (active + 1) % 3` immediately. The three cards are always mounted; each card's slot is derived from `offset = (i - active + n) % n` — `0` front, `1` rear-right, `2` rear-left. They spring to their new slot; rapid presses retarget from the current position instead of waiting for an exit.
3. **Sparks:** On press (motion allowed), increment `burst`; 16 deterministic dashed sparks + one ring mount at the stamp center for 540ms, then unmount. Colors rotate ink → paper → gold. CSS only; no canvas, no rAF.
4. **Proof ticket / aria-live:** The pairing strip (creator, ×, brand, proof line) crossfades/rises 8px over 220ms; the proof number gets a tiny 1.04 pulse. A separate `aria-live="polite"` region announces “Now showing Vashu Jain with HyugaLife — 100+ creators managed in the HyugaLife program.” Do not count numbers here; that's Moment 4's job.
5. **Accessibility:** Native `<button>`; static `aria-label="Make it click: show the next creator and brand pairing"`; the visible label `CLICK` plus microcopy `NEXT PAIR` gives sighted context. Focus ring: 3px ink outline + 4px offset + 1px paper outer ring, visible on paper and ink. Non-active cards `aria-hidden`; non-active images empty alt. Burst wrapper `aria-hidden`. 120–190px circular hit target (min 88px on mobile).
6. **No idle loops:** No rotating circular text, no pulsing eyebrow dot, no auto-cycling pairings. The proof strip is the page's only continuous loop.

```tsx
"use client";
import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

type Pair = { creator: string; brand: string; image: string; alt: string; proof: string };

const SPARKS = Array.from({ length: 16 }, (_, i) => ({
  angle: i * 22.5 + (i % 2 ? 5 : -4),
  reach: 84 + (i % 4) * 18,
  color: ["var(--ink)", "var(--paper-soft)", "var(--gold)"][i % 3],
}));

export function ClickStamp({ pairs }: { pairs: Pair[] }) {
  const [active, setActive] = useState(0);
  const [burst, setBurst] = useState(0);
  const reduce = useReducedMotion();
  const calm = !!reduce; // in the app, use shared useMotionPrefs().reduced (OS + manual toggle)
  const current = pairs[active];

  const onActivate = () => {
    setActive((i) => (i + 1) % pairs.length); // state first, on activation
    if (!calm) setBurst((b) => b + 1);        // flourish only
  };

  return (
    <div className="relative">
      <button type="button" onClick={onActivate} className="click-stamp relative isolate grid size-[clamp(7.5rem,15vw,11rem)] place-items-center rounded-full bg-signal text-ink"
        aria-label="Make it click: show the next creator and brand pairing">
        <span className="font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-extrabold uppercase leading-none tracking-[-0.05em]">Click</span>
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-ink/70">Next pair</span>
        {!calm && burst > 0 ? (
          <span key={burst} aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-10">
            {SPARKS.map((s, i) => (
              <i key={i} className="spark-dash" style={{ "--a": `${s.angle}deg`, "--r": `${s.reach}px`, "--c": s.color } as CSSProperties} />
            ))}
            <i className="spark-ring" />
          </span>
        ) : null}
      </button>

      {/* 3 always-mounted cards; slot by offset */}
      <div className="relative mt-8 h-[300px] w-[220px]">
        {pairs.map((pair, i) => {
          const slot = (i - active + pairs.length) % pairs.length; // 0 active, 1 right, 2 left
          return (
            <motion.figure
              key={pair.creator} aria-hidden={slot !== 0 || undefined}
              className="absolute inset-0 overflow-hidden rounded-[20px] bg-ink shadow-xl"
              style={{ zIndex: slot === 0 ? 30 : 20 - slot }}
              animate={calm
                ? { opacity: slot === 0 ? 1 : 0, x: 0, y: 0, rotate: 0, scale: 1 }
                : {
                    x: slot === 0 ? 0 : slot === 1 ? 28 : -28,
                    y: slot === 0 ? 0 : 18,
                    rotate: slot === 0 ? 0 : slot === 1 ? 4 : -4,
                    scale: slot === 0 ? 1 : 0.94,
                    opacity: slot === 0 ? 1 : 0.55,
                  }}
              transition={calm ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 32, mass: 0.7 }}
            >
              <Image src={pair.image} alt={slot === 0 ? pair.alt : ""} fill sizes="(min-width: 1024px) 220px, 180px" className="object-cover" />
            </motion.figure>
          );
        })}
      </div>

      <div className="mt-4 rounded-[16px] border border-ink/15 bg-paper-soft px-4 py-3" aria-live="polite" aria-atomic="true">
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink/55">
          {String(active + 1).padStart(2, "0")} / {String(pairs.length).padStart(2, "0")} · {current.brand}
        </p>
        <p className="mt-1 font-display text-lg font-extrabold uppercase leading-tight tracking-[-0.03em]">
          {current.creator} <span className="text-signal">×</span> {current.brand}
        </p>
        <p className="mt-1 text-sm font-semibold text-ink/70">{current.proof}</p>
      </div>
    </div>
  );
}
```

```css
.click-stamp {
  box-shadow: 5px 5px 0 var(--ink);
  transition: background-color 180ms ease, box-shadow 140ms ease, transform 140ms ease;
}
@media (hover: hover) and (pointer: fine) {
  .click-stamp:hover { background: #ff5a2c; box-shadow: 2px 2px 0 var(--ink); }
}
.click-stamp:active { transform: translate(3px, 3px) scale(0.965); box-shadow: 0 0 0 var(--ink); }
.click-stamp:focus-visible { outline: 3px solid var(--ink); outline-offset: 4px; box-shadow: 0 0 0 6px var(--paper), 5px 5px 0 var(--ink); }

.spark-dash {
  position: absolute; left: 50%; top: 50%; width: 14px; height: 3px; margin: -1.5px 0 0 -7px;
  border-radius: 999px; background: var(--c); pointer-events: none;
  animation: spark 540ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
@keyframes spark {
  0% { opacity: 1; transform: rotate(var(--a)) translateX(8px) scaleX(0.4); }
  65% { opacity: 1; }
  100% { opacity: 0; transform: rotate(var(--a)) translateX(var(--r)) scaleX(1); }
}
.spark-ring {
  position: absolute; left: 0; top: 0; width: 24px; height: 24px; margin: -12px 0 0 -12px;
  border: 2px solid var(--ink); border-radius: 999px; pointer-events: none;
  animation: spark-ring 480ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
@keyframes spark-ring { to { opacity: 0; transform: scale(2.8); } }
@media (prefers-reduced-motion: reduce) {
  .click-stamp { transition: background-color 180ms ease; }
  .click-stamp:active { transform: none; }
  .spark-dash, .spark-ring { display: none; }
}
```

**Performance notes:** Three small images already in the hero, no layout animation. Card swaps use a single spring transform/opacity per card; React state changes once per press. Sparks are 16 inline elements with one shared compositor keyframe and a hard 540ms lifetime. No canvas, no per-frame React state, no rAF. The stamp and cards stay within a `contain: layout paint`-safe stage; don't put `will-change` on all cards permanently.

**Mobile fallback:** Same button, tap works natively. Card stack scales down (2 peeks at ±20px). Reduce spark reach to ~68–90px or keep 16 — it's still tiny. Proof ticket stacks below the deck and stays fully readable. No hover-only content. If layout is tight, the pairing ticket can sit above the deck.

**Reduced-motion fallback:** `calm` is true → no sparks, no card spring, no stamp scale; cards crossfade in place (`duration: 0` opacity swap) and the pairing text updates immediately. The button **remains enabled and functional**; only the flourish is disabled. `aria-live` still announces the new pairing, so non-visual feedback is preserved.

---

### Moment 3 — Kinetic proof strip: the only marquee on the page

**Purpose:** One continuous line of substantiated proof that gives the eye a pulse between the hero and the work. It replaces the usual logo-wall-plus-three-tickers habit with one confident editorial band: brands, numbers and stance separated by orange asterisks.

**Trigger:** Continuous CSS `linear` loop while in view; pauses on hover, on keyboard focus inside the strip, and when offscreen. Nothing JS-driven per frame.

**Scroll range:** None (constant motion). Offscreen pause is driven by `useInView` toggling `data-paused`, plus CSS when hidden. If the tab is backgrounded, browsers throttle animations; no special handling needed.

**Placement:** Full-bleed ink band at the top or bottom of the Proof band (or between hero and Proof). Keep one copy of the logo tiles as static elements if desired; do **not** make them a second marquee.

**Content (7 facts, one line):**  
`HYUGALIFE — 100+ CREATORS` ✳ `MUSCLEBLAZE — 15+ MICRO-CREATORS · VIA PARTNER AGENCY` ✳ `FLIPKART — LIVE COMMERCE` ✳ `MOSAIC WELLNESS — GLP-1 CAMPAIGN` ✳ `50+ BRANDS` ✳ `6 VERTICALS` ✳ `DIRECT TO EXECUTION` ✳

```tsx
"use client";
import { useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";

const ITEMS = [
  "HyugaLife — 100+ creators",
  "MuscleBlaze — 15+ micro-creators · via partner agency",
  "Flipkart — live commerce",
  "Mosaic Wellness — GLP-1 campaign",
  "50+ brands",
  "6 verticals",
  "Direct to execution",
];

export function ProofMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "120px 0px" });
  const reduce = useReducedMotion();

  return (
    <section aria-label="Conbray proof at a glance" className="bg-ink text-paper">
      <div
        ref={ref} tabIndex={0} role="group"
        aria-label="Proof ticker. Hover or focus to pause."
        className="marquee-shell"
        data-paused={!inView || undefined}
        data-calm={reduce || undefined}
      >
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className={`marquee-copy${copy ? " marquee-copy--dup" : ""}`} aria-hidden={copy === 1 || undefined}>
              {ITEMS.map((item) => (
                <li key={item}>
                  {item}
                  <span aria-hidden="true" className="sep">✳</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
```

```css
.marquee-shell {
  overflow: hidden;
  padding-block: 15px;
  background: var(--ink);
  color: var(--paper);
  outline: none;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 3%, #000 97%, transparent);
  mask-image: linear-gradient(to right, transparent, #000 3%, #000 97%, transparent);
}
.marquee-shell:focus-visible { outline: 2px solid var(--gold); outline-offset: -4px; }
.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 38s linear infinite;
  will-change: transform;
}
.marquee-copy { display: flex; flex-shrink: 0; align-items: center; margin: 0; padding: 0; list-style: none; }
.marquee-copy li {
  display: flex; align-items: center; white-space: nowrap;
  padding-left: 28px;
  font-family: var(--font-display), sans-serif; font-weight: 800; text-transform: uppercase;
  font-size: clamp(1rem, 1.9vw, 1.5rem); letter-spacing: -0.03em; line-height: 1.1;
}
.sep { margin-left: 28px; color: var(--signal); font-family: var(--font-sans), sans-serif; }

.marquee-shell:hover .marquee-track,
.marquee-shell:focus-within .marquee-track,
.marquee-shell[data-paused] .marquee-track { animation-play-state: paused; }

@keyframes marquee { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(-50%, 0, 0); } }

@media (max-width: 639px) { .marquee-track { animation-duration: 30s; } }

/* Intentional reduced-motion end state: static wrapped proof list, one copy */
@media (prefers-reduced-motion: reduce) {
  .marquee-shell { -webkit-mask-image: none; mask-image: none; }
  .marquee-track { display: block; width: auto; animation: none; transform: none; will-change: auto; }
  .marquee-copy--dup { display: none; }
  .marquee-copy { flex-wrap: wrap; padding: 12px 20px; row-gap: 4px; white-space: normal; }
  .marquee-copy li { white-space: normal; padding-left: 0; padding-right: 18px; }
  .sep { margin-left: 18px; }
}
.marquee-shell[data-calm] .marquee-track { animation: none; transform: none; }
.marquee-shell[data-calm] .marquee-copy--dup { display: none; }
.marquee-shell[data-calm] .marquee-copy { flex-wrap: wrap; padding: 12px 20px; row-gap: 4px; white-space: normal; }
.marquee-shell[data-calm] .marquee-copy li { white-space: normal; }
```

**Performance notes:** 14 `<li>` total (two copies × 7 items), one transform on one track, GPU/compositor friendly, zero JS per frame. CSS `linear` is the correct curve for constant motion. `useInView` causes at most two renders (pause offscreen → resume). Keep the two copies identical with separators inside each `<li>` so `-50%` lands exactly on a seam. The duplicate copy is `aria-hidden`; the first copy is the readable list. `tabIndex={0}` + `role="group"` + label makes the strip focusable so keyboard users can pause it; `:focus-within` catches focusable children if the item set later includes links; the gold inset focus ring stays visible on ink.

**Mobile fallback:** Same single-row strip, slightly tighter padding and 30s duration (track width shrinks with the smaller display size, so speed stays ~70–80 px/s). No drag physics, no scroll-velocity skew, no second row. The edge mask is optional on small screens; it keeps text clear of the viewport edges.

**Reduced-motion fallback:** The duplicate copy is removed from layout; the one copy wraps as a static checklist-style proof block on ink, no mask, no transform, no animation. The JS `data-calm` rules mirror the media query for the manual “Reduce motion” toggle. Reading order and facts are unchanged.

**One-loop rule:** This strip is the page's only marquee. If the Creators band uses a giant outline line, render it static. If the blueprint's logo row or hero ticker wants to loop too, cut it or keep it static; multiple auto-scrolling bands turn a studio site into a stock ticker.

---

### Moment 4 — Case files: crop reveal + hover veil + verified counters only

**Purpose:** Make the work feel like physical case files sliding onto the desk, then let verified outcomes land with weight. The card itself stays calm; the image is what opens and reacts. Numbers count only when they are real and only inside their own stat.

**Trigger:**
- **Reveal:** `whileInView` once per media panel (`amount: 0.3`); wrapper clip opens `inset(100% 0 0 0) → inset(0)`, 720ms `EASE_OUT`; inner image settles `scale 1.08 → 1.02`, 880ms. No parent fade/rise.
- **Hover / focus:** pointer `:hover` inside `@media (hover: hover) and (pointer: fine)`; keyboard `:focus-visible` on the card link gets the same veil state. Image zooms `1.02 → 1.07` (700ms); orange veil slides up `translateY(101%) → 0` (360ms). The card itself does not move, lift or scale.
- **Counters:** `useInView({ once: true, amount: 0.6 })` on each stat; 1.1s `EASE_OUT` count; only numeric, verified facts.
- **Exit:** 280ms reverse on the image zoom and veil; once only for the clip reveal, so scrolling back never replays it.

**Scroll range:** Clip trigger fires when ~30% of the media enters; the 720/880ms entrance overlaps normal scroll across roughly 55–75% of a viewport of travel. No pin, no scrub. Counter runs once when the stat is 60% visible.

```tsx
"use client";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function CaseMedia({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      data-motion-reveal
      className="case-media relative h-full overflow-hidden rounded-[24px]"
      initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }}
      whileInView={{ clipPath: "inset(0% 0 0 0)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.72, ease: EASE_OUT }}
    >
      {/* next/image inside; no Motion transform on the <img> itself so CSS hover can own scale */}
      {children}
      <span aria-hidden="true" className="case-veil">Read the case file ↗</span>
    </motion.div>
  );
}
```

```css
/* Put .group on the card <Link>; .case-media is the image wrapper */
.case-media img {
  transform: scale(1.02);
  transition: transform 700ms var(--ease-out-expo);
}
.case-veil {
  position: absolute; inset: auto 0 0 0; z-index: 2;
  display: flex; align-items: center; justify-content: space-between;
  padding: 13px 16px;
  background: var(--signal); color: var(--ink);
  font-family: var(--font-dm-mono), monospace; font-size: 0.68rem;
  letter-spacing: 0.14em; text-transform: uppercase;
  transform: translateY(101%);
  transition: transform 360ms var(--ease-out-expo);
  pointer-events: none;
}
@media (hover: hover) and (pointer: fine) {
  .group:hover .case-media img { transform: scale(1.07); }
  .group:hover .case-veil { transform: translateY(0); }
}
.group:focus-visible .case-media img { transform: scale(1.05); }
.group:focus-visible .case-veil { transform: translateY(0); }

@media (prefers-reduced-motion: reduce) {
  .case-media { clip-path: none !important; }
  .case-media img { transform: none !important; transition: none; }
  .case-veil { display: none; }
}
```

**Verified-number counter (ref-driven, stable width, SSR-safe):**

```tsx
"use client";
import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function Stat({ to, suffix = "", duration = 1.1 }: { to: number; suffix?: string; duration?: number }) {
  const boxRef = useRef<HTMLSpanElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(boxRef, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const final = `${to}${suffix}`;

  // Arm at 0 after mount, while the stat is still below the fold (SSR / no-JS shows final value).
  useEffect(() => {
    const el = numRef.current;
    if (!el) return;
    if (reduce) { el.textContent = final; return; }
    el.textContent = `0${suffix}`;
  }, [reduce, final, suffix]);

  useEffect(() => {
    const el = numRef.current;
    if (!el || !inView || reduce || to === 0) return;
    const controls = animate(0, to, {
      duration, ease: EASE_OUT,
      onUpdate: (v) => { el.textContent = `${Math.round(v)}${suffix}`; },
      onComplete: () => { el.textContent = final; },
    });
    return () => controls.stop();
  }, [inView, reduce, to, suffix, duration, final]);

  return (
    <span ref={boxRef} className="relative inline-grid tabular-nums">
      <span ref={numRef} aria-hidden="true" className="col-start-1 row-start-1">{final}</span>
      <span className="sr-only">{final}</span>
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">{final}</span>
    </span>
  );
}
```

**Verified metric allowlist (the only numbers that may count):**

| Where | Display | Count? | Notes |
|---|---|---|---|
| Proof band | `50+` brands worked with | Yes, 0→50 | Verified original-site claim; keep client sign-off |
| Proof band | `6` verticals | Yes, 0→6 | Or static; low value in animating |
| HyugaLife case / Proof | `100+` creators managed | Yes, 0→100 | “In HyugaLife's ongoing program alone” |
| HyugaLife case | `6 mo` ongoing partnership | Yes, 0→6 + ` mo` if rendered as a standalone stat | If it already appears as a phrase, leave static |
| MuscleBlaze case | `15+` micro-creators | Yes, 0→15 | Keep “via a partner agency” adjacent |
| Flipkart case | `Live`, `Ongoing`, `Long-term` | **No** | Words, static; no published numeric outcome |
| Mosaic Wellness case | `GLP-1`, `Multi-creator`, `Credibility` | **No** | Never invent reach/engagement/ROAS/weight-loss outcomes |
| Process / indices | `01–04`, `01/04` | **No** | Static indices; rail swap only (Moment 5) |
| “Layers” stat | `0` | **No** | `0 → 0` is theatre; display immediately or use the word `Direct` |

**Performance notes:** Clip reveal and image echo are one-shot; hover zoom is CSS transform on the image only; no JS on hover. The counter writes `textContent` directly via ref — zero React renders per frame — and the invisible sizer fixes the final width so neighboring layout never shifts. `tabular-nums` keeps digit widths calm where the display font supports it. `prefers-reduced-motion` skips the count and shows the final value. For the no-JS/reduced guard, `[data-motion-reveal]` resets `clip-path` so media are never left invisible.

**Mobile fallback:** Clip reveal stays (it's cheap and looks great on one-column cards); shorten to 520ms and skip the inner image scale on coarse pointers. Hover veil never appears on touch; the persistent “Read the case file” row + arrow remains the affordance. Whole card is a single `<Link>` with ≥ 44px target. Counters run once when the stat enters; total count time 0.9s.

**Reduced-motion fallback:** No clip, no image scale, no hover zoom, no veil slide; numbers render final immediately. Opacity/color hover states on the card remain (they aid comprehension). The CSS `clip-path: none !important` rule also covers first paint before hydration.

---

### Moment 5 — Process: “One thread, four stops”

**Purpose:** Make “no hand-offs, no layers” physically legible. One orange thread runs continuously through Brief → Shortlist → Execute → Report; the step it reaches lights up, and a sticky rail counts `01 → 04`. This is calmer and less scroll-trapping than four pinned stacking cards, and it works on mobile as a single ruled timeline.

**Trigger:** Scroll progress through the four-step list. Line fill is scroll-linked; step changes fire at four thresholds; accent transitions run 220–360ms. No click, no pin, no scroll-jacking.

**Scroll range:** `useScroll({ target: listRef, offset: ["start 65%", "end 80%"] })` — the thread starts filling when the list top reaches 65% of the viewport and completes when the list bottom reaches 80%. Each step row is `min-height: clamp(15rem, 34svh, 20rem)` (total list ≈ 140–160vh). Left rail is `position: sticky; top: 7rem` for the list duration only; section flows normally afterward.

| Progress | Active step | Thread | Accent |
|---:|---|---|---|
| 0.00–0.25 | 01 Brief | 0→25% | Rail counter `01`, node + underline for step 01 |
| 0.25–0.50 | 02 Shortlist | 25→50% | Counter swaps to `02`, step 02 underline draws 360ms |
| 0.50–0.75 | 03 Execute | 50→75% | Counter `03`, step 03 activates |
| 0.75–1.00 | 04 Report | 75→100% | Counter `04`, step 04 activates; thread stays full |

```tsx
"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function ProcessThread({ steps }: { steps: { number: string; title: string; body: string; deliverable: string }[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const calm = !!reduce; // use shared useMotionPrefs().reduced in the app
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 65%", "end 80%"] });
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (calm) return;
    const next = Math.min(steps.length - 1, Math.max(0, Math.floor(p * steps.length)));
    setActive((prev) => (prev === next ? prev : next)); // re-render only at 3 thresholds
  });

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
      <aside className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
        <p className="label text-signal-deep">How it runs</p>
        <h2 className="section-title mt-4">Brief to report, in four steps.</h2>
        <p className="mt-5 max-w-[26rem] text-ink/70">One team, one thread — no hand-offs.</p>
        <div className="mt-8 hidden items-baseline gap-3 lg:flex" aria-hidden="true">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={active}
              initial={calm ? false : { y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={calm ? { opacity: 0, transition: { duration: 0 } } : { y: -18, opacity: 0 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              className="font-display text-7xl font-extrabold leading-none tracking-[-0.06em] text-signal"
            >
              {steps[active].number}
            </motion.span>
          </AnimatePresence>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink/50">
            / {String(steps.length).padStart(2, "0")} · {steps[active].title}
          </span>
        </div>
      </aside>

      <div className="relative lg:col-span-8">
        <span aria-hidden="true" className="absolute left-[5px] top-0 h-full w-0.5 bg-ink/15" />
        <motion.span
          aria-hidden="true"
          className="absolute left-[5px] top-0 h-full w-0.5 origin-top bg-signal"
          style={{ scaleY: calm ? 1 : scrollYProgress }}
        />
        <ol ref={listRef}>
          {steps.map((step, i) => (
            <li
              key={step.number}
              data-reached={calm || i <= active ? "" : undefined}
              className="process-step relative min-h-[clamp(15rem,34svh,20rem)] py-12 pl-10 md:py-14"
            >
              <span aria-hidden="true" className="process-node absolute left-0 top-[3.55rem] size-[11px] rounded-full" />
              <p className="label text-ink/45">{step.number}</p>
              <h3 className="process-title mt-3 inline-block font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.05em]">
                {step.title}
              </h3>
              <p className="mt-4 max-w-[34rem] text-[1.02rem] leading-relaxed text-ink/70">{step.body}</p>
              <p className="mt-4 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-ink/50">
                You get: {step.deliverable}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
```

```css
.process-node {
  background: var(--paper);
  border: 2px solid rgba(17, 17, 16, 0.28);
  transition: background-color 180ms ease, border-color 180ms ease;
}
.process-step[data-reached] .process-node { background: var(--signal); border-color: var(--signal); }

.process-title::after {
  content: ""; display: block; height: 3px; margin-top: 0.06em;
  background: var(--signal); transform: scaleX(0); transform-origin: left center;
  transition: transform 360ms var(--ease-out-expo);
}
.process-step[data-reached] .process-title::after { transform: scaleX(1); }

@media (prefers-reduced-motion: reduce) {
  .process-node, .process-title::after { transition: none; }
  .process-title::after { transform: scaleX(1); }
}
```

**Performance notes:** One `useScroll` listener + one `scaleY` on a 2px line with `transform-origin: top`; React re-renders at most 3 times as the active step changes. No pinning, no spacer height, no layout animation, no scroll-velocity rAF. The rail counter swaps a whole number (vertical y ±18px + opacity, 240ms) rather than rolling characters. All step copy is visible and legible throughout; the active state only adds the node fill, title underline and rail counter, so there is never a “read the step after its animation finishes” delay.

**Mobile fallback:** Below `lg`, the aside stacks above the list (not sticky), the giant counter is hidden, and the four steps sit on the same vertical thread with the line filling as you scroll. Node/underline transitions stay; no pinning and no scroll trapping. Touch scrolling and reading are unaffected. If you want less motion on low-end phones, swap the scroll-linked fill for per-step `whileInView` once (line segment/underline 320ms); the markup stays identical.

**Reduced-motion fallback:** `calm` freezes active state at step 01 and forces the thread to full height; all four rows get `data-reached` so nodes, underlines and numbers are in their completed state. The rail shows a static counter; no number swap, no scroll-linked fill. Content is identical.

**If the build keeps stacked sticky cards:** keep CSS sticky, but let JS touch only the scale of covered cards (`1 − 0.035 × cards above`) and drop any per-card fade-up entrance. Stacking is more expensive and needs a taller scroll region; the thread treatment is recommended instead.

---

### Moment 6 — Closing: giant wordmark reveal + one magnetic CTA

**Purpose:** End with a signature, not a fade. The footer's giant `CONBRAY.` rises into register like the closing line of a poster, and a single closing CTA gently leans toward the cursor on fine pointers. This is the last emotional beat — confident, quiet, and on-brand.

**Trigger:**
- **Wordmark:** scroll-linked rise as the footer strip enters (`useScroll` on the strip; `y: 36% → 0%` over the first 70% of its travel). It has landed before the true page bottom, so the final resting state is seen even on short screens.
- **Magnetic CTA:** pointer moves within a static padded zone around the one closing `Start a campaign` CTA (mouse pointer type only, reduced motion off). State resets with a spring on pointer leave. Keyboard focus simply shows the focus ring; no movement on focus.

**Scroll range:** Footer wordmark wrapper `offset: ["start end", "end end"]` → p = 0 when wrapper top meets viewport bottom; p = 1 when wrapper bottom meets viewport bottom at page end. `y = useTransform(p, [0, 0.7], ["36%", "0%"])`. Magnetic CTA: no scroll coupling.

```tsx
"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 0.7], ["36%", "0%"]);

  return (
    <div ref={ref} aria-hidden="true" data-motion-reveal className="overflow-hidden bg-ink px-3 pt-2">
      <motion.p
        style={reduce ? undefined : { y }}
        className="select-none whitespace-nowrap text-center font-display text-[clamp(4.25rem,18.5vw,17rem)] font-extrabold uppercase leading-[0.78] tracking-[-0.075em] text-paper"
      >
        Conbray<span className="text-signal">.</span>
      </motion.p>
    </div>
  );
}
```

```tsx
"use client";
import { useRef, type PointerEvent, type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useSpring } from "motion/react";

export function MagneticCta({ href, children }: { href: string; children: ReactNode }) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 260, damping: 22, mass: 0.5 });
  const y = useSpring(0, { stiffness: 260, damping: 22, mass: 0.5 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse" || !zoneRef.current) return;
    const r = zoneRef.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    x.set(Math.max(-8, Math.min(8, dx * 0.22)));
    y.set(Math.max(-6, Math.min(6, dy * 0.22)));
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <div ref={zoneRef} onPointerMove={onMove} onPointerLeave={reset} className="inline-block p-3 -m-3">
      <motion.div style={reduce ? undefined : { x, y }}>
        <Link href={href} className="btn btn-signal">{children}</Link>
      </motion.div>
    </div>
  );
}
```

**Performance notes:** The wordmark reveal is a single transform on one text element, driven by scroll progress; no blur, filter, clip or per-frame React state. The magnetic CTA reads its rect on `pointermove` only while a mouse is over/near the CTA; the 12px padded static zone is larger than the 8px max pull, so the visual button moves toward the pointer without the pointer falling off its own target (no edge flicker). Apply magnetic behavior to **one** closing CTA on the page — nav links, footer links, cards and form submit stay still. Wordmark is decorative (`aria-hidden`); accessible brand naming lives in the footer copy/Wordmark component above.

**Mobile fallback:** Wordmark render static at rest below 768px (or run a one-shot `whileInView` `y: 26%→0` 600ms if you want a little arrival); magnetic effect never engages for touch/pen (`e.pointerType !== "mouse"`). The CTA keeps its 140ms press state and 48px+ height. The wordmark scales edge-to-edge via `clamp()` and never wraps.

**Reduced-motion fallback:** Wordmark renders at rest immediately (`style={undefined}`, no scroll transform; CSS `[data-motion-reveal]` override handles pre-hydration); magnetic offsets are never set, and no spring runs. Color-only hover/focus feedback and the static final wordmark remain. If the manual reduce toggle flips while the pointer is inside the zone, `x/y` should be reset in the shared prefs hook.

---

## 3. Five anti-patterns to avoid

1. **Marquee sprawl + perpetual idle loops.** A logo marquee, a hero ticker, a creators marquee, a scroll-velocity skew, a spinning stamp ring, a pulsing eyebrow dot, a looping blur headline. Individually cute; together, wallpaper. Motion stops signaling importance when everything moves forever.  
   **Rule:** one continuous loop (the proof strip). Everything else static until the user acts or scrolls it into view; loops pause offscreen; no rotating ring or pulsing dot.

2. **Fade-up-everything.** Wrapping every section, card and child in `Reveal` (`opacity 0 → 1`, `y 26 → 0`) so the page looks like a template and nothing is visible until scrolled or hydrated. It stacks parent + child entrances and makes content feel withheld.  
   **Rule:** static, visible layout; one specific reveal per section — a line mask, a crop, a rule, a thread. If a section already enters, its children arrive with it.

3. **Library cosplay instead of a material idea.** Dropping in GSAP SplitText for per-character hero type, WebGL2 MagnetLines with thousands of shader lines, per-click canvases, 3D page crumples or a 3D book because the demo looked good. That is dependency and GPU weight borrowed from someone else's concept.  
   **Rule:** line masks in CSS/Motion, 16 DOM sparks, caption crops, one CSS marquee. No GSAP, no WebGL, no Three.js, no Lenis. Every effect must be explainable in one sentence of Conbray's material metaphor.

4. **Dishonest numbers or unstable counters.** Counting up `Multi-creator`, `GLP-1`, `Live`, `Ongoing`, or invented reach/ROAS/engagement; pairing Dr. Abhinav with Mosaic or calling MuscleBlaze a wholly Conbray-run campaign without the partner-agency disclosure; starting at the SSR final value, snapping to 0 mid-view, and shifting layout as digits grow.  
   **Rule:** verified allowlist only; words stay static; final value in markup/SR text; arm at 0 below the fold, write via ref, reserve final width with a sizer, and skip counting entirely under reduced motion.

5. **Click-blocking, target-moving, motion-only interaction.** Using `AnimatePresence mode="wait"` so every press waits for the old card to exit; locking the CLICK button while cards animate; disabling the whole button under reduced motion instead of just the flourish; magnetic buttons that slide out from under the cursor or jitter at edges; hover-only labels on touch; server HTML stuck at `opacity: 0` when JS fails.  
   **Rule:** state changes on activation; retargetable springs (or whole-card crossfades under reduced motion); static padded magnetic zone with one CTA; hover gated by fine pointer + mirrored on `:focus-visible`; reduced-motion CSS + `<noscript>` guards; the CLICK control remains fully operable for keyboard and screen readers in every mode.

---

## 4. Applying this to the current WIP (snapshot at time of writing)

| File / area | Current observation | Recommended change |
|---|---|---|
| `components/home/hero.tsx` + `app/globals.css` | CSS `hero-line` reveals lines 2+3 together (`.hero-line-2`), `.hero-fade` starts all copy at 0.32s, `.spin-slow` ring and `.pulse-dot` loop forever, front card uses `AnimatePresence mode="wait"`, hero data includes Dr. Abhinav × Mosaic | Use the §1 timeline (lines at 60/120/180ms, tiles at 240/310/380ms, CTA 410ms, stamp 460ms). Make ring and dot static. Swap `mode="wait"` for always-mounted slotted cards or `popLayout`. Use the verified 3-pair allowlist; label/confirm Dr. Abhinav before pairing with Mosaic. Add the verified proof line to the ticket. |
| `components/count-up.tsx` | `useMotionValue(value)` renders final value, then sets `0` only after `inView` → visible final-to-zero jump; `motion.span` updates through React | Arm to `0` after mount (while below fold), animate directly to `numRef.textContent`, add final-value sizer + SR-only final. Keep `value === 0` static. |
| `components/home/proof-band.tsx` / `.marquee` CSS | Marquee is not focusable (`:focus-within` rarely triggers), no offscreen pause, duplicate copy not handled, reduced-motion wrap only via global override | Add the focusable `.marquee-shell` proof strip above; pause via `data-paused` + `useInView`; mark duplicate copy `aria-hidden` + hide it under reduced motion; keep this as the only loop. |
| `components/home/work-section.tsx` | Whole cards wrapped in `Reveal` fade-up; images use CSS hover zoom already; `100+` and `6 mo` static | Remove card-level fade-up; add media clip reveal + orange hover veil; use `Stat` for `100+`, `6 mo`, `15+` only; keep Mosaic/Flipkart metrics as static words. |
| `components/home/verticals.tsx` / `services.tsx` | Vertical tiles and service media already use CSS hover scale/opacity — fine as accents; don't add scroll choreography to them | Leave verticals quiet; no second marquee on the Creators band; if a Process section is added, use “One thread, four stops” rather than stacked pinned cards. |
| `components/site-footer.tsx` | Giant `CONBRAY` is static at 7% opacity; footer CTA is static | Raise the wordmark to a real paper-colour signature with the §6 scroll reveal; make the single footer `Start a campaign` CTA magnetic on fine pointers. |

---

## 5. Acceptance checks (normal + reduced motion)

- **Hero:** text, CTAs and image tiles visible at t=0 with reduced motion or JS disabled; CTA clickable before its entrance finishes; lines finish before 0.9s; all motion settles by 1.1s; no spinning/pulsing loops.
- **CLICK stamp:** 5 rapid presses in 1 second end on the correct pairing, never disabled, never queued; keyboard Enter/Space works; focus ring visible on paper and over images; `aria-live` announces the new pair; reduced motion → no sparks, cards swap in place, button still works.
- **Proof strip:** pauses on hover and keyboard focus; no rAF while offscreen; one copy read by AT; reduced motion shows a wrapped static list with no clipped text at 320px; it is the only marquee on the page.
- **Case files:** image reveals once; hover veil only on fine pointers; focus-visible mirrors it; counts show only allowlisted numbers; final width reserved (CLS 0); reduced motion shows final numbers immediately.
- **Process:** thread fills `start 65% → end 80%`; active step changes at 25/50/75%; no layout shift, no pin; reduced motion shows full thread + all accents; mobile scrolls normally.
- **Footer:** wordmark settles before page bottom; magnetic pull ≤ 8px, resets on leave, ignored for touch/pen and reduced; no pointerleave flicker; keyboard focus ring unaffected; reduced/no-JS shows wordmark at rest.
- **Global:** test at 360, 390, 768, 1024, 1440px; OS reduced motion on; manual reduce toggle; JS blocked; keyboard-only; Lighthouse mobile Performance ≥ 90, CLS ≤ 0.03, INP ≤ 200ms.

---

### Sources inspected (2026-12-30)

- React Bits: `https://reactbits.dev/` · `https://reactbits.dev/llms.txt` · category pages `/c/text-animations`, `/c/animations`, `/c/components`, `/c/micro` · GitHub `DavidHDev/react-bits` `src/content/TextAnimations/{SplitText,BlurText,CountUp,RotatingText}`, `Animations/{ClickSpark,LogoLoop}`, `TextAnimations/ScrollVelocity`, `Backgrounds/MagnetLines` (current source).
- landing.love: `https://www.landing.love/` · `/effect/scroll-animation/` · `/effect/text-animation/` · `/effect/image-animation/` · `/sites/nika-agency/` · `/sites/thefold/` · `/sites/jjangik/`.
- Emil Kowalski: `https://github.com/emilkowalski/skills` · `skills/emil-design-eng/{SKILL,TECHNIQUES,RECIPES}.md` · `skills/choreograph/SKILL.md` · `skills/improve-animations/{SKILL,PERFORMANCE,INTERRUPT}.md` · `ui-cheatsheet.md` · `performance-cheatsheet.md`.
- Impeccable: `https://github.com/pbakaus/impeccable` · `DESIGN.md` · `skill/SKILL.src.md` · `skill/reference/{animate,delight,overdrive}.md`.
