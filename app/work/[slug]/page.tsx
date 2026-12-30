import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Heart } from "@phosphor-icons/react/dist/ssr";
import { CASES, SITE, getCase } from "@/lib/content";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";
import { HashLink } from "@/components/hash-link";
import { TestimonialBand } from "@/components/home/testimonial-band";

type CasePageProps = {
  params: Promise<{ slug: string }>;
};

const CASE_SEO: Record<string, { title: string; description: string }> = {
  hyugalife: {
    title: "HyugaLife Creator Partnership Case Study | Conbray",
    description:
      "How Conbray built a long-term creator partnership with HyugaLife: 500+ creators gone live over 12+ months of sourcing, execution and programme management.",
  },
  gritzo: {
    title: "Gritzo Regional Campaign Case Study | Conbray",
    description:
      "How Conbray delivered a regional creator campaign across Gujarat for Gritzo: 30+ creators live at ₹0.20 cost per view in two weeks.",
  },
  "mosaic-wellness": {
    title: "Mosaic Wellness GLP-1 Creator Campaign | Conbray",
    description:
      "Inside Conbray's multi-creator influencer campaign for Mosaic Wellness's GLP-1 weight-loss line, where credibility and careful messaging matter most.",
  },
  flipkart: {
    title: "Flipkart Live Commerce Case Study | Conbray",
    description:
      "Conbray helped build Flipkart's live creator programme, bringing 100+ creators live on the Flipkart app. Ongoing, long-term and still hands-on today.",
  },
  muscleblaze: {
    title: "MuscleBlaze Micro-Creator Campaign | Conbray",
    description:
      "How Conbray ran outreach and execution for 15+ fitness micro-creators on a MuscleBlaze campaign, delivered via a partner agency.",
  },
};

const PULL_LINES: Record<string, string> = {
  hyugalife: "Built campaign by campaign. 500+ creators gone live.",
  gritzo: "Delivered on time. Now moving into larger campaigns.",
  "mosaic-wellness": "Careful beats loud.",
  flipkart: "Still in the room. 100+ creators went live.",
  muscleblaze: "A partner brought us in. Outreach and execution were ours.",
};

export function generateStaticParams() {
  return CASES.map((item) => ({ slug: item.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) return {};

  const seo = CASE_SEO[item.slug];
  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: `/work/${item.slug}` },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `/work/${item.slug}`,
    },
    twitter: {
      title: seo.title,
      description: seo.description,
    },
  };
}

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) notFound();

  const index = CASES.findIndex((entry) => entry.slug === item.slug);
  const next = CASES[(index + 1) % CASES.length];
  const onDark = item.accentName === "green" || item.accentName === "blue";
  const pullLine = PULL_LINES[item.slug];

  const breadcrumbLink = onDark
    ? "text-paper underline-offset-4 hover:underline"
    : "text-ink/85 hover:text-ink";
  const mutedText = onDark ? "text-paper" : "text-ink/85";

  return (
    <>
      <SiteHeader />
      <main id="main">
        <article>
          {/* Brand-coloured hero */}
          <header className="relative overflow-hidden text-ink" style={{ backgroundColor: item.accent }}>
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -right-28 -top-32 size-[28rem] rounded-full border-[62px] ${
                onDark ? "border-paper/[0.07]" : "border-ink/[0.07]"
              }`}
            />
            <div className="container-x relative pb-10 pt-6 md:pb-14 md:pt-8">
              <nav aria-label="Breadcrumb">
                <ol className={`flex flex-wrap items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.13em] ${breadcrumbLink}`}>
                  <li>
                    <Link href="/" className="underline-offset-4 hover:underline">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <HashLink href="/#work" className="underline-offset-4 hover:underline">
                      Work
                    </HashLink>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className={onDark ? "text-paper" : "text-ink"}>
                    {item.brand}
                  </li>
                </ol>
              </nav>

              <div className="mt-10 grid items-end gap-8 lg:mt-14 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <p className={`font-mono text-[0.66rem] uppercase tracking-[0.15em] ${mutedText}`}>
                    {item.category}
                  </p>
                  <h1
                    className={`mt-4 max-w-[56rem] font-display text-[clamp(2.9rem,6.6vw,6.6rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.06em] ${
                      onDark ? "text-paper" : "text-ink"
                    }`}
                  >
                    {item.title}
                  </h1>
                  <p
                    className={`mt-6 max-w-[38rem] text-pretty text-[1.05rem] font-medium leading-relaxed md:text-[1.16rem] ${
                      onDark ? "text-paper" : "text-ink/85"
                    }`}
                  >
                    {item.summary}
                  </p>
                </div>

                <div className="flex items-end justify-start lg:col-span-4 lg:justify-end">
                  <div
                    className={`flex items-center gap-4 rounded-[22px] border px-5 py-4 ${
                      onDark ? "border-paper/20 bg-ink/15" : "border-ink/15 bg-paper/55"
                    }`}
                  >
                    <span className="flex size-14 items-center justify-center overflow-hidden rounded-[14px] bg-paper">
                      <Image
                        src={item.logo}
                        alt={item.logoAlt}
                        width={56}
                        height={56}
                        className="size-14 object-cover"
                      />
                    </span>
                    <div>
                      <p className={`font-display text-[1.45rem] font-extrabold uppercase leading-none tracking-[-0.035em] ${onDark ? "text-paper" : "text-ink"}`}>
                        {item.brand}
                      </p>
                      <p className={`mt-1.5 font-mono text-[0.6rem] uppercase tracking-[0.13em] ${onDark ? "text-paper" : "text-ink/85"}`}>
                        Case file · 0{index + 1} / 0{CASES.length}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-[26px] bg-ink shadow-[0_34px_70px_-46px_rgba(17,17,16,0.6)] sm:aspect-[16/8] md:mt-12 md:aspect-[16/7]">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1440px) 1360px, 94vw"
                  className="object-cover"
                  style={{ objectPosition: item.imagePosition ?? "50% 35%" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-full bg-paper/95 px-3.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-ink md:bottom-5 md:left-5">
                  {item.shortCategory}
                </span>
              </div>
            </div>
          </header>

          {/* Numbers band */}
          <section aria-label="Case study numbers" className="bg-paper">
            <div className="container-x">
              <div className="grid border-b border-ink/15 md:grid-cols-3">
                {item.metrics.map((metric, metricIndex) => (
                  <Reveal
                    key={metric.label}
                    delay={metricIndex * 0.07}
                    className={`flex flex-col gap-4 py-8 md:py-10 ${
                      metricIndex > 0 ? "border-t border-ink/15 md:border-l md:border-t-0 md:pl-8" : ""
                    } ${metricIndex === 1 ? "md:pr-8" : metricIndex === 0 ? "md:pr-8" : ""}`}
                  >
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink/65">
                      0{metricIndex + 1}
                    </span>
                    <p className="break-words font-display text-[clamp(2.2rem,4.5vw,4.4rem)] font-extrabold leading-[0.86] tracking-[-0.055em] text-ink">
                      {metric.value}
                    </p>
                    <p className="text-[0.9rem] font-semibold leading-snug text-ink/60">{metric.label}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Story */}
          <section className="section-pad bg-paper">
            <div className="container-x">
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-28">
                    <p className="label text-ink/65">Where it started</p>
                    <h2 className="mt-4 font-display text-[clamp(2.8rem,4.5vw,4.4rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.055em] text-ink">
                      The brief.
                    </h2>
                    <div className="mt-7 space-y-5 border-t border-ink/15 pt-6">
                      {item.facts.map((fact) => (
                        <div key={fact.label}>
                          <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink/65">
                            {fact.label}
                          </p>
                          <p className="mt-1.5 text-[0.98rem] font-semibold leading-snug text-ink">
                            {fact.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <p className="max-w-[44rem] text-pretty text-[clamp(1.25rem,2vw,1.6rem)] font-medium leading-[1.45] tracking-[-0.015em] text-ink">
                    {item.brief}
                  </p>

                  <div className="mt-12">
                    <p className="label text-ink/65">What we did</p>
                    <ol className="mt-5 border-t border-ink/20">
                      {item.approach.map((step, stepIndex) => (
                        <li
                          key={step}
                          className="grid grid-cols-[2.2rem_1fr] gap-3 border-b border-ink/20 py-5 md:grid-cols-[3.5rem_1fr] md:gap-5 md:py-6"
                        >
                          <span className="flex size-8 items-center justify-center rounded-full bg-signal text-ink">
                            <Check size={15} weight="bold" aria-hidden="true" />
                          </span>
                          <div>
                            <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink/65">
                              Step 0{stepIndex + 1}
                            </span>
                            <p className="mt-1 text-[1.02rem] font-semibold leading-relaxed text-ink md:text-[1.1rem]">
                              {step}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mt-12 rounded-[24px] border border-ink/12 bg-paper-soft p-6 md:p-8">
                    <p className="label text-ink/65">The proof</p>
                    <p className="mt-4 max-w-[38rem] text-[1.08rem] font-semibold leading-relaxed text-ink md:text-[1.18rem]">
                      {item.proof}
                    </p>
                    {item.note ? (
                      <p className="mt-3 text-[0.92rem] leading-relaxed text-ink/60">{item.note}</p>
                    ) : null}
                    {item.clientMessage ? (
                      <figure className="mt-6 rounded-[18px] border border-ink/12 bg-paper p-4 sm:p-5">
                        <blockquote className="font-display text-[clamp(1.35rem,2.2vw,1.85rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.035em] text-ink">
                          &ldquo;{item.clientMessage.text}.&rdquo;
                        </blockquote>
                        <figcaption className="mt-3 flex items-center justify-between gap-3 border-t border-ink/10 pt-3">
                          <span className="font-mono text-[0.62rem] uppercase tracking-[0.13em] text-ink/65">
                            {item.clientMessage.meta}
                          </span>
                          <Heart size={16} weight="fill" aria-hidden="true" className="text-signal" />
                        </figcaption>
                      </figure>
                    ) : null}
                  </div>
                </div>
              </div>

              {/* House pull-line */}
              <Reveal className="mt-14 border-y-2 border-ink py-9 md:mt-20 md:py-12">
                <p className="label text-ink/65">Conbray on the work</p>
                <p className="mt-4 max-w-[70rem] font-display text-[clamp(2.3rem,5.4vw,5.4rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.055em] text-ink">
                  {pullLine}
                </p>
              </Reveal>
            </div>
          </section>

          {/* HyugaLife client testimonial */}
          {item.slug === "hyugalife" ? <TestimonialBand showCaseLink={false} /> : null}

          {/* Next step + CTA */}
          <section className="bg-paper pb-[clamp(4.75rem,8.5vw,8.75rem)]">
            <div className="container-x">
              <Reveal className="overflow-hidden rounded-[28px] bg-ink text-paper">
                <div className="grid lg:grid-cols-12">
                  <div className="flex flex-col justify-between gap-8 p-7 sm:p-9 lg:col-span-7 lg:p-11">
                    <div>
                      <p className="label text-signal">Have a brief like this?</p>
                      <h2 className="mt-4 max-w-[34rem] font-display text-[clamp(2.6rem,4.8vw,4.7rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.055em] text-paper">
                        Let&apos;s make your next campaign <span className="text-signal">click.</span>
                      </h2>
                      <p className="mt-5 max-w-[33rem] text-[1rem] leading-relaxed text-paper/65">
                        Tell us what you&apos;re launching. We reply within one business day, then
                        come back with a creator shortlist and a plan.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <HashLink href="/#contact" className="btn btn-signal">
                        Start a campaign
                        <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
                      </HashLink>
                      <HashLink href="/#work" className="btn btn-outline-paper">
                        <ArrowLeft size={16} weight="bold" aria-hidden="true" />
                        All work
                      </HashLink>
                    </div>
                  </div>

                  <div className="border-t border-paper/15 bg-ink-soft p-7 sm:p-9 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-11">
                    <Link
                      href={`/work/${next.slug}`}
                      className="group flex h-full flex-col justify-between gap-10"
                    >
                      <div>
                        <p className="label text-paper/65">Next case file</p>
                        <p className="mt-5 font-display text-[clamp(2.8rem,5vw,4.8rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.06em] text-paper transition-colors group-hover:text-signal">
                          {next.brand}
                        </p>
                        <p className="mt-4 max-w-[20rem] text-[0.94rem] leading-relaxed text-paper/60">
                          {next.title}
                        </p>
                      </div>
                      <div className="flex items-center justify-between border-t border-paper/15 pt-5">
                        <span className="text-[0.9rem] font-bold text-paper">Open the case file</span>
                        <span
                          aria-hidden="true"
                          className="flex size-11 items-center justify-center rounded-full border border-paper/25 text-paper transition-all duration-300 group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink"
                        >
                          <ArrowUpRight size={19} weight="bold" />
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>
              </Reveal>

              <p className="mt-6 text-center font-mono text-[0.62rem] uppercase tracking-[0.13em] text-ink/65">
                {SITE.name} · Creators × Brands · {item.category}
              </p>
            </div>
          </section>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
