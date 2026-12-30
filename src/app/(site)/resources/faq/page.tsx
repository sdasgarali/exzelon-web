import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/ui/section";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBanner } from "@/components/cta-banner";
import { faqs } from "@/content/site-content";
import { jobsEnabled, site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  // Was a bare "FAQ" (29 characters with the brand) — no query term on the page that
  // answers the questions people actually search: cost, timelines, licensing.
  title: "Staffing Agency FAQ: Cost, Timelines & Licensing",
  description: "What candidates and employers ask most about working with a staffing agency — cost, placement timelines, licensing and compliance, travel assignments.",
  path: "/resources/faq",
});

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    // Every sector Q&A block already identifies its entity (`<page>#faq`); this page's
    // FAQPage was the only one without an @id, so the site's largest Q&A set had no stable
    // identifier for an answer engine to cite or for a crawler to de-duplicate.
    "@id": `${site.url}/resources/faq#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHeader
        eyebrow="FAQ"
        crumbs={[{ label: "Resources", href: "/resources" }, { label: "FAQ" }]}
        title={<>Frequently asked <span className="text-gradient">questions</span></>}
        description="Everything candidates and employers commonly ask. Still stuck? Reach out any time."
        align="center"
      />
      <Section>
        <FaqAccordion />
      </Section>
      <CtaBanner
        title="Still have questions?"
        subtitle="Our team is happy to help — reach out and we'll get back to you within one business day."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={jobsEnabled ? { label: "Browse Jobs", href: "/jobs" } : { label: "Explore opportunities", href: "/opportunities" }}
      />
    </>
  );
}
