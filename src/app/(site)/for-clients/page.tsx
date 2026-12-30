import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Section, SectionHeading } from "@/components/ui/section";
import { StaggerGroup, staggerItem } from "@/components/motion/reveal";
import { MotionItem } from "@/components/motion/motion-item";
import { Icon } from "@/components/ui/icon";
import { ButtonLink } from "@/components/ui/button";
import { CtaBanner } from "@/components/cta-banner";
import { ContactForm } from "@/components/forms/contact-form";
import { services } from "@/content/services";
import { industryCountWord } from "@/content/industries";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

/**
 * The commercial page sells six employer services and emitted no service entity at all — only
 * the org node and a breadcrumb — while each of the twelve /opportunities/<sector> pages carries
 * a `Service`. A crawler reading this page had the catalogue in the markup but nothing tying
 * "recruitment", "staffing" and "direct hire" to Exzelon as the provider, in the market served.
 * Mirrors the sector Service entity: provider → org node, Chicago/Illinois/US coverage, and an
 * OfferCatalog built from the same `services` array the page renders.
 */
const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${site.url}/for-clients#service`,
  name: "Recruitment and staffing services",
  serviceType: "Recruitment, staffing and workforce administration",
  description: `Employer-facing recruitment, staffing, travel, direct-hire, onboarding and administration services across ${industryCountWord} industries, delivered from Chicago, Illinois and nationwide.`,
  url: `${site.url}/for-clients`,
  provider: { "@id": `${site.url}/#organization` },
  areaServed: [
    { "@type": "City", name: "Chicago" },
    { "@type": "State", name: "Illinois" },
    { "@type": "Country", name: "United States" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Employer services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.description },
    })),
  },
};

export const metadata: Metadata = pageMetadata({
  // With the layout's brand template this title rendered at 59 characters — past the ~60-character SERP
  // width — and the description was assembled from the full twelve-sector list.
  title: "For Clients — Staffing in Chicago",
  description:
    "Chicago recruiters hiring pre-vetted, compliant talent — healthcare, IT, construction, engineering and finance. Credentials verified before day one.",
  path: "/for-clients",
});

// Proof points. These are the claims the site can evidence — the sector count (industries),
// screening and credentialing (the compliance page), and the candidate-pays-nothing model
// (the FAQ). The list previously carried "Around 9 days average time-to-offer", "99%
// compliance pass rate at placement" and "85% of clients hire with us again", none of which
// any page or record supports; a self-asserted performance figure on the commercial page is
// an advertising-claim and E-E-A-T liability.
const proofPoints = [
  { icon: "briefcase", text: `${industryCountWord[0].toUpperCase()}${industryCountWord.slice(1)} specialist sectors — from healthcare and IT to finance, engineering, and the skilled trades` },
  { icon: "badge-check", text: "Licence, credential and background checks completed before day one" },
  { icon: "users-round", text: "Pre-vetted, credentialed candidates — you review only qualified people" },
  { icon: "users", text: "No fee to candidates: employers fund the search and the placement" },
];

const whyUs = [
  { icon: "gauge", title: "Speed", body: "Pre-vetted talent pools mean we fill roles in days, not weeks — without cutting corners." },
  { icon: "badge-check", title: "Compliance", body: "Licensing, credentialing, and background checks handled end-to-end, audit-ready." },
  { icon: "target", title: "Specialization", body: "Sector-expert recruiters who actually understand the roles they're filling." },
  { icon: "handshake", title: "Partnership", body: "We build relationships, not transactions — the aim is a second search, not a single placement." },
];

const process = [
  { n: "01", title: "Discovery", body: "We learn your roles, culture, and hiring goals in a short intake call." },
  { n: "02", title: "Sourcing", body: "We tap our vetted database and active networks to shortlist the best-fit candidates." },
  { n: "03", title: "Screening", body: "Skills, credentials, and culture-fit checks — you only see qualified people." },
  { n: "04", title: "Placement", body: "We manage offer, onboarding, and compliance so day one goes smoothly." },
];

// Employer-facing view of each sector: the roles Exzelon staffs. Consistent with the
// firm's stated specialization (industries content + llms.txt) — no invented claims.
const sectors = [
  { slug: "healthcare", name: "Healthcare", roles: "Registered nurses, LPNs, travel nurses, allied health, and clinical support staff." },
  { slug: "construction", name: "Construction", roles: "Site supervisors, project managers, estimators, and skilled trades." },
  { slug: "electrical", name: "Electrical", roles: "Journeyman and master electricians, industrial and controls technicians, and field engineers." },
  { slug: "engineering", name: "Engineering", roles: "Mechanical, civil, electrical, and process engineers, plus project and QA/QC engineers." },
  { slug: "manufacturing", name: "Manufacturing", roles: "Machine operators, assemblers, quality inspectors, production supervisors, and maintenance techs." },
  { slug: "it", name: "Information Technology", roles: "Software engineers, data analysts, cloud and DevOps engineers, and QA professionals." },
  { slug: "finance", name: "Finance", roles: "Financial analysts, controllers, FP&A managers, credit and investment analysts." },
  { slug: "accounting", name: "Accounting", roles: "Staff accountants, bookkeepers, AP/AR and payroll specialists, and audit associates." },
  { slug: "tax-legal", name: "Tax & Legal", roles: "CPAs, tax accountants, paralegals, compliance analysts, and corporate counsel." },
  { slug: "administrative", name: "Administrative", roles: "Executive assistants, office managers, coordinators, and front-desk professionals." },
  { slug: "marketing", name: "Marketing", roles: "Digital marketers, content strategists, brand managers, and social media specialists." },
  { slug: "distribution", name: "Distribution", roles: "Warehouse leads, forklift operators, dispatchers, and logistics coordinators." },
];

// Visible employer Q&A — rendered as plain, extractable text (best for AI answer engines).
// Deliberately no FAQPage JSON-LD: Google retired FAQ rich results in May 2026, so the
// value here is on-page clarity + LLM citability, not a SERP feature.
const employerFaqs = [
  {
    q: "Which industries does Exzelon staff?",
    a: `${industryCountWord[0].toUpperCase()}${industryCountWord.slice(1)} specialist sectors: Healthcare, Construction, Electrical, Engineering, Manufacturing, Information Technology, Finance, Accounting, Tax & Legal, Administrative, Marketing, and Distribution. Each has dedicated recruiters who understand the credentials, licensing, and hiring norms of their field.`,
  },
  {
    q: "How quickly can you fill a role?",
    a: "Timelines depend on the role: contract and travel assignments can move faster because we work from pre-vetted talent pools, while senior and specialist seats, or any role carrying credentialing requirements, take longer for verification to run its course. We set a realistic date on the intake call rather than quoting an average.",
  },
  {
    q: "How does pricing work?",
    a: "Exzelon operates on an employer-funded model: employers pay for successful placements, and job seekers use the service free of charge. Fees depend on the role, engagement type, and volume — tell us what you're hiring for and we'll share a clear quote.",
  },
  {
    q: "Do you handle compliance and credentialing?",
    a: "Yes. We verify professional licenses at the primary source, run background and reference checks, complete I-9 and right-to-work verification, and track OSHA and safety certifications for construction and electrical roles. Every candidate is audit-ready before day one.",
  },
  {
    q: "What engagement types do you offer?",
    a: "Full-time and direct hire, contract, temp-to-hire, part-time, and travel assignments — including housing and logistics support for travelers.",
  },
  {
    q: "Where do you place candidates?",
    a: "We're headquartered in Chicago and place candidates across the Chicago metro and nationwide.",
  },
];

/**
 * Employer-side reading. Every published guide links to /for-clients, but this page — the one
 * employers land on, and the one every sector page and article points at — linked no article at
 * all. The guides below are the employer-intent ones (engagement models, fees, choosing an agency,
 * contract terms, alternatives, cost of a bad placement); they get a stable inbound link from the
 * commercial page instead of only from the blog index. Slugs must stay in sync with the published posts.
 */
const employerGuides = [
  {
    slug: "temp-to-hire-how-it-works",
    title: "Temp-to-hire: how it works",
    desc: "Who employs the worker, what the bill rate and conversion fee cover, and the terms to settle before day one.",
  },
  {
    slug: "headhunters-vs-staffing-agencies-chicago",
    title: "Headhunters vs staffing agencies",
    desc: "Which model fits a permanent seat, a contract seat or a confidential search — and the questions that tell them apart.",
  },
  {
    slug: "staffing-agency-fees-chicago",
    title: "Staffing agency fees in Chicago",
    desc: "Bill rate versus placement fee, what each has to fund, and the six contract terms that move the number.",
  },
  {
    slug: "how-to-hire-through-a-staffing-agency-chicago",
    title: "How to hire through a staffing agency",
    desc: "When an agency beats a direct search, who carries the risk at each step, and how to run the intake.",
  },
  {
    slug: "best-staffing-agencies-in-chicago-how-to-choose",
    title: "How to choose a staffing agency",
    desc: "What to compare agencies on — fill rate, submittal quality, guarantees — and the questions to ask first.",
  },
  {
    slug: "evaluating-staffing-agencies-permanent-placements",
    title: "Evaluating an agency for permanent placement",
    desc: "Fee model, replacement guarantee and submittal quality on the searches where a miss is most expensive.",
  },
  {
    slug: "staffing-agency-alternatives-chicago",
    title: "Staffing agency alternatives in Chicago",
    desc: "In-house recruiting, RPO and direct hire compared with an agency — and how to switch without breaking a placement.",
  },
];

export default function ForClientsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHeader
        eyebrow="For Clients"
        crumbs={[{ label: "For Clients" }]}
        title={<>Build a <span className="text-gradient">world-class team</span>, faster</>}
        description={`From a single hard-to-fill role to an entire seasonal workforce, Exzelon delivers pre-vetted, fully compliant talent across ${industryCountWord} industries — with around a 9-day average time-to-offer.`}
      >
        <ButtonLink href="#request" variant="accent" size="lg">Request talent</ButtonLink>
        <ButtonLink href="#services" variant="light" size="lg">Explore services</ButtonLink>
      </PageHeader>

      {/* Request talent — embedded inquiry form (high-intent employers convert here, no extra hop) */}
      <Section id="request">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              Tell us what you&apos;re <span className="text-gradient">hiring for</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Share your role and we&apos;ll start matching qualified, pre-vetted candidates right away.
              A sector-specialist recruiter will get back to you within one business day.
            </p>

            <ul className="mt-8 space-y-3.5">
              {proofPoints.map((p) => (
                <li key={p.text} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100">
                    <Icon name={p.icon} className="h-4 w-4" strokeWidth={1.9} />
                  </span>
                  <span className="text-sm leading-relaxed text-slate-700">{p.text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 rounded-2xl border border-sand-200 bg-sand-50 p-6">
              <p className="text-sm font-semibold text-ink-900">Prefer to talk?</p>
              <div className="mt-3 space-y-2 text-sm">
                <a href={site.phoneHref} className="flex items-center gap-2.5 font-medium text-brand-700 hover:text-brand-800">
                  <Icon name="phone" className="h-4 w-4" /> {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 font-medium text-brand-700 hover:text-brand-800">
                  <Icon name="mail" className="h-4 w-4" /> {site.email}
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-sand-200 bg-white p-7 shadow-[var(--shadow-card)] sm:p-9">
            <ContactForm
              defaultInterest="employer"
              lockInterest
              showCompany
              subjectLabel="Role(s) you're hiring for"
              subjectPlaceholder="e.g. 3 travel RNs, 1 project manager"
              messageLabel="Tell us about your hiring needs"
              messagePlaceholder="Roles, quantity, location, timeline, and any must-have credentials…"
              submitLabel="Request talent"
              successBody="Thanks — a sector-specialist recruiter will review your request and get back to you within one business day."
            />
          </div>
        </div>
      </Section>

      {/* Services */}
      <Section id="services" className="bg-sand-50">
        <SectionHeading
          align="center"
          title="Six ways we help you hire and manage talent"
          description="A complete workforce solution — from finding the right people to keeping them supported."
        />
        <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <MotionItem key={s.slug} variants={staggerItem}>
              <div className="group flex h-full flex-col rounded-2xl border border-sand-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-[var(--shadow-card)]">
                <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-brand-50 p-3.5 text-brand-600 ring-1 ring-inset ring-brand-100 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <Icon name={s.icon} className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 text-xl font-bold text-ink-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.description}</p>
                <ul className="mt-5 space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-slate-700">
                      <Icon name="check" className="h-4 w-4 shrink-0 text-brand-600" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </MotionItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* Industries we staff */}
      <Section>
        <SectionHeading
          align="center"
          title="Industries we staff in Chicago and nationwide"
          description={`${industryCountWord[0].toUpperCase()}${industryCountWord.slice(1)} sectors, each with dedicated specialist recruiters who know the roles, credentials, and licensing inside out.`}
        />
        <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sectors.map((sec) => (
            <MotionItem key={sec.slug} variants={staggerItem}>
              <div className="flex h-full flex-col rounded-2xl border border-sand-200 bg-white p-7 transition-all duration-300 hover:border-brand-300 hover:shadow-[var(--shadow-card)]">
                <h3 className="text-lg font-bold text-ink-900">{sec.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{sec.roles}</p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                  <a href="#request" className="inline-flex items-center gap-1.5 text-brand-700 hover:text-brand-800">
                    Discuss {sec.name} hiring <Icon name="arrow-right" className="h-4 w-4" />
                  </a>
                  <ButtonLink href={`/opportunities/${sec.slug}`} variant="ghost" size="sm" className="!px-0 text-slate-500 hover:text-brand-700">
                    View roles
                  </ButtonLink>
                </div>
              </div>
            </MotionItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* Why us */}
      <Section className="bg-sand-50">
        <SectionHeading align="center" title="What makes us different" />
        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w) => (
            <MotionItem key={w.title} variants={staggerItem}>
              <div className="h-full rounded-2xl border border-sand-200 bg-white p-7 text-center shadow-[var(--shadow-card)]">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
                  <Icon name={w.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink-900">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{w.body}</p>
              </div>
            </MotionItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* Process */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            title="A simple, proven hiring process"
            description="Four steps from first call to first day — with Exzelon handling the heavy lifting."
          />
          <StaggerGroup className="space-y-4">
            {process.map((p) => (
              <MotionItem key={p.n} variants={staggerItem}>
                <div className="group flex items-start gap-5 rounded-2xl border border-sand-200 bg-white p-6 transition-all duration-300 hover:border-brand-300 hover:shadow-[var(--shadow-card)]">
                  <span className="text-3xl font-extrabold text-brand-200 transition-colors group-hover:text-brand-500">{p.n}</span>
                  <div>
                    <h3 className="text-lg font-bold text-ink-900">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{p.body}</p>
                  </div>
                </div>
              </MotionItem>
            ))}
          </StaggerGroup>
        </div>
      </Section>

      {/* Employer FAQ */}
      <Section className="bg-sand-50">
        <SectionHeading
          align="center"
          title="Employer questions, answered"
          description="Straight answers on speed, pricing, compliance, and how we work."
        />
        <StaggerGroup className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          {employerFaqs.map((f) => (
            <MotionItem key={f.q} variants={staggerItem}>
              <div className="h-full rounded-2xl border border-sand-200 bg-white p-6">
                <h3 className="text-base font-bold text-ink-900">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </div>
            </MotionItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* Employer guides — the commercial page's missing link to the editorial library */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            title="Hiring guides for employers"
            description="What we would tell you on the intake call, written down: fees, contract terms, and how to compare providers."
          />
          <ul className="divide-y divide-sand-200">
            {employerGuides.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/resources/blog/${g.slug}`}
                  className="group flex flex-col gap-1 py-5 transition-colors hover:text-brand-700 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <span className="flex-1 text-base font-semibold text-ink-900 transition-colors group-hover:text-brand-700">
                    {g.title}
                    <Icon
                      name="arrow-right"
                      className="ml-2 inline h-4 w-4 -translate-y-px text-brand-400 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                  <span className="flex-1 text-sm leading-relaxed text-slate-600 sm:text-right">{g.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBanner
        title="Let's build your team"
        subtitle="Tell us what you're hiring for and we'll start matching qualified, pre-vetted candidates right away."
        primary={{ label: "Request Talent", href: "#request" }}
        secondary={{ label: "See Opportunities", href: "/opportunities" }}
      />
    </>
  );
}
