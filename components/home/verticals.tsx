import Image from "next/image";
import { VERTICALS } from "@/lib/content";
import { Reveal } from "@/components/reveal";

const TILE_LAYOUT: Record<string, string> = {
  fitness:
    "sm:col-span-2 lg:col-span-6 lg:row-span-2 min-h-[370px] sm:min-h-[420px] lg:min-h-0",
  beauty: "sm:col-span-1 lg:col-span-3 lg:row-span-2 min-h-[330px] sm:min-h-[420px] lg:min-h-0",
  lifestyle: "sm:col-span-1 lg:col-span-3 min-h-[250px] lg:min-h-0",
  d2c: "sm:col-span-1 lg:col-span-3 min-h-[250px] lg:min-h-0",
  finance: "sm:col-span-1 lg:col-span-4 min-h-[250px] lg:min-h-0",
  "consumer-tech": "sm:col-span-2 lg:col-span-8 min-h-[250px] lg:min-h-0",
};

const TITLE_SIZES: Record<string, string> = {
  fitness: "text-[clamp(2.8rem,5vw,5rem)]",
  beauty: "text-[clamp(2.3rem,3.6vw,3.6rem)]",
  lifestyle: "text-[clamp(1.9rem,2.6vw,2.6rem)]",
  d2c: "text-[clamp(1.9rem,2.6vw,2.6rem)]",
  finance: "text-[clamp(1.9rem,2.8vw,2.8rem)]",
  "consumer-tech": "text-[clamp(2rem,3.4vw,3.4rem)]",
};

export function Verticals() {
  return (
    <section id="verticals" aria-labelledby="verticals-heading" className="section-pad scroll-mt-20 bg-ink text-paper">
      <div className="container-x">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-[50rem]">
            <h2 id="verticals-heading" className="section-title text-paper">
              Six verticals.
              <br />
              <span className="text-signal">Deep, not wide.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-[23rem] lg:pb-1">
            <p className="text-pretty text-[1rem] leading-relaxed text-paper/65 md:text-[1.06rem]">
              Our creator network is organised around six categories, so the shortlist you get is
              already relevant before the first call.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 md:mt-14 lg:grid-cols-12 lg:grid-rows-[repeat(3,260px)] xl:grid-rows-[repeat(3,288px)]">
          {VERTICALS.map((vertical, index) => (
            <Reveal
              key={vertical.slug}
              delay={(index % 3) * 0.06}
              amount={0.15}
              className={`group relative overflow-hidden rounded-[24px] bg-ink-soft ${TILE_LAYOUT[vertical.slug]}`}
            >
              <article className="relative h-full w-full">
                <Image
                  src={vertical.image}
                  alt={vertical.alt}
                  fill
                  sizes={
                    vertical.slug === "fitness"
                      ? "(min-width: 1024px) 50vw, 100vw"
                      : "(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw"
                  }
                  className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.055]"
                  style={{ objectPosition: vertical.position ?? "50% 35%" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/10" />
                <div className="absolute inset-0 bg-gradient-to-br from-ink/25 via-transparent to-transparent" />

                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 md:p-6">
                  <span className="rounded-full border border-paper/25 bg-ink/50 px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-paper backdrop-blur-sm">
                    {vertical.shortName}
                  </span>
                  <span className="font-mono text-[0.64rem] tracking-[0.14em] text-paper drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
                    0{index + 1} / 06
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 lg:p-7">
                  <h3
                    className={`font-display font-extrabold uppercase leading-[0.88] tracking-[-0.05em] text-paper ${TITLE_SIZES[vertical.slug]}`}
                  >
                    {vertical.name}
                  </h3>
                  <p
                    className={`mt-3 text-pretty font-medium leading-snug text-paper/75 ${
                      vertical.slug === "fitness"
                        ? "max-w-[25rem] text-[0.98rem] md:text-[1.06rem]"
                        : "max-w-[23rem] text-[0.88rem] md:text-[0.92rem]"
                    }`}
                  >
                    {vertical.line}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 flex flex-wrap items-center justify-between gap-3 text-[0.84rem] text-paper/50">
          <p className="flex items-center gap-2.5">
            <span className="inline-block size-1.5 rounded-full bg-signal" aria-hidden="true" />
            One brief can cross verticals. We&apos;ll tell you where it fits.
          </p>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-paper/65">
            Fitness · Beauty · Lifestyle · D2C · Finance · Consumer Tech
          </p>
        </Reveal>
      </div>
    </section>
  );
}
