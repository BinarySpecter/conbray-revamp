import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { NAV_LINKS, SITE } from "@/lib/content";
import { Wordmark } from "@/components/wordmark";
import { HashLink } from "@/components/hash-link";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto w-full max-w-[1440px] px-5 pt-16 md:px-8 md:pt-20 lg:px-10">
        <div className="grid gap-12 border-b border-paper/15 pb-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-paper/50">
              New business
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-4 inline-flex items-center gap-2 font-display text-[clamp(1.32rem,3.1vw,2.8rem)] font-bold leading-[1.05] tracking-[-0.04em] text-paper transition-colors hover:text-signal"
            >
              {SITE.email}
              <ArrowUpRight size={28} weight="bold" aria-hidden="true" className="shrink-0 text-signal" />
            </a>
            <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-paper/60">
              Tell us what you&apos;re launching, fixing or scaling. We&apos;ll come back with a
              creator shortlist and a plan.
            </p>
            <a
              href={SITE.phoneHref}
              className="mt-5 inline-block text-base font-semibold text-paper underline decoration-signal decoration-2 underline-offset-4 transition-colors hover:text-signal"
            >
              {SITE.phoneDisplay}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-4 md:col-start-8">
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-paper/50">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <HashLink
                      href={link.href}
                      className="text-[0.95rem] font-medium text-paper/80 transition-colors hover:text-signal"
                    >
                      {link.label}
                    </HashLink>
                  </li>
                ))}
                <li>
                  <HashLink
                    href="/#contact"
                    className="text-[0.95rem] font-medium text-paper/80 transition-colors hover:text-signal"
                  >
                    Contact
                  </HashLink>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-paper/50">
                Good to know
              </p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link
                    href="/privacy"
                    className="text-[0.95rem] font-medium text-paper/80 transition-colors hover:text-signal"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="text-[0.95rem] font-medium text-paper/80 transition-colors hover:text-signal"
                  >
                    Terms of Use
                  </Link>
                </li>
                <li>
                  <a
                    href={SITE.creatorFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[0.95rem] font-medium text-paper/80 transition-colors hover:text-signal"
                  >
                    Creator form
                    <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-2 md:flex md:justify-end">
            <HashLink
              href="/#contact"
              className="inline-flex h-fit items-center gap-2 rounded-full bg-signal px-5 py-3 text-[0.86rem] font-bold text-ink transition-colors hover:bg-paper active:translate-y-px"
            >
              Start a campaign
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
            </HashLink>
          </div>
        </div>

        <div className="flex flex-col gap-6 border-b border-paper/15 py-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Wordmark href={null} size="lg" tone="dark" className="!items-start" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/55">
              Creators have the reach. Brands have the budget. We make it click.
            </p>
          </div>
          <p className="font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.16em] text-paper/65 sm:text-right">
            Creator-led growth
            <br />
            India · Six verticals · 50+ brands
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-paper/15 py-6 text-[0.78rem] text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Conbray. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-paper/65">
              Built for the feed. Built to last.
            </span>
            <a
              href="#top"
              className="group inline-flex items-center gap-1.5 font-semibold text-paper/75 transition-colors hover:text-signal"
            >
              Back to top
              <ArrowUp
                size={13}
                weight="bold"
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        <p className="border-t border-paper/10 py-5 text-[0.72rem] leading-relaxed text-paper/65">
          Brand names belong to their respective owners and are used only to describe work
          we&apos;ve done with them. No endorsement is implied. Some photography is licensed
          stock used for illustration; people shown are models, not Conbray clients, creators or
          staff.
        </p>
      </div>

      <div
        aria-hidden="true"
        className="footer-watermark pointer-events-none select-none overflow-hidden px-5 pb-0 md:px-8 lg:px-10"
      />
    </footer>
  );
}
