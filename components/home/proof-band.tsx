import Image from "next/image";
import { BRANDS_MIX } from "@/lib/content";
import { CountUp } from "@/components/count-up";
import { Reveal } from "@/components/reveal";

const STATS = [
  { value: 1000, suffix: "+", label: "Vetted creators" },
  { value: 500, suffix: "+", label: "Creators gone live for HyugaLife" },
  { value: 100, suffix: "+", label: "Creators went live on Flipkart" },
  { value: 50, suffix: "+", label: "Brands we've worked with" },
];

const LOGOS = [
  { src: "/images/clients/hyugalife-card.png", alt: "HyugaLife logo", name: "HyugaLife" },
  { src: "/images/clients/gritzo-card.png", alt: "Gritzo logo", name: "Gritzo" },
  { src: "/images/clients/flipkart-card.png", alt: "Flipkart logo", name: "Flipkart" },
  { src: "/images/clients/healthkart-card.png", alt: "HealthKart logo", name: "HealthKart" },
  { src: "/images/clients/muscleblaze-card.png", alt: "MuscleBlaze logo", name: "MuscleBlaze" },
  { src: "/images/clients/myprotein-card.png", alt: "MyProtein logo", name: "MyProtein" },
  { src: "/images/clients/purple-card.png", alt: "PURPLE logo", name: "PURPLE" },
  { src: "/images/clients/mosaic-card.png", alt: "Mosaic Wellness logo", name: "Mosaic Wellness" },
];

export function ProofBand() {
  return (
    <section aria-label="Conbray in numbers and selected brands" className="relative bg-paper">
      <div className="container-x">
        <div className="grid grid-cols-2 border-y border-ink/15 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 0.06}
              className={`flex flex-col justify-between gap-6 py-7 md:py-9 ${
                index % 2 === 0 ? "pr-4 md:pr-8" : "border-l border-ink/15 pl-5 md:pl-8"
              } ${index >= 2 ? "border-t border-ink/15 lg:border-t-0" : ""} ${
                index === 2 ? "lg:border-l lg:border-ink/15" : ""
              }`}
            >
              <p className="font-display text-[clamp(2.55rem,5vw,5rem)] font-extrabold leading-[0.82] tracking-[-0.06em] text-ink">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="max-w-[15rem] text-[0.84rem] font-semibold leading-snug text-ink/65 md:text-[0.92rem]">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="py-9 md:py-11">
          <div className="flex flex-col gap-7 lg:flex-row lg:gap-8">
            <Reveal className="shrink-0 lg:w-40 lg:pt-2">
              <p className="label text-ink/65">A few of the brands</p>
              <p className="mt-1.5 text-[0.95rem] font-semibold text-ink/80">Good company.</p>
              <p className="mt-2 max-w-[10rem] text-[0.82rem] leading-snug text-ink/60">
                50+ brands worked with, and counting.
              </p>
            </Reveal>

            <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
              {LOGOS.map((logo, index) => (
                <Reveal key={logo.name} delay={0.04 + index * 0.04}>
                  <div className="group relative aspect-[12/5] overflow-hidden rounded-[18px] border border-ink/10 bg-paper-soft transition-all duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_18px_36px_-28px_rgba(17,17,16,0.5)]">
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      fill
                      sizes="(min-width: 640px) 25vw, 50vw"
                      loading="eager"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal
            delay={0.1}
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-ink/10 pt-5 text-[0.86rem] text-ink/70"
          >
            <span className="label-sm mr-1 text-ink/65">
              Also in the mix: consults, one-off collabs &amp; conversations in motion
            </span>
            {BRANDS_MIX.map((brand) => (
              <span key={brand} className="inline-flex items-center gap-3 font-semibold">
                {brand}
                <span className="size-1 rounded-full bg-signal" aria-hidden="true" />
              </span>
            ))}
            <span className="font-semibold">+ more</span>
          </Reveal>

          <Reveal delay={0.12} className="mt-4 text-[0.82rem] leading-relaxed text-ink/60">
            *MuscleBlaze campaign delivered via a partner agency. Separate brand conversations:
            Amazon and The Whole Truth.
          </Reveal>
        </div>
      </div>
    </section>
  );
}
