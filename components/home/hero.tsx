"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, CursorClick, Play } from "@phosphor-icons/react";
import { HERO_MATCHES } from "@/lib/content";
import { HashLink } from "@/components/hash-link";

const BRAND_LOGOS: Record<string, string> = {
  MuscleBlaze: "/images/clients/muscleblaze.png",
  HyugaLife: "/images/clients/hyugalife.png",
  Flipkart: "/images/clients/flipkart.jpg",
  "Mosaic Wellness": "/images/clients/mosaic-wellness.jpg",
};

function BrandChip({ brand }: { brand: string }) {
  const logo = BRAND_LOGOS[brand];
  return (
    <span className="flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-[7px] bg-paper">
      {logo ? (
        <Image src={logo} alt="" width={28} height={28} className="size-7 object-cover" />
      ) : (
        <span className="font-display text-[0.66rem] font-extrabold leading-none tracking-[-0.03em] text-ink">
          {brand
            .split(" ")
            .map((word) => word[0])
            .join("")
            .slice(0, 2)}
        </span>
      )}
    </span>
  );
}

const SPARKS = Array.from({ length: 14 }, (_, index) => ({
  angle: index * (360 / 14) + (index % 2 === 0 ? 6 : -5),
  distance: 92 + (index % 4) * 20,
  size: index % 3 === 0 ? 10 : index % 2 === 0 ? 7 : 5,
  color: index % 4 === 0 ? "var(--gold)" : index % 3 === 0 ? "var(--paper)" : "var(--ink)",
  round: index % 2 === 0,
}));

export function Hero() {
  const [index, setIndex] = useState(0);
  const [burst, setBurst] = useState(0);
  const [playing, setPlaying] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  // Stop the hero reel as soon as the visitor scrolls past the first section.
  useEffect(() => {
    const section = heroRef.current;
    if (!section) return;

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

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const current = HERO_MATCHES[index];
  const next = HERO_MATCHES[(index + 1) % HERO_MATCHES.length];

  const handleClick = () => {
    videoRef.current?.pause();
    setPlaying(false);
    setIndex((value) => (value + 1) % HERO_MATCHES.length);
    setBurst((value) => value + 1);
  };

  const handlePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.ended) video.currentTime = 0;
    setPlaying(true);
    void video.play().catch(() => {
      // Native controls stay visible so playback can be started manually.
    });
  };

  return (
    <section ref={heroRef} className="relative overflow-hidden bg-paper" aria-labelledby="hero-heading">
      <div
        aria-hidden="true"
        className="hero-grid-lines pointer-events-none absolute inset-0"
      />

      <div className="container-x relative flex min-h-[calc(100svh-64px)] flex-col justify-between pb-6 pt-5 md:min-h-[calc(100svh-72px)] md:pb-8 md:pt-8">
        <div>
          <div className="hero-fade flex items-center justify-between gap-4 border-b border-ink/15 pb-3.5">
            <p className="label flex items-center gap-2.5 text-ink/65">
              <span className="pulse-dot inline-block size-1.5 rounded-full bg-signal" aria-hidden="true" />
              Creator-led growth studio · India
            </p>
            <p className="label hidden text-ink/65 sm:block">
              50+ brands <span className="mx-1 text-signal">/</span> 6 verticals
            </p>
          </div>

          <h1
            id="hero-heading"
            className="mt-4 font-display text-[clamp(3rem,12.8vw,4.6rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.06em] text-ink md:mt-5 md:text-[clamp(3.5rem,8.05vw,7.9rem)]"
          >
            <span className="block overflow-hidden pb-[0.055em]">
              <span className="hero-line block">
                <span className="md:hidden">Creators</span>
                <span className="hidden md:inline">
                  Creators <span className="text-signal">×</span> Brands.
                </span>
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.055em] md:hidden">
              <span className="hero-line hero-line-2 block">
                <span className="text-signal">×</span> Brands.
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.055em] md:hidden">
              <span className="hero-line hero-line-2 block">We make it</span>
            </span>
            <span className="block overflow-hidden pb-[0.075em]">
              <span className="hero-line hero-line-2 block">
                <span className="hidden md:inline">We make it </span>
                <span className="text-signal">click.</span>
              </span>
            </span>
          </h1>
        </div>

        <div className="mt-6 grid flex-1 items-end gap-7 md:mt-8 lg:grid-cols-12 lg:gap-6">
          <div className="hero-fade flex flex-col justify-end lg:col-span-5 lg:h-full lg:pb-3">
            <div className="max-w-[27rem]">
              <p className="text-pretty text-[1.02rem] font-medium leading-[1.55] text-ink/75 md:text-[1.16rem]">
                Influencer marketing, built around the right creators. 1,000+ vetted creators,
                campaigns run end to end.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
                <HashLink href="/#contact" className="btn btn-primary">
                  Start a campaign
                  <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
                </HashLink>
                <HashLink href="/#work" className="btn btn-outline">
                  See the work
                  <ArrowDown size={16} weight="bold" aria-hidden="true" />
                </HashLink>
              </div>
            </div>
            <p className="label-sm mt-8 hidden items-center gap-2.5 text-ink/65 lg:flex">
              <span className="inline-block h-px w-8 bg-ink/25" aria-hidden="true" />
              Scroll to see the proof
            </p>
          </div>

          <div className="hero-deck relative mx-auto h-[348px] w-full max-w-[610px] sm:h-[390px] lg:col-span-7 lg:h-[456px] lg:max-w-none">
            {/* Back card, peeking out */}
            <div className="group/next absolute left-[35%] top-[9%] z-10 h-[236px] w-[152px] origin-bottom-left rotate-[5deg] overflow-hidden rounded-[20px] bg-ink shadow-[0_20px_50px_-26px_rgba(17,17,16,0.55)] transition-transform duration-300 hover:scale-[1.025] sm:h-[268px] sm:w-[172px] lg:left-[37%] lg:top-[8%] lg:h-[336px] lg:w-[214px]">
              <div aria-hidden="true" className="absolute inset-0">
                <Image
                  src={next.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 214px, 160px"
                  className="object-cover opacity-95"
                  style={{ objectPosition: next.position ?? "50% 30%" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/25" />
                <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-ink/45 py-1 pl-1 pr-3 backdrop-blur-sm">
                  <BrandChip brand={next.brand} />
                  <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-paper">
                    Up next
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClick}
                aria-label={`Show next match: ${next.creator} × ${next.brand}`}
                className="absolute inset-0 z-20 cursor-pointer focus-visible:outline-offset-[-6px]"
              />
            </div>

            {/* Front match card */}
            <div className="absolute left-[1%] top-[1%] z-20 h-[252px] w-[162px] -rotate-[5deg] sm:h-[286px] sm:w-[184px] lg:left-[3%] lg:top-[1%] lg:h-[362px] lg:w-[236px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.figure
                  key={current.creator}
                  initial={
                    reduce
                      ? { opacity: 0 }
                      : { opacity: 0, y: 34, scale: 0.95, rotate: "1deg" }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1, rotate: "0deg" }}
                  exit={
                    reduce
                      ? { opacity: 0 }
                      : { opacity: 0, y: -22, scale: 0.95, rotate: "-4deg" }
                  }
                  transition={{ type: "spring", stiffness: 240, damping: 24, mass: 0.85 }}
                  className="relative h-full w-full overflow-hidden rounded-[20px] bg-ink shadow-[0_28px_60px_-24px_rgba(17,17,16,0.55)]"
                >
                  <Image
                    src={current.image}
                    alt={current.alt}
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1024px) 236px, 162px"
                    className={`object-cover transition-opacity duration-200 ${
                      playing ? "opacity-0" : "opacity-100"
                    }`}
                    style={{ objectPosition: current.position ?? "50% 30%" }}
                  />

                  <video
                    ref={videoRef}
                    controls={playing}
                    playsInline
                    preload="none"
                    poster={current.image}
                    width={720}
                    height={1280}
                    aria-label={`${current.creator} × ${current.brand} reel video`}
                    className={`absolute inset-0 z-30 h-full w-full object-cover transition-opacity duration-200 ${
                      playing ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
                    style={{ objectPosition: current.position ?? "50% 30%" }}
                    onPlay={() => setPlaying(true)}
                    onEnded={() => setPlaying(false)}
                  >
                    <source src={current.video} type="video/mp4" />
                    Your browser cannot play this video.{" "}
                    <a href={current.url} target="_blank" rel="noopener noreferrer" className="underline">
                      Watch it on Instagram
                    </a>
                    .
                  </video>

                  {!playing ? (
                    <>
                      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-ink/85 via-ink/10 to-ink/25" />

                      <button
                        type="button"
                        onClick={handlePlay}
                        className="group/play absolute inset-0 z-10 flex items-center justify-center focus-visible:outline-offset-[-6px]"
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-signal px-3 py-2 font-mono text-[0.58rem] font-medium uppercase tracking-[0.12em] text-ink shadow-[0_18px_34px_-16px_rgba(252,71,26,0.95)] transition-transform duration-300 group-hover/play:scale-105 group-active/play:scale-95">
                          <Play size={11} weight="fill" aria-hidden="true" />
                          Play reel
                          <span className="sr-only">
                            : {current.creator} × {current.brand}
                          </span>
                        </span>
                      </button>

                      <div className="pointer-events-none absolute left-3 right-3 top-3 z-20 flex items-center justify-between">
                        <span className="rounded-full bg-paper/95 px-2.5 py-1 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-ink">
                          {current.category}
                        </span>
                        <span className="font-mono text-[0.58rem] tracking-[0.12em] text-paper drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
                          0{index + 1}/0{HERO_MATCHES.length}
                        </span>
                      </div>

                      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-3.5 text-paper lg:p-4">
                        <div className="flex items-center gap-2">
                          <BrandChip brand={current.brand} />
                          <span className="font-mono text-[0.6rem] uppercase tracking-[0.13em] text-paper">
                            {current.handle}
                          </span>
                        </div>
                        <p className="mt-2.5 font-display text-[1.02rem] font-bold uppercase leading-[0.98] tracking-[-0.035em] lg:text-[1.26rem]">
                          {current.creator}
                          <span className="mt-1 block text-paper/75">
                            <span className="text-signal">×</span> {current.brand}
                          </span>
                        </p>
                      </figcaption>
                    </>
                  ) : (
                    <div className="pointer-events-none absolute left-3 right-3 top-3 z-40 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-paper/95 px-2.5 py-1 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-ink">
                        {current.category}
                      </span>
                      <span className="rounded-full bg-ink/70 px-2.5 py-1 font-mono text-[0.56rem] tracking-[0.12em] text-paper backdrop-blur-sm">
                        0{index + 1}/0{HERO_MATCHES.length}
                      </span>
                    </div>
                  )}
                </motion.figure>
              </AnimatePresence>
            </div>

            {/* Interactive CLICK disc */}
            <button
              type="button"
              onClick={handleClick}
              className="group absolute right-[1%] top-[31%] z-30 flex size-[164px] items-center justify-center rounded-full bg-signal text-ink shadow-[0_26px_50px_-24px_rgba(201,52,13,0.85)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.045] active:scale-[0.965] sm:size-[190px] lg:right-[2.5%] lg:top-[28%] lg:size-[236px]"
            >
              <span className="pointer-events-none absolute inset-[7%] rounded-full border border-ink/25" aria-hidden="true" />
              <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-ink/10 ring-offset-4 ring-offset-paper" aria-hidden="true" />

              <svg
                viewBox="0 0 200 200"
                aria-hidden="true"
                className="spin-slow pointer-events-none absolute inset-0 size-full"
              >
                <defs>
                  <path
                    id="click-ring"
                    d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0"
                  />
                </defs>
                <text className="fill-ink font-mono text-[9.6px] uppercase">
                  <textPath href="#click-ring" startOffset="0" letterSpacing="2.6">
                    Creators × Brands × Make it click ×
                  </textPath>
                </text>
              </svg>

              <span className="relative z-10 flex flex-col items-center justify-center">
                <CursorClick
                  size={26}
                  weight="bold"
                  aria-hidden="true"
                  className="mb-1 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
                <span className="font-display text-[1.8rem] font-extrabold uppercase leading-none tracking-[-0.05em] sm:text-[2.1rem] lg:text-[2.55rem]">
                  Click
                </span>
                <span className="mt-1 font-mono text-[0.54rem] uppercase tracking-[0.16em] text-ink/70">
                  Next match
                </span>
              </span>

              {!reduce ? (
                <span key={burst} aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-0">
                  {burst > 0
                    ? SPARKS.map((spark, sparkIndex) => (
                        <span
                          key={`${burst}-${sparkIndex}`}
                          className="spark absolute left-0 top-0 block"
                          style={
                            {
                              width: spark.size,
                              height: spark.size,
                              marginLeft: -spark.size / 2,
                              marginTop: -spark.size / 2,
                              background: spark.color,
                              borderRadius: spark.round ? "999px" : "2px",
                              "--angle": `${spark.angle}deg`,
                              "--distance": `${spark.distance}px`,
                            } as React.CSSProperties
                          }
                        />
                      ))
                    : null}
                </span>
              ) : null}
              <span className="sr-only">Show another creator and brand match.</span>
            </button>

            {/* Match ticket */}
            <div className="absolute inset-x-0 bottom-0 z-40 flex items-center gap-3 rounded-[18px] border border-ink/15 bg-paper-soft px-3.5 py-3 shadow-[0_18px_40px_-30px_rgba(17,17,16,0.5)] sm:gap-4 sm:px-4 lg:gap-5 lg:px-5 lg:py-3.5">
              <div className="min-w-0 flex-1">
                <p className="label-sm text-ink/65">Creator</p>
                <p className="mt-1 truncate font-display text-[0.98rem] font-bold uppercase leading-none tracking-[-0.03em] text-ink sm:text-[1.08rem]">
                  {current.creator}
                </p>
                <p className="mt-1 hidden font-mono text-[0.6rem] tracking-[0.06em] text-ink-muted sm:block">
                  {current.handle}
                </p>
              </div>
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-signal font-display text-base font-extrabold leading-none text-ink">
                ×
              </span>
              <div className="min-w-0 flex-1 text-right">
                <p className="label-sm text-ink/65">Brand</p>
                <p className="mt-1 truncate font-display text-[0.98rem] font-bold uppercase leading-none tracking-[-0.03em] text-ink sm:text-[1.08rem]">
                  {current.brand}
                </p>
                <p className="mt-1 hidden font-mono text-[0.6rem] tracking-[0.06em] text-ink-muted sm:block">
                  {current.line}
                </p>
              </div>
            </div>

            <p className="sr-only" aria-live="polite">
              Now showing {current.creator} with {current.brand}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
