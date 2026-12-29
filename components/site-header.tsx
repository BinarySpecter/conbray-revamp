"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";
import { NAV_LINKS, SITE } from "@/lib/content";
import { Wordmark } from "@/components/wordmark";
import { HashLink } from "@/components/hash-link";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 16;
    setScrolled((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <header
        className={`sticky top-0 z-50 border-b bg-paper/95 backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${
          scrolled || open
            ? "border-ink/12 shadow-[0_10px_30px_-24px_rgba(17,17,16,0.45)]"
            : "border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-5 md:h-[72px] md:px-8 lg:px-10">
          <Wordmark size="sm" />

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <HashLink
                key={link.href}
                href={link.href}
                className="nav-link text-[0.92rem] font-semibold tracking-[-0.01em] text-ink/75 transition-colors hover:text-ink"
              >
                {link.label}
              </HashLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <HashLink
              href="/#contact"
              className="group hidden items-center gap-2 rounded-full bg-ink py-3 pl-5 pr-4 text-[0.86rem] font-bold tracking-[-0.01em] text-paper transition-colors duration-200 hover:bg-signal hover:text-ink active:translate-y-px sm:inline-flex"
            >
              Start a campaign
              <ArrowUpRight
                weight="bold"
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </HashLink>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex size-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal lg:hidden"
            >
              {open ? <X size={20} weight="bold" aria-hidden="true" /> : <List size={20} weight="bold" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-paper lg:hidden"
          >
            <div className="flex min-h-full flex-col justify-between px-5 pb-8 pt-6 sm:px-8">
              <nav aria-label="Mobile" className="flex flex-col">
                {NAV_LINKS.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={reduce ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + index * 0.045, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-ink/12"
                  >
                    <HashLink
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-4 font-display text-[2.6rem] font-extrabold uppercase leading-[0.95] tracking-[-0.05em] text-ink transition-colors hover:text-signal"
                    >
                      {link.label}
                      <span className="font-mono text-[0.68rem] font-normal tracking-[0.12em] text-ink/65">
                        0{index + 1}
                      </span>
                    </HashLink>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 space-y-5"
              >
                <HashLink
                  href="/#contact"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-between rounded-full bg-ink px-6 py-4 text-base font-bold text-paper transition-colors hover:bg-signal hover:text-ink"
                >
                  Start a campaign
                  <ArrowUpRight size={20} weight="bold" aria-hidden="true" />
                </HashLink>
                <div className="flex flex-col gap-1 text-sm font-medium text-ink/70">
                  <a href={`mailto:${SITE.email}`} className="hover:text-ink">
                    {SITE.email}
                  </a>
                  <a href={SITE.phoneHref} className="hover:text-ink">
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
