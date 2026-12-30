import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Section, SectionHeading } from "@/components/ui/section";
import { StaggerGroup, staggerItem } from "@/components/motion/reveal";
import { MotionItem } from "@/components/motion/motion-item";
import { Icon } from "@/components/ui/icon";
import { CtaBanner } from "@/components/cta-banner";
import { complianceItems } from "@/content/site-content";
import { pageMetadata } from "@/lib/seo";

// The title was a bare "Compliance": this page is linked from the footer of every route, so
// it is one of the most-crawled URLs on the site, and it was the only indexable page whose
// title carried no query term. It now names the market and the work.
export const metadata: Metadata = pageMetadata({
  title: "Staffing Compliance in Chicago: Licensing and Screening",
  description:
    "How Exzelon verifies licences at the primary source, runs background and I-9 checks, and keeps each placement's credentials current and audit-ready.",
  path: "/resources/compliance",
});

export default function CompliancePage() {
  return (
    <>
      <PageHeader
        eyebrow="Compliance"
        crumbs={[{ label: "Resources", href: "/resources" }, { label: "Compliance" }]}
        title={<>Compliance you can <span className="text-gradient">count on</span></>}
        description="Every placement is fully vetted, credentialed, and audit-ready. Here's how we keep candidates and clients protected at every step."
      />

      <Section>
        <SectionHeading
          align="center"
          eyebrow="Our standards"
          title="Six pillars of compliance"
          description="Non-negotiable checks that make every Exzelon placement safe and reliable."
        />
        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {complianceItems.map((item) => (
            <MotionItem key={item.title} variants={staggerItem}>
              <div className="group h-full rounded-2xl border border-sand-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-[var(--shadow-card)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <Icon name="badge-check" className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-lg font-bold text-ink-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            </MotionItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* What the pillars mean when they are actually run. Written as process, not as claims:
          no certifications, audit results or client names are asserted anywhere below. */}
      <Section className="bg-sand-50">
        <SectionHeading
          eyebrow="In practice"
          title="What each check actually involves"
          description="Compliance language is easy to write and hard to prove. Here is what those six checks mean when we run them."
        />
        <div className="mx-auto mt-12 max-w-3xl space-y-8 leading-relaxed text-slate-600">
          <div>
            <h3 className="text-lg font-bold text-ink-900">License verification at the primary source</h3>
            <p className="mt-2">
              A licence number typed into a form proves nothing. We check against the register that
              issues it — the state licensing board for nurses and clinicians, the municipal or
              county register for trades that license locally, the issuing body for a specialty
              certification — and the licence number, the jurisdiction and the expiry date are
              recorded on the candidate&apos;s file. If a register cannot be checked independently,
              the credential stays unverified and is not presented.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-ink-900">Licensing is local, not national</h3>
            <p className="mt-2">
              Where the work happens decides which credential matters. Electricians in Illinois are
              licensed largely at the municipal level rather than by the state, so a journeyman card
              from one city does not automatically travel to a site in another. Nurses are licensed
              by the board of the state they practise in. Professional engineers are licensed by
              state board, and a PE does not cross a state line until the comity application clears.
              For any role carrying a credential, the first question on a brief is which jurisdiction
              governs the site — not what the CV says.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-ink-900">Background screening scoped to the role</h3>
            <p className="mt-2">
              Screening is set by the client and the role rather than applied uniformly: criminal
              history at county, state or national level, employment and reference checks, motor
              vehicle records for driving roles, drug testing and occupational-health steps where
              the worksite requires them. What matters commercially is that the scope is agreed in
              writing before the search starts, because a candidate who clears one scope and fails a
              wider one costs everyone a fortnight.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-ink-900">Right-to-work and I-9</h3>
            <p className="mt-2">
              Employment eligibility is confirmed with the Form I-9 and the documents it requires,
              completed inside the legal window after the start date rather than after the first
              invoice. Where a client is enrolled in E-Verify, that step runs as part of onboarding
              so the case is closed before the placement is billed.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-ink-900">Credentialing that stays current</h3>
            <p className="mt-2">
              In healthcare and other regulated settings a credential that lapses mid-assignment
              stops the placement. Files carry expiry dates for licences, certifications,
              immunisation records and required training, and those dates are tracked so renewals
              are chased before they fall due rather than after a compliance officer asks for them.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-ink-900">Questions worth asking any staffing vendor</h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            The answers separate an agency that runs a compliance process from one that inherits
            whatever paperwork the candidate happened to have. Ask these before the first placement:
          </p>
          <ul className="mt-6 space-y-3 leading-relaxed text-slate-600">
            <li className="flex gap-3">
              <Icon name="badge-check" className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
              <span>Who verifies the licence, against which register, and where is that recorded?</span>
            </li>
            <li className="flex gap-3">
              <Icon name="badge-check" className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
              <span>How are expiry dates tracked, and who tells you when one is about to lapse?</span>
            </li>
            <li className="flex gap-3">
              <Icon name="badge-check" className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
              <span>What is the screening scope in writing, and who absorbs the cost if it has to widen?</span>
            </li>
            <li className="flex gap-3">
              <Icon name="badge-check" className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
              <span>Who employs the worker — the agency or you — and whose insurance covers the site?</span>
            </li>
            <li className="flex gap-3">
              <Icon name="badge-check" className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
              <span>Where do candidate and client records live, who can read them, and how long are they kept?</span>
            </li>
          </ul>
        </div>
      </Section>

      <Section id="data-protection" className="bg-sand-50 scroll-mt-24">
        <div className="mx-auto max-w-3xl rounded-4xl border border-sand-200 bg-white p-8 shadow-[var(--shadow-card)] sm:p-10">
          <h2 className="text-2xl font-bold text-ink-900">Our commitment</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-slate-600">
            <p>
              Exzelon adheres to all applicable federal, state, and industry-specific employment
              regulations. We verify credentials at the primary source, complete background and
              reference checks appropriate to each role, and confirm right-to-work for every candidate
              we place.
            </p>
            <p>
              For healthcare and other regulated sectors, our credentialing team maintains current,
              audit-ready files and tracks expirations proactively so our clients are never exposed to
              lapses. All candidate and client data is handled under strict privacy and confidentiality
              standards.
            </p>
          </div>
        </div>
      </Section>

      <CtaBanner
        title="Have a compliance question?"
        subtitle="Our credentialing team is happy to walk you through our process in detail."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "For Clients", href: "/for-clients" }}
      />
    </>
  );
}
