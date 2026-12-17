import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  // "Contact Us" (36 characters with the brand) spent the SERP line on a word nobody
  // searches alone; name the service, the market and the intent instead.
  title: "Contact Exzelon — Chicago Staffing and Recruiting Agency",
  description: "Reach Exzelon's Chicago recruiting team by phone, email or the contact form — for hiring briefs, applications, and questions about open roles.",
  path: "/contact",
});

const channels = [
  { icon: "map-pin", label: "Visit us", value: `${site.address.line1}, ${site.address.city}, ${site.address.state} ${site.address.zip}`, href: undefined },
  { icon: "mail", label: "Email us", value: site.email, href: `mailto:${site.email}` },
  { icon: "phone", label: "Call us", value: site.phone, href: site.phoneHref },
];

export default function ContactPage() {
  // The contact page is the site's NAP surface (address, phone, email in the markup) but it
  // declared only the org node and a breadcrumb — no page entity at all. A `ContactPage`
  // naming the org as `mainEntity` ties the phone number, the address and the page together
  // for entity extraction, which is what local and answer-engine surfaces read.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${site.url}/contact#webpage`,
    url: `${site.url}/contact`,
    name: "Contact Exzelon — Chicago Staffing and Recruiting Agency",
    description:
      "Reach Exzelon's Chicago recruiting team by phone, email or the contact form — for hiring briefs, applications, and questions about open roles.",
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#organization` },
    mainEntity: { "@id": `${site.url}/#organization` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHeader
        eyebrow="Contact Us"
        crumbs={[{ label: "Contact Us" }]}
        title={<>Let&apos;s <span className="text-gradient">talk</span></>}
        description="Questions about a role, hiring needs, or anything else? Our Chicago team is here to help — we typically reply within one business day."
      />

      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_1.1fr] sm:py-20">
        {/* Left: details */}
        <div>
          <div className="grid gap-4 sm:grid-cols-2">
            {channels.map((c) => {
              const inner = (
                <div className="group h-full rounded-2xl border border-sand-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-[var(--shadow-card)]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <Icon name={c.icon} className="h-5 w-5" />
                  </span>
                  <div className="mt-4 text-sm font-semibold text-slate-500">{c.label}</div>
                  <div className="mt-1 font-medium text-ink-900">{c.value}</div>
                </div>
              );
              return c.href ? (
                <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                  {inner}
                </a>
              ) : (
                <div key={c.label}>{inner}</div>
              );
            })}
          </div>

          <Reveal>
            <div className="mt-6 overflow-hidden rounded-2xl border border-sand-200">
              <iframe
                title="Exzelon office location"
                src="https://www.google.com/maps?q=6422+N+Maplewood+Ave,+Chicago,+IL+60645&output=embed"
                className="h-64 w-full grayscale-[0.2]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <div className="mt-6 rounded-2xl bg-ink-900 p-6 text-white">
            <div className="flex items-center gap-2">
              <Icon name="clock" className="h-5 w-5 text-accent-500" />
              <span className="text-lg font-bold">One business day</span>
            </div>
            <p className="mt-2 text-sm text-brand-100/70">
              A specialist recruiter in your field reviews every enquiry and typically responds within
              one business day.
            </p>
          </div>
        </div>

        {/* Right: form */}
        <div>
          <div className="rounded-2xl border border-sand-200 bg-white p-7 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="text-2xl font-bold text-ink-900">Send us a message</h2>
            <p className="mt-1 text-sm text-slate-500">Fill out the form and we&apos;ll be in touch.</p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
