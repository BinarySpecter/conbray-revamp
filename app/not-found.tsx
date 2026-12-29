import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HashLink } from "@/components/hash-link";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Conbray" },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="relative overflow-hidden bg-paper">
        <div className="container-x flex min-h-[calc(100svh-72px)] flex-col justify-center py-16">
          <p className="label text-ink/65">Error 404</p>
          <h1 className="mt-5 font-display text-[clamp(3.4rem,10vw,9.5rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.065em] text-ink">
            Lost in <span className="text-signal">the feed.</span>
          </h1>
          <p className="mt-6 max-w-[30rem] text-[1.05rem] leading-relaxed text-ink/65">
            This page doesn&apos;t exist, or it moved. The good stuff is still one click away.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/" className="btn btn-primary">
              <ArrowLeft size={16} weight="bold" aria-hidden="true" />
              Back to home
            </Link>
            <HashLink href="/#contact" className="btn btn-outline">
              Start a campaign
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
            </HashLink>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
