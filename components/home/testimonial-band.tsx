import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Heart } from "@phosphor-icons/react/dist/ssr";
import { TestimonialPlayer } from "@/components/testimonial-player";
import { Reveal } from "@/components/reveal";

const VIDEO_POINTS = [
  "Scouting creators across Tier 2 and Tier 3 cities",
  "Smooth process and clear communication",
  "Fast-turnaround delivery when timelines got tight",
  "Recommended for early-stage startups running creator campaigns",
];

type TestimonialBandProps = {
  showCaseLink?: boolean;
};

export function TestimonialBand({ showCaseLink = true }: TestimonialBandProps) {
  return (
    <section
      id="testimonial"
      aria-labelledby="testimonial-heading"
      className="relative scroll-mt-4 overflow-hidden bg-ink text-paper"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-28 size-[26rem] rounded-full border-[56px] border-paper/[0.05]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 right-[18%] size-[22rem] rounded-full border-[48px] border-signal/15"
      />

      <div className="container-x relative py-[clamp(4.75rem,8.5vw,8.75rem)]">
        <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12 lg:gap-x-12">
          <Reveal className="lg:col-span-7 lg:col-start-1 lg:row-start-1">
            <p className="label flex items-center gap-2.5 text-signal">
              <span className="inline-block size-1.5 rounded-full bg-signal" aria-hidden="true" />
              Client testimonials
            </p>
            <h2
              id="testimonial-heading"
              className="mt-5 max-w-[46rem] font-display text-[clamp(3rem,6.6vw,6.6rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.06em] text-paper"
            >
              Don&apos;t take our word for it.
            </h2>
            <p className="mt-6 max-w-[40rem] text-pretty text-[1.04rem] font-medium leading-relaxed text-paper/80 md:text-[1.14rem]">
              Directly from the people we work with. Hear it straight from the HyugaLife team, and
              read what Gritzo sent after go-live.
            </p>
          </Reveal>

          <Reveal
            delay={0.1}
            className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:flex lg:items-center"
          >
            <TestimonialPlayer />
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-1 lg:row-start-2">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-paper/15 bg-paper/[0.045] p-5 sm:p-6">
                <p className="label text-paper/65">In this video</p>
                <ul className="mt-4 grid gap-3">
                  {VIDEO_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[0.92rem] font-semibold leading-snug text-paper">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-signal/20 text-signal">
                        <Check size={12} weight="bold" aria-hidden="true" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <figure className="flex flex-col justify-between rounded-[24px] border border-paper/15 bg-paper/[0.045] p-5 sm:p-6">
                <div>
                  <p className="label text-paper/65">From the client chat</p>
                  <blockquote className="mt-5 font-display text-[clamp(1.55rem,2.3vw,2.05rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.04em] text-paper">
                    &ldquo;Nice work on taking the campaign live on time.&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-7 flex items-center justify-between gap-3 border-t border-paper/15 pt-4">
                  <span>
                    <span className="block font-display text-[1.05rem] font-extrabold uppercase leading-none tracking-[-0.03em] text-paper">
                      Gritzo
                    </span>
                    <span className="mt-1.5 block font-mono text-[0.6rem] uppercase tracking-[0.13em] text-paper/65">
                      Client message · Gujarat campaign
                    </span>
                  </span>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-signal/20 text-signal">
                    <Heart size={16} weight="fill" aria-hidden="true" />
                  </span>
                </figcaption>
              </figure>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-5">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center overflow-hidden rounded-[12px] bg-paper">
                  <Image
                    src="/images/clients/hyugalife.png"
                    alt="HyugaLife logo"
                    width={44}
                    height={44}
                    className="size-11 object-cover"
                  />
                </span>
                <div>
                  <p className="font-display text-[1.2rem] font-extrabold uppercase leading-none tracking-[-0.03em] text-paper">
                    HyugaLife
                  </p>
                  <p className="mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.13em] text-paper/65">
                    Creator partnership · 12+ months working together
                  </p>
                </div>
              </div>

              {showCaseLink ? (
                <Link href="/work/hyugalife" className="btn btn-outline-paper">
                  Read the HyugaLife case file
                  <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
