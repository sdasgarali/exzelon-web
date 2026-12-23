import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/motion/reveal";
import { site } from "@/lib/site";
import type { Industry } from "@/content/industries";
import { getIndustryFaqs } from "@/content/industry-faqs";

/**
 * Sector Q&A for an /opportunities/<industry> page.
 *
 * Rendered as static headings and paragraphs rather than an accordion: the answers have to be
 * in the server HTML for a crawler or an answer engine to read them, and the site already has
 * one {@link FaqAccordion} for the short FAQ page. The FAQPage entity is emitted alongside so
 * the same Q&A is machine-readable. Nothing renders for a slug with no entry.
 */
export function IndustryFaq({ industry }: { industry: Industry }) {
  const faqs = getIndustryFaqs(industry.slug);
  if (!faqs?.length) return null;

  // "a electrical search", "a information technology search": the sector name is interpolated
  // into a sentence that hard-coded "a", so half the hubs shipped a grammar error in the
  // visible intro above their Q&A.
  const label = industry.name.toLowerCase();
  const withArticle = `${/^[aeiou]/.test(label) ? "an" : "a"} ${label}`;

  const pageUrl = `${site.url}/opportunities/${industry.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <Section className="bg-sand-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SectionHeading
        eyebrow={`${industry.name} questions`}
        title={`${industry.name} hiring: the questions we get asked`}
        description={`What employers and candidates ask before ${withArticle} search starts — and what the answer changes about the brief.`}
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {faqs.map((f, i) => (
          <Reveal key={f.question} delay={i * 0.1}>
            <div className="flex h-full flex-col rounded-2xl border border-sand-200 bg-white p-7 shadow-[var(--shadow-card)]">
              <h3 className="text-base font-bold leading-snug text-ink-900">{f.question}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.answer}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
