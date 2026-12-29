"use client";

import { useState } from "react";
import { ArrowUpRight, Play } from "@phosphor-icons/react";
import { SITE } from "@/lib/content";

export function TestimonialVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <p className="label text-ink/65">Client testimonial</p>
        <h2 className="mt-4 font-display text-[clamp(2.6rem,5vw,4.8rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.055em] text-ink">
          Don&apos;t take our word for it.
        </h2>
        <p className="mt-5 max-w-[27rem] text-[1.02rem] leading-relaxed text-ink/65">
          Hear it straight from the HyugaLife team on what it&apos;s been like building their
          creator program with Conbray.
        </p>
        <div className="mt-6 flex items-center gap-3">
          <span className="flex size-11 items-center justify-center overflow-hidden rounded-[12px] bg-paper">
            <img
              src="/images/clients/hyugalife.png"
              alt="HyugaLife logo"
              width={44}
              height={44}
              className="size-11 object-cover"
            />
          </span>
          <div>
            <p className="font-display text-[1.2rem] font-extrabold uppercase leading-none tracking-[-0.03em] text-ink">
              HyugaLife
            </p>
            <p className="mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.13em] text-ink/65">
              Creator program · 6-month partnership
            </p>
          </div>
        </div>
        <a
          href={SITE.testimonialVideoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center gap-1.5 text-[0.9rem] font-bold text-ink underline decoration-signal decoration-2 underline-offset-4 transition-colors hover:text-signal-deep"
        >
          Video not loading? Watch it on Google Drive
          <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
        </a>
      </div>

      <div className="lg:col-span-7">
        <div className="relative aspect-video overflow-hidden rounded-[24px] bg-ink shadow-[0_34px_70px_-44px_rgba(17,17,16,0.65)]">
          {playing ? (
            <iframe
              src={`${SITE.testimonialEmbedUrl}?autoplay=1`}
              title="HyugaLife client testimonial video"
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="absolute inset-0 h-full w-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Play the HyugaLife client testimonial video"
              className="group absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-5 overflow-hidden text-paper"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full border-[40px] border-paper/[0.06] transition-transform duration-700 group-hover:scale-110"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 -left-20 size-80 rounded-full border-[46px] border-signal/25 transition-transform duration-700 group-hover:scale-110"
              />
              <span className="relative flex size-20 items-center justify-center rounded-full bg-signal text-ink transition-transform duration-300 group-hover:scale-110 group-active:scale-95">
                <Play size={30} weight="fill" aria-hidden="true" className="translate-x-0.5" />
              </span>
              <span className="relative text-center">
                <span className="block font-display text-[clamp(1.4rem,2.5vw,2rem)] font-extrabold uppercase leading-none tracking-[-0.04em]">
                  Play the client testimonial
                </span>
                <span className="mt-2 block font-mono text-[0.62rem] uppercase tracking-[0.14em] text-paper/55">
                  HyugaLife · On building their creator program
                </span>
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
