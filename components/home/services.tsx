"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Plus } from "@phosphor-icons/react";
import { SERVICES } from "@/lib/content";
import { Reveal } from "@/components/reveal";

const SERVICE_MEDIA = [
  {
    src: "/images/site/service-sourcing.jpg",
    alt: "Street-style portrait of a woman in a yellow floral saree and denim jacket.",
    position: "50% 28%",
  },
  {
    src: "/images/site/service-collab.jpg",
    alt: "A mixed group of creators filming outdoors with a camera and phones.",
    position: "50% 38%",
  },
  {
    src: "/images/site/service-analytics.jpg",
    alt: "Professional working on a laptop at a desk.",
    position: "50% 30%",
  },
  {
    src: "/images/site/service-ambassador.jpg",
    alt: "Woman in a green and gold saree smiling on a phone.",
    position: "50% 30%",
  },
];

export function Services() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = SERVICES[active];
  const media = SERVICE_MEDIA[active];

  return (
    <section id="services" aria-labelledby="services-heading" className="section-pad scroll-mt-4 bg-paper-soft">
      <div className="container-x">
        <Reveal className="max-w-[56rem]">
          <h2 id="services-heading" className="section-title">
            Four ways in. <span className="text-signal">No hand-offs.</span>
          </h2>
          <p className="mt-5 max-w-[42rem] text-pretty text-[1.02rem] leading-relaxed text-ink/65 md:text-[1.1rem]">
            Influencer campaigns, creator programmes and live commerce, run end to end by the same
            hands. Whatever the brief looks like on day one, it moves through the same team the
            whole way through.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:gap-10">
          {/* Sticky visual on desktop */}
          <Reveal className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] max-h-[590px] w-full overflow-hidden rounded-[28px] bg-ink">
                {SERVICE_MEDIA.map((item, index) => (
                  <div
                    key={item.src}
                    aria-hidden={active !== index}
                    className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                      active === index ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 42vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: item.position }}
                    />
                  </div>
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-ink/25" />

                <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                  <span className="rounded-full bg-paper px-3.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.13em] text-ink">
                    {current.tag}
                  </span>
                  <span className="rounded-full border border-paper/30 bg-ink/25 px-3.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.13em] text-paper backdrop-blur-sm">
                    One team, start to finish
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 text-paper md:p-8">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={current.number}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="font-display text-[clamp(5rem,8vw,7.5rem)] font-extrabold leading-[0.75] tracking-[-0.07em] text-paper/25">
                        {current.number}
                      </p>
                      <p className="mt-4 max-w-[19rem] font-display text-[clamp(1.9rem,2.8vw,2.7rem)] font-extrabold uppercase leading-[0.93] tracking-[-0.045em]">
                        {current.title}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <p className="mt-4 flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-ink/65">
                <span className="inline-block size-1.5 rounded-full bg-signal" aria-hidden="true" />
                Select a service to see how it runs
              </p>
            </div>
          </Reveal>

          {/* Ledger */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="border-t border-ink/20">
              {SERVICES.map((service, index) => {
                const isActive = index === active;
                const contentId = `service-panel-${service.number}`;
                return (
                  <div key={service.number} className="border-b border-ink/20">
                    <h3>
                      <button
                        type="button"
                        id={`service-trigger-${service.number}`}
                        aria-expanded={isActive}
                        aria-controls={contentId}
                        onClick={() => setActive(index)}
                        className="group flex w-full items-start gap-4 py-6 text-left md:items-center md:gap-6 md:py-8"
                      >
                        <span
                          className={`mt-1 font-mono text-[0.68rem] tracking-[0.12em] transition-colors md:mt-0 ${
                            isActive ? "text-signal-deep" : "text-ink/65"
                          }`}
                        >
                          {service.number}
                        </span>
                        <span
                          className={`flex-1 font-display text-[clamp(1.55rem,2.8vw,2.6rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.045em] transition-colors duration-200 ${
                            isActive ? "text-ink" : "text-ink/65 group-hover:text-ink"
                          }`}
                        >
                          {service.title}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`mt-1 flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 md:mt-0 md:size-10 ${
                            isActive
                              ? "rotate-45 border-signal bg-signal text-ink"
                              : "border-ink/25 text-ink group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
                          }`}
                        >
                          <Plus size={18} weight="bold" />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={contentId}
                      role="region"
                      aria-labelledby={`service-trigger-${service.number}`}
                      className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div
                          className={`pb-7 pl-0 transition-opacity duration-300 md:pb-9 md:pl-[3.1rem] ${
                            isActive ? "opacity-100" : "opacity-0"
                          }`}
                        >
                          <p className="max-w-[33rem] text-[1.02rem] font-semibold leading-relaxed text-ink/80">
                            {service.summary}
                          </p>
                          <p className="mt-2 max-w-[34rem] text-[0.96rem] leading-relaxed text-ink/60">
                            {service.body}
                          </p>
                          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                            {service.bullets.map((bullet) => (
                              <li key={bullet} className="flex items-start gap-2.5 text-[0.9rem] font-medium leading-snug text-ink/75">
                                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-signal/15 text-signal-deep">
                                  <Check size={12} weight="bold" aria-hidden="true" />
                                </span>
                                {bullet}
                              </li>
                            ))}
                          </ul>

                          {/* Mobile visual for active service */}
                          {isActive ? (
                            <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-[20px] bg-ink lg:hidden">
                              <Image
                                src={media.src}
                                alt={media.alt}
                                fill
                                sizes="(min-width: 640px) 70vw, 92vw"
                                className="object-cover"
                                style={{ objectPosition: media.position }}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                              <span className="absolute bottom-3 left-3 rounded-full bg-paper px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-ink">
                                {service.tag}
                              </span>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
