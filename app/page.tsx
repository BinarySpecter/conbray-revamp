import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/home/hero";
import { ProofBand } from "@/components/home/proof-band";
import { WorkSection } from "@/components/home/work-section";
import { TestimonialBand } from "@/components/home/testimonial-band";
import { Services } from "@/components/home/services";
import { Verticals } from "@/components/home/verticals";
import { WhySection } from "@/components/home/why-section";
import { ProcessSection } from "@/components/home/process";
import { ReelsSection } from "@/components/home/reels";
import { CreatorsCta } from "@/components/home/creators-cta";
import { ContactSection } from "@/components/home/contact";
import { SITE, VERTICALS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Conbray — Creators × Brands | Influencer Marketing Agency, India",
  description: SITE.description,
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE.url}/#organization`,
      name: "Conbray",
      url: SITE.url,
      description:
        "Conbray is an India-based influencer marketing agency connecting brands with the right creators across influencer campaigns, creator programmes and live commerce. 1,000+ vetted creators.",
      slogan: "Creators × Brands. We make it click.",
      email: SITE.email,
      telephone: "+91-74280-64683",
      areaServed: { "@type": "Country", name: "India" },
      logo: `${SITE.url}/images/brand/conbray-logo.png`,
      image: `${SITE.url}/og.jpg`,
      knowsAbout: VERTICALS.map((vertical) => vertical.name),
      serviceType: ["Influencer campaigns", "Creator programmes", "Live commerce"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: "Conbray",
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE.url}/#organization` },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <ProofBand />
        <WorkSection />
        <TestimonialBand />
        <Services />
        <Verticals />
        <WhySection />
        <ProcessSection />
        <ReelsSection />
        <CreatorsCta />
        <ContactSection />
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
