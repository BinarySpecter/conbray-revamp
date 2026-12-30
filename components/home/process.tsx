"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { PROCESS, SERVICE_LINES } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.72", "end 0.58"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 26, mass: 0.4 });

  return (
    <section id="process" aria-labelledby="process-heading" className="section-pad scroll-mt-4 bg-paper">
      <div className="container-x">
        <Reveal className="max-w-[52rem]">
          <h2 id="process-heading" className="section-title">
            Brief in. <span className="text-signal">Report out.</span>
          </h2>
          <p className="mt-5 max-w-[38rem] text-pretty text-[1.02rem] leading-relaxed text-ink/65 md:text-[1.1rem]">
            One team owns the campaign from the first conversation to the final insights.
          </p>
        </Reveal>

        <div ref={ref} className="relative mt-12 md:mt-16">
          {/* Desktop horizontal track */}
          <div className="pointer-events-none absolute left-6 right-6 top-[23px] hidden h-[2px] bg-ink/15 lg:block" aria-hidden="true">
            <motion.div
              className="h-full origin-left bg-signal"
              style={{ scaleX: reduce ? 1 : progress }}
            />
          </div>
          {/* Mobile vertical track */}
          <div className="pointer-events-none absolute bottom-6 left-[23px] top-6 w-[2px] bg-ink/15 lg:hidden" aria-hidden="true">
            <motion.div
              className="h-full w-full origin-top bg-signal"
              style={{ scaleY: reduce ? 1 : progress }}
            />
          </div>

          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {PROCESS.map((step, index) => (
              <li key={step.number} className="relative">
                <Reveal delay={index * 0.08} className="flex gap-5 lg:block">
                  <div className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-paper font-mono text-[0.68rem] font-medium tracking-[0.08em] text-ink">
                    {step.number}
                    <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border border-paper bg-signal" aria-hidden="true" />
                  </div>

                  <div className="flex-1 lg:mt-7">
                    <span
                      aria-hidden="true"
                      className="hidden font-display text-[clamp(4.2rem,6.6vw,6.4rem)] font-extrabold leading-[0.75] tracking-[-0.07em] text-stroke-ink lg:block"
                    >
                      {step.number}
                    </span>
                    <h3 className="mt-1 font-display text-[2rem] font-extrabold uppercase leading-none tracking-[-0.045em] text-ink md:text-[2.3rem] lg:mt-6">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[19rem] text-[0.96rem] leading-relaxed text-ink/65">
                      {step.body}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal className="mt-12 flex flex-col gap-4 border-t border-ink/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {SERVICE_LINES.map((line, index) => (
              <span key={line} className="inline-flex items-center gap-2">
                <span className="font-display text-[1.05rem] font-extrabold uppercase leading-none tracking-[-0.025em] text-ink">
                  {line}
                </span>
                {index < SERVICE_LINES.length - 1 ? (
                  <span className="text-signal-deep" aria-hidden="true">
                    /
                  </span>
                ) : null}
              </span>
            ))}
          </div>
          <p className="text-[0.86rem] text-ink/65">
            One team, from first conversation to final insights.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
