import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that govern your use of conbray.com, operated by Conbray.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="September 2026"
      intro={
        <p>
          These terms govern your use of conbray.com (the &quot;Site&quot;), operated by Conbray.
          By using this Site, you agree to these terms. If you don&apos;t agree, please don&apos;t
          use the Site.
        </p>
      }
      sections={[
        {
          id: "what-this-site-is-for",
          title: "What this Site is for",
          content: (
            <p>
              This Site is an informational showcase of Conbray&apos;s work as an influencer
              marketing agency, and a way for brands and creators to get in touch with us. It does
              not process payments, and using the Site does not by itself create any contract
              between you and Conbray. Any actual campaign or partnership is agreed separately, in
              writing, once we&apos;ve spoken.
            </p>
          ),
        },
        {
          id: "intellectual-property",
          title: "Intellectual property",
          content: (
            <p>
              The Conbray name, logo, and the content of this Site (text, design and layout) belong
              to Conbray unless stated otherwise. Brand names mentioned in our case studies belong
              to their respective owners and are referenced solely to describe work we&apos;ve done
              with them; this Site does not imply their endorsement of Conbray.
            </p>
          ),
        },
        {
          id: "accuracy",
          title: "Accuracy of information",
          content: (
            <p>
              We keep the campaign figures and details on this Site accurate to the best of our
              knowledge at the time of publishing. Campaign specifics may be updated or refreshed
              over time as our work continues.
            </p>
          ),
        },
        {
          id: "acceptable-use",
          title: "Acceptable use",
          content: (
            <>
              <p>When using this Site or its contact form, please don&apos;t:</p>
              <ul>
                <li>Submit false or misleading information</li>
                <li>Attempt to interfere with the Site&apos;s normal operation</li>
                <li>Use the Site for any unlawful purpose</li>
              </ul>
            </>
          ),
        },
        {
          id: "no-warranty",
          title: "No warranty",
          content: (
            <p>
              This Site is provided &quot;as is&quot;. While we make reasonable efforts to keep it
              accurate and available, we don&apos;t guarantee it will be error-free or
              uninterrupted at all times.
            </p>
          ),
        },
        {
          id: "limitation-of-liability",
          title: "Limitation of liability",
          content: (
            <p>
              To the extent permitted by law, Conbray is not liable for any indirect or
              consequential loss arising from your use of this Site. Nothing here limits liability
              that cannot legally be limited.
            </p>
          ),
        },
        {
          id: "governing-law",
          title: "Governing law",
          content: (
            <p>
              These terms are governed by the laws of India. Any disputes will be subject to the
              jurisdiction of the courts in India.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes to these terms",
          content: (
            <p>
              We may update these terms as our Site or business evolves. Continued use of the Site
              after changes means you accept the updated terms.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Contact us",
          content: (
            <p>
              Questions about these terms? Reach us at{" "}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or{" "}
              <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
