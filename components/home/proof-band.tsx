import Image from "next/image";
import { BRANDS_MIX } from "@/lib/content";
import { CountUp } from "@/components/count-up";
import { Reveal } from "@/components/reveal";

const STATS = [
  { value: 50, suffix: "+", label: "Brands we've worked with" },
  { value: 6, suffix: "", label: "Verticals covered" },
  { value: 100, suffix: "+", label: "Creators managed for HyugaLife" },
  { value: 0, suffix: "", label: "Layers between brief and execution" },
];

const LOGOS = [
  { src: "/images/clients/hyugalife.png", alt: "HyugaLife", name: "HyugaLife" },
  { src: "/images/clients/mosaic-wellness.jpg", alt: "Mosaic Wellness", name: "Mosaic Wellness" },
  { src: "/images/clients/flipkart.jpg", alt: "Flipkart", name: "Flipkart" },
  { src: "/images/clients/muscleblaze.png", alt: "MuscleBlaze", name: "MuscleBlaze" },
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
              <p className="font-display text-[clamp(3rem,5.4vw,5rem)] font-extrabold leading-[0.82] tracking-[-0.06em] text-ink">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="max-w-[15rem] text-[0.84rem] font-semibold leading-snug text-ink/65 md:text-[0.92rem]">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="py-9 md:py-11">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-8">
            <Reveal className="shrink-0 lg:w-40">
              <p className="label text-ink/65">A few of the brands</p>
              <p className="mt-1.5 text-[0.95rem] font-semibold text-ink/80">50+ and counting.</p>
            </Reveal>

            <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
              {LOGOS.map((logo, index) => (
                <Reveal key={logo.name} delay={0.05 + index * 0.05}>
                  <div className="group flex h-[104px] items-center justify-center rounded-[20px] border border-ink/10 bg-paper-soft transition-all duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_18px_36px_-28px_rgba(17,17,16,0.5)] md:h-[116px]">
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={72}
                      height={72}
                      sizes="72px"
                      loading="eager"
                      className="size-[58px] rounded-[14px] object-cover transition-transform duration-300 group-hover:scale-105 md:size-[64px]"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.12} className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-ink/10 pt-5">
            <span className="label-sm mr-1 text-ink/65">
              Also in the mix: consults, one-off collabs &amp; conversations in motion
            </span>
            {BRANDS_MIX.map((brand, index) => (
              <span key={brand} className="inline-flex items-center gap-3 text-[0.9rem] font-semibold text-ink/70">
                {brand}
                {index < BRANDS_MIX.length - 1 ? (
                  <span className="size-1 rounded-full bg-signal" aria-hidden="true" />
                ) : null}
              </span>
            ))}
            <span className="inline-flex items-center gap-3 text-[0.9rem] font-semibold text-ink/70">
              <span className="size-1 rounded-full bg-signal" aria-hidden="true" />+ more
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
