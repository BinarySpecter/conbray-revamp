"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play } from "@phosphor-icons/react";
import { TESTIMONIAL } from "@/lib/content";

export function TestimonialPlayer() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  // Stop the film when the visitor scrolls it out of view.
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          const video = videoRef.current;
          if (video && !video.paused) video.pause();
          setStarted(false);
        }
      },
      { threshold: 0 }
    );

    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  const handlePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.ended) video.currentTime = 0;
    setStarted(true);
    void video.play().catch(() => {
      // Native controls stay visible so the visitor can start playback manually.
    });
  };

  return (
    <div ref={wrapRef} className="w-full">
      <div className="relative mx-auto w-full max-w-[350px] lg:ml-auto lg:mr-0">
        <div
          aria-hidden="true"
          className="absolute -bottom-4 -right-4 left-7 top-9 rotate-[3.5deg] rounded-[28px] border-2 border-signal/80"
        />
        <div className="relative aspect-[9/16] overflow-hidden rounded-[28px] bg-ink shadow-[0_38px_80px_-34px_rgba(0,0,0,0.75)] ring-1 ring-paper/15">
          <video
            ref={videoRef}
            controls={started}
            playsInline
            preload="metadata"
            poster={TESTIMONIAL.poster}
            width={720}
            height={1280}
            aria-label="HyugaLife client testimonial video"
            className="absolute inset-0 h-full w-full object-cover"
            onPlay={() => setStarted(true)}
            onEnded={() => setStarted(false)}
          >
            <source src={TESTIMONIAL.video} type="video/mp4" />
            Your browser does not support embedded video.{" "}
            <a href={TESTIMONIAL.video} className="underline">
              Open the HyugaLife testimonial video
            </a>
            .
          </video>

          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-3 p-4">
            <span className="rounded-full bg-paper px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-ink">
              HyugaLife · Client video
            </span>
            <span className="rounded-full bg-ink/65 px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-paper backdrop-blur-sm">
              {TESTIMONIAL.duration}
            </span>
          </div>

          {!started ? (
            <button
              type="button"
              onClick={handlePlay}
              className="group absolute inset-0 z-10 flex flex-col items-center justify-center bg-gradient-to-t from-ink/90 via-ink/20 to-ink/40 px-5 text-center text-paper focus-visible:outline-offset-[-6px]"
            >
              <span className="flex size-20 items-center justify-center rounded-full bg-signal text-ink shadow-[0_20px_40px_-18px_rgba(252,71,26,0.9)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-active:scale-95">
                <Play size={30} weight="fill" aria-hidden="true" className="translate-x-0.5" />
              </span>
              <span className="mt-5 font-display text-[1.5rem] font-extrabold uppercase leading-none tracking-[-0.04em]">
                Play client testimonial
              </span>
              <span className="mt-2.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-paper/80">
                {TESTIMONIAL.duration} · With sound
              </span>
              <span className="sr-only">Watch the HyugaLife client testimonial video.</span>
            </button>
          ) : null}
        </div>
      </div>

      <p className="mt-7 flex items-center justify-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.13em] text-paper/65 lg:justify-end">
        <span className="inline-block size-1.5 rounded-full bg-signal" aria-hidden="true" />
        <a
          href={TESTIMONIAL.video}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 underline decoration-paper/30 underline-offset-4 transition-colors hover:text-paper"
        >
          Trouble playing? Open the video file
          <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
        </a>
      </p>
    </div>
  );
}
