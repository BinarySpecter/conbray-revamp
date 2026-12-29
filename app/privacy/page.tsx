import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Conbray handles the information you share when you use conbray.com or contact us about a campaign.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      intro={
        <p>
          Conbray (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) runs this website to connect
          brands with creators. This policy explains what information we collect when you use
          conbray.com, why we collect it, and how we handle it.
        </p>
      }
      sections={[
        {
          id: "information-we-collect",
          title: "Information we collect",
          content: (
            <>
              <p>
                We collect information you choose to give us, primarily when you contact us about
                a campaign. The contact form on this site prepares a pre-filled email draft in your
                own mail app. It does not store your details on this website. That draft may
                include:
              </p>
              <ul>
                <li>Your name and the brand or company you represent</li>
                <li>Your email address and phone number</li>
                <li>Budget range and category selected from the form</li>
                <li>Any details you write in the message field</li>
              </ul>
              <p>
                If you email or call us directly, we receive whatever information you choose to
                share. We do not use cookies, tracking pixels, or third-party analytics on this
                site at this time. If that changes in future, this policy will be updated to
                reflect it. The client testimonial and creator reel videos shown on this site are
                hosted by us and play directly in your browser; we do not embed third-party video
                players on page load. When you choose to open a creator&apos;s reel on Instagram,
                you leave this site and Instagram&apos;s own privacy policy and cookie practices
                apply.
              </p>
            </>
          ),
        },
        {
          id: "how-we-use-information",
          title: "How we use your information",
          content: (
            <>
              <p>We use the information you share only to:</p>
              <ul>
                <li>Respond to your enquiry and discuss a potential campaign or partnership</li>
                <li>Keep a record of brand conversations for our own reference</li>
              </ul>
              <p>
                We do not sell, rent, or share your information with third parties for marketing
                purposes. We do not use your information for anything beyond responding to your
                enquiry, unless you separately agree to something else (for example, becoming a
                client).
              </p>
            </>
          ),
        },
        {
          id: "how-we-store-information",
          title: "How we store your information",
          content: (
            <p>
              Enquiries you send us are received directly in our team email inbox. We do not
              maintain a public database of enquiries, and access is limited to the people at
              Conbray who need it to respond to you.
            </p>
          ),
        },
        {
          id: "your-rights",
          title: "Your rights",
          content: (
            <p>
              You can ask us at any time to tell you what information we hold about you, correct
              it, or delete it. Just email us at{" "}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a> and we&apos;ll action it promptly.
            </p>
          ),
        },
        {
          id: "childrens-privacy",
          title: "Children's privacy",
          content: (
            <p>
              This site and our services are intended for businesses and individuals aged 18 and
              above. We do not knowingly collect information from minors.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes to this policy",
          content: (
            <p>
              We may update this policy from time to time as our website or business practices
              evolve. The &quot;Last updated&quot; date at the top will reflect the most recent
              version.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Contact us",
          content: (
            <p>
              Questions about this policy or how your information is handled? Reach us at{" "}
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or{" "}
              <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
