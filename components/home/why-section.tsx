import { PRINCIPLES } from "@/lib/content";
import { Reveal } from "@/components/reveal";

const MARQUEE_ITEMS = [
  "No telephone game",
  "Vetted creators",
  "Zero hand-offs",
  "Straight to execution",
  "Six verticals",
  "Brief to report",
];

const COLUMN_LAYOUT = [
  "lg:col-span-5 lg:pr-8",
  "lg:col-span-4 lg:px-8 lg:pt-12",
  "lg:col-span-3 lg:pl-8 lg:pt-24",
];

export function WhySection() {
  return (
    <section aria-labelledby="why-heading" className="relative overflow-hidden bg-signal text-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-28 size-[26rem] rounded-full border-[58px] border-ink/[0.07]"
      />
      <div className="container-x relative pb-16 pt-[clamp(4.75rem,8.5vw,8.5rem)] md:pb-20">
        <Reveal className="max-w-[58rem]">
          <h2 id="why-heading" className="section-title">
            Direct by design.
          </h2>
          <p className="mt-5 max-w-[42rem] text-pretty text-[1.05rem] font-medium leading-relaxed text-ink md:text-[1.16rem]">
            Most agencies buffer you from the actual work with layers of account managers. We
            don&apos;t. Your brief goes straight to whoever is running the campaign.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-0">
          {PRINCIPLES.map((principle, index) => (
            <Reveal
              key={principle.number}
              delay={index * 0.08}
              className={`border-t-2 border-ink/80 pt-6 ${COLUMN_LAYOUT[index]}`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-ink">
                  {principle.number} / 03
                </span>
                <span className="rounded-full border border-ink/45 px-3 py-1 font-mono text-[0.58rem] uppercase tracking-[0.13em] text-ink">
                  {principle.stamp}
                </span>
              </div>
              <h3 className="mt-7 max-w-[21rem] font-display text-[clamp(2.1rem,3.4vw,3.35rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.05em]">
                {principle.headline}
              </h3>
              <p className="mt-5 max-w-[25rem] text-[0.98rem] font-medium leading-relaxed text-ink md:text-[1.02rem]">
                {principle.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* The single marquee on the page */}
      <div className="marquee relative border-y-2 border-ink bg-ink py-4 text-paper">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1 ? "true" : undefined}
              className="flex shrink-0 items-center"
            >
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${copy}-${item}`} className="flex items-center">
                  <span className="px-5 font-display text-[1.05rem] font-bold uppercase tracking-[-0.02em] text-paper md:px-7 md:text-[1.25rem]">
                    {item}
                  </span>
                  <span aria-hidden="true" className="font-display text-[1.2rem] font-extrabold text-signal md:text-[1.4rem]">
                    ×
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
