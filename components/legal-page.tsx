import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
};

type LegalPageProps = {
  title: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
};

export function LegalPage({ title, updated, intro, sections }: LegalPageProps) {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="relative overflow-hidden border-b border-ink/10 bg-paper">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full border-[44px] border-signal/10"
          />
          <div className="container-x relative pb-12 pt-8 md:pb-16 md:pt-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.13em] text-ink/65 transition-colors hover:text-ink"
            >
              <ArrowLeft size={14} weight="bold" aria-hidden="true" />
              Back to Conbray
            </Link>
            <h1 className="mt-8 font-display text-[clamp(3rem,7.5vw,7.2rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.06em] text-ink">
              {title}
            </h1>
            <p className="mt-5 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-ink/65">
              Last updated: {updated}
            </p>
          </div>
        </section>

        <section className="bg-paper">
          <div className="container-x grid gap-10 py-12 md:py-16 lg:grid-cols-12 lg:gap-12">
            <aside className="lg:col-span-3">
              <nav aria-label="On this page" className="lg:sticky lg:top-28">
                <p className="label text-ink/65">On this page</p>
                <ol className="mt-4 space-y-2.5 border-l border-ink/15 pl-4">
                  {sections.map((section, index) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-[0.9rem] font-semibold leading-snug text-ink/65 transition-colors hover:text-ink"
                      >
                        <span className="mr-2 font-mono text-[0.62rem] tracking-[0.08em] text-ink/65">
                          0{index + 1}
                        </span>
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <div className="lg:col-span-8 lg:col-start-5">
              <div className="max-w-[46rem] text-[1.02rem] leading-[1.75] text-ink/75">
                <div className="text-[1.12rem] font-medium leading-relaxed text-ink">{intro}</div>

                {sections.map((section, index) => (
                  <section key={section.id} id={section.id} className="mt-11 scroll-mt-28 border-t border-ink/12 pt-8">
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink/65">
                      0{index + 1}
                    </p>
                    <h2 className="mt-2 font-display text-[clamp(1.65rem,2.5vw,2.2rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.04em] text-ink">
                      {section.title}
                    </h2>
                    <div className="mt-4 space-y-4 [&_a]:font-semibold [&_a]:text-ink [&_a]:underline [&_a]:decoration-signal [&_a]:decoration-2 [&_a]:underline-offset-4 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                      {section.content}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
