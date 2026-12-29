"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, InstagramLogo } from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";
import { REELS } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export function ReelsSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const scrollRail = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>("[data-reel-card]");
    const amount = card ? card.offsetWidth + 16 : 320;
    rail.scrollBy({ left: amount * direction, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section id="collabs" aria-labelledby="reels-heading" className="section-pad overflow-hidden bg-ink text-paper">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-[48rem]">
            <h2 id="reels-heading" className="section-title text-paper">
              Straight from <span className="text-signal">the feed.</span>
            </h2>
            <p className="mt-5 max-w-[36rem] text-pretty text-[1.02rem] leading-relaxed text-paper/65 md:text-[1.1rem]">
              A handful of creator posts from campaigns we&apos;ve run, across brands and
              verticals. Tap any reel to watch it on Instagram.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Scroll reels left"
              className="flex size-11 items-center justify-center rounded-full border border-paper/25 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink focus-visible:outline-paper"
            >
              <ArrowLeft size={18} weight="bold" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Scroll reels right"
              className="flex size-11 items-center justify-center rounded-full border border-paper/25 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink focus-visible:outline-paper"
            >
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </button>
            <span className="ml-2 hidden font-mono text-[0.64rem] uppercase tracking-[0.14em] text-paper/65 sm:block">
              Swipe the rail
            </span>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.12} className="mt-10 md:mt-14">
        <div
          ref={railRef}
          className="reels-rail no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2"
          role="region"
          aria-label="Creator reels from Conbray campaigns"
          tabIndex={0}
        >
          {REELS.map((reel, index) => (
            <a
              key={reel.url}
              data-reel-card
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-[9/16] w-[76vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-[24px] bg-ink-soft sm:w-[280px] lg:w-[286px] xl:w-[300px]"
            >
              <Image
                src={reel.image}
                alt={reel.alt}
                fill
                sizes="(min-width: 640px) 300px, 76vw"
                className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/45 transition-opacity duration-300 group-hover:from-ink group-hover:via-ink/45" />

              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                <span className="rounded-full bg-paper px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-ink">
                  {reel.brand}
                </span>
                <span className="font-mono text-[0.6rem] tracking-[0.12em] text-paper drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
                  0{index + 1}
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                <p className="flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-paper/85">
                  <InstagramLogo size={14} weight="bold" aria-hidden="true" />
                  {reel.handle}
                </p>
                <h3 className="mt-2.5 font-display text-[1.35rem] font-extrabold uppercase leading-[0.94] tracking-[-0.04em] text-paper md:text-[1.5rem]">
                  {reel.title}
                </h3>
                <p className="mt-2.5 line-clamp-2 text-[0.84rem] leading-snug text-paper/70">
                  {reel.caption}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-paper/20 pt-3.5">
                  <span className="text-[0.8rem] font-bold text-paper">
                    Watch reel<span className="sr-only"> on Instagram (opens in a new tab)</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex size-8 items-center justify-center rounded-full border border-paper/25 text-paper transition-all duration-300 group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink"
                  >
                    <ArrowUpRight size={15} weight="bold" />
                  </span>
                </div>
              </div>
            </a>
          ))}
          <div className="w-1 shrink-0 sm:w-4" aria-hidden="true" />
        </div>
      </Reveal>
    </section>
  );
}
