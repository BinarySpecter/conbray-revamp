"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  InstagramLogo,
  Play,
} from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";
import { REELS, type Reel } from "@/lib/content";
import { Reveal } from "@/components/reveal";

function ReelCard({ reel, index }: { reel: Reel; index: number }) {
  const cardRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  // Stop audio and return to the poster when the card leaves the viewport.
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          const video = videoRef.current;
          if (video && !video.paused) video.pause();
          setPlaying(false);
        }
      },
      { threshold: 0 }
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  const handlePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    document.querySelectorAll<HTMLVideoElement>(".reels-rail video").forEach((other) => {
      if (other !== video) other.pause();
    });

    if (video.ended) video.currentTime = 0;
    setPlaying(true);
    void video.play().catch(() => {
      // Native controls remain visible so playback can be started manually.
    });
  };

  return (
    <article
      ref={cardRef}
      data-reel-card
      className="group relative aspect-[9/16] w-[76vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-[24px] bg-ink-soft sm:w-[280px] lg:w-[286px] xl:w-[300px]"
    >
      <video
        ref={videoRef}
        controls={playing}
        playsInline
        preload="none"
        poster={reel.image}
        width={720}
        height={1280}
        aria-label={`${reel.title} reel video`}
        className="absolute inset-0 h-full w-full object-cover"
        onPlay={() => setPlaying(true)}
        onEnded={() => setPlaying(false)}
      >
        <source src={reel.video} type="video/mp4" />
        Your browser cannot play this video.{" "}
        <a href={reel.url} target="_blank" rel="noopener noreferrer" className="underline">
          Watch it on Instagram
        </a>
        .
      </video>

      {!playing ? (
        <>
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-ink via-ink/35 to-ink/50" />

          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between p-4">
            <span className="rounded-full bg-paper px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-ink">
              {reel.brand}
            </span>
            <span className="font-mono text-[0.6rem] tracking-[0.12em] text-paper drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
              0{index + 1}
            </span>
          </div>

          <button
            type="button"
            onClick={handlePlay}
            aria-label={`Play reel: ${reel.title}`}
            className="absolute left-1/2 top-[37%] z-30 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-signal text-ink shadow-[0_20px_40px_-18px_rgba(252,71,26,0.9)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-110 active:scale-95"
          >
            <Play size={24} weight="fill" aria-hidden="true" className="translate-x-0.5" />
          </button>

          <div className="absolute inset-x-0 bottom-0 z-30 p-4 md:p-5">
            <div className="pointer-events-none">
              <p className="flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-paper/85">
                <InstagramLogo size={14} weight="bold" aria-hidden="true" />
                {reel.handle}
              </p>
              <h3 className="mt-2.5 font-display text-[1.35rem] font-extrabold uppercase leading-[0.94] tracking-[-0.04em] text-paper md:text-[1.5rem]">
                {reel.title}
              </h3>
              <p className="mt-2.5 line-clamp-2 text-[0.84rem] leading-snug text-paper/80">
                {reel.caption}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-paper/20 pt-3.5">
              <button
                type="button"
                onClick={handlePlay}
                className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-paper px-3.5 py-2 text-[0.78rem] font-bold text-ink transition-colors hover:bg-signal active:translate-y-px"
              >
                <Play size={12} weight="fill" aria-hidden="true" />
                Play
                <span className="sr-only"> reel</span>
              </button>
              <a
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                data-reel-instagram
                className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-paper/35 px-3 py-2 text-[0.72rem] font-bold text-paper transition-colors hover:border-signal hover:bg-signal hover:text-ink"
              >
                <span className="sr-only">Watch {reel.title}: </span>
                Watch on Instagram
                <span className="sr-only"> (opens in a new tab)</span>
                <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>
        </>
      ) : (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-center justify-between gap-2 p-3">
          <span className="rounded-full bg-ink/75 px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-paper backdrop-blur-sm">
            {reel.brand}
          </span>
          <a
            href={reel.url}
            target="_blank"
            rel="noopener noreferrer"
            data-reel-instagram
            className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-ink/85 px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-paper backdrop-blur-sm transition-colors hover:bg-signal hover:text-ink"
          >
            <span className="sr-only">Watch {reel.title}: </span>
            Open on Instagram
            <span className="sr-only"> (opens in a new tab)</span>
            <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
          </a>
        </div>
      )}
    </article>
  );
}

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
            <p className="mt-5 max-w-[37rem] text-pretty text-[1.02rem] leading-relaxed text-paper/65 md:text-[1.1rem]">
              A handful of creator posts from campaigns we&apos;ve run, across brands and
              verticals. Press play to watch each reel right here, or open it on Instagram.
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
            <ReelCard key={reel.url} reel={reel} index={index} />
          ))}
          <div className="w-1 shrink-0 sm:w-4" aria-hidden="true" />
        </div>
      </Reveal>
    </section>
  );
}
