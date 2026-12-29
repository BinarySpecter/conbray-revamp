import Image from "next/image";
import { ArrowUpRight, BellSlash, Handshake, Sparkle, Wallet } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/lib/content";
import { Reveal } from "@/components/reveal";

const PERKS = [
  { icon: Wallet, label: "Paid brand campaigns" },
  { icon: Handshake, label: "Long-term brand partnerships" },
  { icon: BellSlash, label: "No spam, no random DMs" },
  { icon: Sparkle, label: "Fitness, beauty, lifestyle, D2C & finance" },
];

export function CreatorsCta() {
  return (
    <section id="creators" aria-labelledby="creators-heading" className="relative scroll-mt-4 overflow-hidden bg-cobalt text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 size-[30rem] rounded-full border-[64px] border-paper/[0.06]"
      />
      <div className="container-x relative py-[clamp(4.75rem,8.5vw,8.5rem)]">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 id="creators-heading" className="section-title text-paper">
                Creator?
                <br />
                We should <span className="text-gold">talk.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-6 max-w-[38rem] text-pretty text-[1.05rem] leading-relaxed text-paper md:text-[1.16rem]">
                We&apos;re always looking to add creators across fitness, beauty, lifestyle, D2C
                and finance. No follower minimum obsession. We care more about who&apos;s actually
                watching you.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <ul className="mt-8 grid max-w-[38rem] gap-x-8 border-t border-paper/20 sm:grid-cols-2">
                {PERKS.map((perk) => (
                  <li
                    key={perk.label}
                    className="flex items-center gap-3 border-b border-paper/20 py-4 text-[0.94rem] font-semibold text-paper"
                  >
                    <perk.icon size={19} weight="bold" aria-hidden="true" className="shrink-0 text-gold" />
                    {perk.label}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={SITE.creatorFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-paper text-ink hover:bg-signal hover:text-ink"
              >
                Join as a creator
                <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
              </a>
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.13em] text-paper">
                Opens our creator application form
              </span>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[390px] lg:ml-auto lg:mr-0">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 left-6 top-8 rotate-[3.5deg] rounded-[26px] border-2 border-gold/80"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[26px] bg-ink shadow-[0_34px_70px_-34px_rgba(0,0,0,0.65)]">
                <Image
                  src="/images/site/creator-cta.jpg"
                  alt="Ring-light portrait representing creator production."
                  fill
                  sizes="(min-width: 1024px) 390px, 82vw"
                  className="object-cover"
                  style={{ objectPosition: "50% 22%" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <p className="font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.13em] text-paper">
                    Paid campaigns
                    <br />
                    Long-term collabs
                    <br />
                    Real audiences
                  </p>
                  <span className="flex size-11 items-center justify-center rounded-full bg-gold text-ink">
                    <Sparkle size={20} weight="fill" aria-hidden="true" />
                  </span>
                </div>
              </div>

              <div className="absolute -left-3 -top-5 -rotate-[7deg] rounded-[14px] bg-gold px-4 py-2.5 font-display text-[0.95rem] font-extrabold uppercase leading-none tracking-[-0.02em] text-ink shadow-[0_12px_24px_-16px_rgba(0,0,0,0.6)] sm:-left-7 sm:text-[1.05rem]">
                No follower obsession
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
