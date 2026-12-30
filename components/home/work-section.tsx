import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart } from "@phosphor-icons/react/dist/ssr";
import { CASES, type CaseStudy } from "@/lib/content";
import { Reveal } from "@/components/reveal";

function getCase(slug: string): CaseStudy {
  const item = CASES.find((entry) => entry.slug === slug);
  if (!item) throw new Error(`Missing case: ${slug}`);
  return item;
}

const hyuga = getCase("hyugalife");
const gritzo = getCase("gritzo");
const mosaic = getCase("mosaic-wellness");
const flipkart = getCase("flipkart");
const muscleblaze = getCase("muscleblaze");
const TOTAL = String(CASES.length).padStart(2, "0");

function CaseArrow({ tone = "ink" }: { tone?: "ink" | "paper" | "yellow" }) {
  const styles =
    tone === "paper"
      ? "border-paper/30 text-paper group-hover:bg-paper group-hover:text-ink"
      : tone === "yellow"
        ? "border-gold/40 text-gold group-hover:bg-gold group-hover:text-ink"
        : "border-ink/25 text-ink group-hover:bg-signal group-hover:border-signal group-hover:text-ink";

  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:rotate-45 ${styles}`}
    >
      <ArrowUpRight size={19} weight="bold" />
    </span>
  );
}

export function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-heading" className="section-pad scroll-mt-4 bg-paper">
      <div className="container-x">
        <Reveal className="max-w-[62rem]">
          <h2 id="work-heading" className="section-title">
            Proof, not <span className="text-signal">promises.</span>
          </h2>
          <p className="mt-5 max-w-[40rem] text-pretty text-[1.02rem] leading-relaxed text-ink/65 md:text-[1.1rem]">
            Five partnerships. Different briefs and different categories. One way of working: the
            right creators, direct execution, no layers in between.
          </p>
        </Reveal>

        <div className="mt-10 space-y-4 md:mt-14 md:space-y-5">
          {/* 01 — HyugaLife feature */}
          <Reveal>
            <Link
              href={`/work/${hyuga.slug}`}
              className="group block overflow-hidden rounded-[28px] border border-ink/10 bg-paper-soft transition-shadow duration-500 hover:shadow-[0_30px_70px_-44px_rgba(17,17,16,0.5)]"
            >
              <article className="grid lg:grid-cols-12">
                <div
                  className="relative flex flex-col justify-between overflow-hidden p-6 text-ink sm:p-8 lg:col-span-5 lg:p-9"
                  style={{ backgroundColor: hyuga.accent }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full border-[36px] border-ink/[0.07]"
                  />
                  <div className="relative flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex size-12 items-center justify-center overflow-hidden rounded-[13px] bg-paper shadow-sm">
                        <Image
                          src={hyuga.logo}
                          alt={hyuga.logoAlt}
                          width={48}
                          height={48}
                          className="size-12 object-cover"
                        />
                      </span>
                      <div>
                        <p className="font-display text-[1.35rem] font-extrabold uppercase leading-none tracking-[-0.04em]">
                          {hyuga.brand}
                        </p>
                        <p className="mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.13em] text-ink/85">
                          {hyuga.category}
                        </p>
                      </div>
                    </div>
                    <span className="whitespace-nowrap font-mono text-[0.62rem] uppercase tracking-[0.13em] text-ink/85">
                      01 / {TOTAL}
                    </span>
                  </div>

                  <div className="relative mt-10 lg:mt-14">
                    <p className="font-display text-[clamp(4.8rem,10vw,8.6rem)] font-extrabold leading-[0.78] tracking-[-0.07em]">
                      500<span className="text-paper">+</span>
                    </p>
                    <p className="mt-3 text-lg font-bold tracking-[-0.02em]">creators gone live</p>
                  </div>

                  <div className="relative mt-9 grid grid-cols-2 gap-4 border-t border-ink/20 pt-5">
                    <div>
                      <p className="font-display text-[1.85rem] font-extrabold leading-none tracking-[-0.04em]">
                        12+ mo
                      </p>
                      <p className="mt-1.5 text-[0.82rem] font-semibold leading-snug text-ink/85">
                        Working together
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-[1.85rem] font-extrabold leading-none tracking-[-0.04em]">
                        Referral
                      </p>
                      <p className="mt-1.5 text-[0.82rem] font-semibold leading-snug text-ink/85">
                        To another brand
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-7 p-6 sm:p-8 lg:col-span-7 lg:p-9">
                  <div className="flex flex-col gap-7 sm:flex-row sm:items-start">
                    <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-[20px] bg-paper-deep sm:aspect-[3/4] sm:w-[42%]">
                      <Image
                        src={hyuga.image}
                        alt={hyuga.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 280px, (min-width: 640px) 42vw, 90vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                        style={{ objectPosition: hyuga.imagePosition }}
                      />
                      <span className="absolute bottom-3 left-3 rounded-full bg-paper/95 px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-ink">
                        In the wild
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col sm:pt-1">
                      <p className="label-sm text-ink/65">Featured case file</p>
                      <h3 className="mt-3 font-display text-[clamp(1.8rem,2.75vw,2.75rem)] font-extrabold uppercase leading-[0.93] tracking-[-0.05em] text-ink">
                        {hyuga.title}
                      </h3>
                      <p className="mt-5 max-w-[28rem] text-[0.98rem] leading-relaxed text-ink/65">
                        {hyuga.cardSummary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-ink/10 pt-5">
                    <span className="text-[0.92rem] font-bold tracking-[-0.01em] text-ink">
                      Read the case file
                    </span>
                    <CaseArrow />
                  </div>
                </div>
              </article>
            </Link>
          </Reveal>

          {/* 02 — Gritzo */}
          <Reveal>
            <Link
              href={`/work/${gritzo.slug}`}
              className="group block overflow-hidden rounded-[28px] bg-ink text-paper transition-shadow duration-500 hover:shadow-[0_30px_70px_-44px_rgba(17,17,16,0.55)]"
            >
              <article className="grid lg:grid-cols-12">
                <div
                  className="relative flex flex-col justify-between overflow-hidden p-6 text-ink sm:p-8 lg:col-span-5 lg:p-9"
                  style={{ backgroundColor: gritzo.accent }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 -bottom-28 size-80 rounded-full border-[42px] border-ink/[0.07]"
                  />
                  <div className="relative flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex size-12 items-center justify-center overflow-hidden rounded-[13px] bg-white shadow-sm">
                        <Image
                          src={gritzo.logo}
                          alt={gritzo.logoAlt}
                          width={48}
                          height={48}
                          className="size-12 object-cover"
                        />
                      </span>
                      <div>
                        <p className="font-display text-[1.35rem] font-extrabold uppercase leading-none tracking-[-0.04em]">
                          {gritzo.brand}
                        </p>
                        <p className="mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.13em] text-ink/85">
                          {gritzo.category}
                        </p>
                      </div>
                    </div>
                    <span className="whitespace-nowrap font-mono text-[0.62rem] uppercase tracking-[0.13em] text-ink/85">
                      02 / {TOTAL}
                    </span>
                  </div>

                  <div className="relative mt-10 lg:mt-12">
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink/85">
                      Cost per view
                    </p>
                    <p className="mt-2 font-display text-[clamp(4.2rem,8.2vw,7.4rem)] font-extrabold leading-[0.8] tracking-[-0.065em]">
                      ₹0.20
                    </p>
                  </div>

                  <div className="relative mt-8 grid grid-cols-2 gap-4 border-t border-ink/25 pt-5">
                    <div>
                      <p className="font-display text-[1.85rem] font-extrabold leading-none tracking-[-0.04em]">
                        30+
                      </p>
                      <p className="mt-1.5 text-[0.82rem] font-semibold leading-snug text-ink/85">
                        Creators live
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-[1.85rem] font-extrabold leading-none tracking-[-0.04em]">
                        2 weeks
                      </p>
                      <p className="mt-1.5 text-[0.82rem] font-semibold leading-snug text-ink/85">
                        To go live
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-7 p-6 sm:p-8 lg:col-span-7 lg:p-9">
                  <div>
                    <p className="label-sm text-paper/65">New case file</p>
                    <h3 className="mt-3 max-w-[36rem] font-display text-[clamp(2rem,3.3vw,3.3rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.05em] text-paper">
                      {gritzo.title}
                    </h3>
                    <p className="mt-5 max-w-[34rem] text-[0.98rem] leading-relaxed text-paper/75">
                      {gritzo.cardSummary}
                    </p>

                    {gritzo.clientMessage ? (
                      <figure className="mt-7 max-w-[27rem] rounded-[18px] border border-paper/15 bg-paper/[0.06] p-4">
                        <blockquote className="text-[0.96rem] font-semibold leading-snug text-paper">
                          &ldquo;{gritzo.clientMessage.text}.&rdquo;
                        </blockquote>
                        <figcaption className="mt-2.5 flex items-center justify-between gap-3 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-paper/65">
                          <span>{gritzo.clientMessage.meta}</span>
                          <Heart size={15} weight="fill" aria-hidden="true" className="text-signal" />
                        </figcaption>
                      </figure>
                    ) : null}
                  </div>

                  <div className="flex items-center justify-between border-t border-paper/15 pt-5">
                    <span className="text-[0.92rem] font-bold tracking-[-0.01em] text-paper">
                      Read the case file
                    </span>
                    <CaseArrow tone="paper" />
                  </div>
                </div>
              </article>
            </Link>
          </Reveal>

          {/* 03 + 04 — Mosaic and Flipkart */}
          <div className="grid gap-4 md:gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <Link
                href={`/work/${mosaic.slug}`}
                className="group block h-full overflow-hidden rounded-[28px] bg-ink text-paper transition-shadow duration-500 hover:shadow-[0_30px_70px_-44px_rgba(17,17,16,0.55)]"
              >
                <article className="grid h-full sm:grid-cols-12">
                  <div className="relative min-h-[280px] overflow-hidden sm:col-span-5 sm:min-h-full">
                    <Image
                      src={mosaic.image}
                      alt={mosaic.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 300px, (min-width: 640px) 40vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      style={{ objectPosition: mosaic.imagePosition }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-ink/25" />
                    <span className="absolute left-4 top-4 rounded-full bg-paper/95 px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-ink">
                      Wellness
                    </span>
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7 lg:p-8">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2.5">
                          <span className="flex size-9 items-center justify-center overflow-hidden rounded-[10px] bg-paper">
                            <Image
                              src={mosaic.logo}
                              alt={mosaic.logoAlt}
                              width={36}
                              height={36}
                              className="size-9 object-cover"
                            />
                          </span>
                          <span className="font-display text-lg font-bold uppercase leading-none tracking-[-0.03em]">
                            {mosaic.brand}
                          </span>
                        </div>
                        <span className="whitespace-nowrap font-mono text-[0.6rem] uppercase tracking-[0.13em] text-paper/65">
                          03 / {TOTAL}
                        </span>
                      </div>

                      <p className="mt-7 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-paper/65">
                        {mosaic.category}
                      </p>
                      <h3 className="mt-3 font-display text-[clamp(1.9rem,3.1vw,2.85rem)] font-extrabold uppercase leading-[0.93] tracking-[-0.045em]">
                        {mosaic.title}
                      </h3>
                      <p className="mt-4 max-w-[26rem] text-[0.94rem] leading-relaxed text-paper/75">
                        {mosaic.cardSummary}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-paper/15 pt-5">
                      <span className="text-[0.9rem] font-bold text-paper">Read the case file</span>
                      <CaseArrow tone="paper" />
                    </div>
                  </div>
                </article>
              </Link>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <Link
                href={`/work/${flipkart.slug}`}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] bg-cobalt p-6 text-paper transition-shadow duration-500 hover:shadow-[0_30px_70px_-44px_rgba(39,67,255,0.6)] sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 -right-16 size-72 rounded-full border-[34px] border-paper/[0.08]"
                />
                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex size-12 items-center justify-center overflow-hidden rounded-full bg-gold">
                        <Image
                          src={flipkart.logo}
                          alt={flipkart.logoAlt}
                          width={48}
                          height={48}
                          className="size-12 object-cover"
                        />
                      </span>
                      <div>
                        <p className="font-display text-xl font-extrabold uppercase leading-none tracking-[-0.03em]">
                          {flipkart.brand}
                        </p>
                        <p className="mt-1.5 font-mono text-[0.6rem] uppercase tracking-[0.13em] text-paper">
                          Live commerce
                        </p>
                      </div>
                    </div>
                    <span className="whitespace-nowrap font-mono text-[0.6rem] uppercase tracking-[0.13em] text-paper">
                      04 / {TOTAL}
                    </span>
                  </div>

                  <p className="mt-12 font-display text-[clamp(4.2rem,7.2vw,6.2rem)] font-extrabold leading-[0.8] tracking-[-0.065em] text-gold">
                    100+
                    <span className="mt-1 block text-paper">WENT LIVE.</span>
                  </p>

                  <h3 className="mt-6 max-w-[21rem] font-display text-[clamp(1.5rem,2.3vw,2rem)] font-bold uppercase leading-[0.98] tracking-[-0.04em]">
                    Flipkart&apos;s live creator programme.
                  </h3>
                  <p className="mt-4 max-w-[24rem] text-[0.94rem] leading-relaxed text-paper">
                    {flipkart.cardSummary}
                  </p>
                </div>

                <div className="relative mt-8 flex items-center justify-between border-t border-paper/20 pt-5">
                  <span className="text-[0.9rem] font-bold text-paper">Read the case file</span>
                  <CaseArrow tone="paper" />
                </div>
              </Link>
            </Reveal>
          </div>

          {/* 05 — MuscleBlaze strip */}
          <Reveal>
            <Link
              href={`/work/${muscleblaze.slug}`}
              className="group block overflow-hidden rounded-[28px] bg-ink text-paper transition-shadow duration-500 hover:shadow-[0_30px_70px_-44px_rgba(17,17,16,0.55)]"
            >
              <article className="grid md:grid-cols-12">
                <div className="relative min-h-[260px] overflow-hidden md:col-span-4 lg:col-span-3">
                  <Image
                    src={muscleblaze.image}
                    alt={muscleblaze.imageAlt}
                    fill
                    sizes="(min-width: 768px) 32vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    style={{ objectPosition: muscleblaze.imagePosition }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/20 md:bg-gradient-to-r md:from-transparent md:to-ink/30" />
                  <span className="absolute left-4 top-4 rounded-full bg-paper/95 px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-ink">
                    Fitness · via partner agency
                  </span>
                </div>

                <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 md:col-span-8 lg:col-span-9 lg:p-9">
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div className="max-w-[34rem]">
                      <div className="flex items-center gap-3">
                        <span className="flex size-10 items-center justify-center overflow-hidden rounded-[11px] bg-paper">
                          <Image
                            src={muscleblaze.logo}
                            alt={muscleblaze.logoAlt}
                            width={40}
                            height={40}
                            className="size-10 object-cover"
                          />
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="font-display text-lg font-bold uppercase leading-none tracking-[-0.03em]">
                            {muscleblaze.brand}
                          </span>
                          <span className="whitespace-nowrap font-mono text-[0.6rem] uppercase tracking-[0.13em] text-paper/65">
                            05 / {TOTAL}
                          </span>
                        </div>
                      </div>
                      <h3 className="mt-5 font-display text-[clamp(1.9rem,3.1vw,2.85rem)] font-extrabold uppercase leading-[0.93] tracking-[-0.045em]">
                        {muscleblaze.title}
                      </h3>
                      <p className="mt-4 max-w-[32rem] text-[0.95rem] leading-relaxed text-paper/75">
                        {muscleblaze.cardSummary}
                      </p>
                    </div>

                    <div className="flex shrink-0 gap-6 lg:flex-col lg:gap-5 lg:border-l lg:border-paper/15 lg:pl-8">
                      <div>
                        <p className="font-display text-[2.5rem] font-extrabold leading-none tracking-[-0.05em] text-gold">
                          15+
                        </p>
                        <p className="mt-1.5 text-[0.78rem] font-semibold text-paper/65">
                          Micro-creators
                        </p>
                      </div>
                      <div>
                        <p className="font-display text-[2.5rem] font-extrabold leading-none tracking-[-0.05em] text-gold">
                          Fitness
                        </p>
                        <p className="mt-1.5 text-[0.78rem] font-semibold text-paper/65">
                          Category focus
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-paper/15 pt-5">
                    <span className="text-[0.9rem] font-bold text-paper">Read the case file</span>
                    <CaseArrow tone="yellow" />
                  </div>
                </div>
              </article>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
