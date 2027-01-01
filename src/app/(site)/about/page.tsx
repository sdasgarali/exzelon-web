import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal, StaggerGroup, staggerItem } from "@/components/motion/reveal";
import { MotionItem } from "@/components/motion/motion-item";
import { Icon } from "@/components/ui/icon";
import { ButtonLink } from "@/components/ui/button";
import { CtaBanner } from "@/components/cta-banner";
import { values } from "@/content/site-content";
import { jobsEnabled } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  // "About Us" spent only 34 of the ~60 SERP characters and targeted nothing; the page is the
  // site's trust surface and carried 1 click in the last 28 days while the home page lost 9.
  title: "About Our Chicago Staffing Agency",
  description: "Exzelon — NextGen Hires is a Chicago staffing and recruitment agency. Our mission, the twelve sectors we staff, and the values we hire by.",
  path: "/about",
});

const missionVision = [
  {
    icon: "target",
    title: "Our Mission",
    body: "To connect skilled professionals with meaningful careers and help employers build exceptional teams — quickly, fairly, and with full compliance at every step.",
  },
  {
    icon: "trending-up",
    title: "Our Vision",
    body: "To be the most trusted next-generation hiring partner in the industries we serve, where every placement moves a career and a company forward.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        crumbs={[{ label: "About Us" }]}
        title={<>Hiring, <span className="text-gradient">reimagined</span> for the next generation</>}
        description="Exzelon — NextGen Hires is a specialist recruitment and staffing partner connecting talented professionals with the right opportunities across every industry."
      >
        <ButtonLink href="/contact" variant="accent" size="lg">Work with us</ButtonLink>
        {/* The jobs board is flag-gated; linking to /jobs while it is off sends crawlers
            and users through a redirect to /contact, so point at the hub instead. */}
        {jobsEnabled ? (
          <ButtonLink href="/jobs" variant="light" size="lg">Browse jobs</ButtonLink>
        ) : (
          <ButtonLink href="/opportunities" variant="light" size="lg">Browse opportunities</ButtonLink>
        )}
      </PageHeader>

      {/* Who we are */}
      <Section id="who-we-are">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              title="A team of specialists who care about the outcome"
              description="We're recruiters, credentialing experts, and industry insiders who believe hiring should be human. Every day we match compassionate nurses, skilled tradespeople, sharp accountants, and brilliant engineers with employers who value them."
            />
            <p className="mt-5 leading-relaxed text-slate-600">
              Headquartered in Chicago, Exzelon serves employers and job seekers across the United States.
              What sets us apart is specialization — dedicated recruiters in each sector who understand the
              credentials, culture, and cadence of the work — paired with a relentless focus on compliance
              and candidate experience.
            </p>
          </div>
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              {[
                // Same rule as the home stats strip and the /for-clients proof list: every value
                // here has to be one the site can evidence. This block used to read "9 days /
                // Avg. time to offer" and "99% / Compliance pass rate" — the last two
                // unevidenced figures left anywhere on the site after the 2026-12-26 sweep —
                // so it now states the sector count (derived from industries), free-for-job-
                // seekers (hero + FAQ), the credential-verification policy (/resources/compliance)
                // and US-wide coverage (the org's areaServed).
                { icon: "users", value: "12", label: "Sectors served" },
                { icon: "shield-check", value: "Free", label: "For job seekers" },
                { icon: "badge-check", value: "Day one", label: "Credentials verified before" },
                { icon: "map-pin", value: "US-wide", label: "Talent network" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-sand-200 bg-white p-6 shadow-[var(--shadow-card)]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon name={s.icon} className="h-5 w-5" />
                  </span>
                  <div className="mt-4 text-2xl font-extrabold text-ink-900">{s.value}</div>
                  <div className="text-sm text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* How we work — the page is the site's trust surface and was 333 words of values copy:
          it described what Exzelon believes but never what actually happens to a vacancy. This
          section states the process (all of it already claimed on /resources/compliance and in
          the FAQ) and links the two pages a reader would check next. No figures are asserted. */}
      <Section id="how-we-work">
        <SectionHeading
          align="center"
          eyebrow="The process"
          title="How a search runs with us"
          description="The same four steps cover every sector we staff — whether the seat is one nurse, one electrician or a full crew."
        />
        <ol className="mx-auto mt-14 grid max-w-5xl gap-6 sm:grid-cols-2">
          {[
            {
              n: "01",
              title: "The brief",
              body: "One call on the role itself: the licence or credential the job legally requires, the shift, the site, the systems, and the pay band. If any of those is wrong, this is where it gets corrected — before a single candidate is approached.",
            },
            {
              n: "02",
              title: "Market map and sourcing",
              body: "We go to the people already doing the work, not only the ones reading a job board — the employers and corridors in that sector, the people who are employed and not looking, and the candidates who have spoken to us before.",
            },
            {
              n: "03",
              title: "Verification before the shortlist",
              body: "Licences checked at the primary source, background and reference checks, I-9 and right-to-work confirmation, and safety certifications tracked for the trades. Nothing is presented to an employer as verified until it has been.",
            },
            {
              n: "04",
              title: "Shortlist, offer, day one",
              body: "You get a shortlist you can compare against the brief, we manage the offer and the onboarding paperwork, and the terms you signed govern the placement after the start date.",
            },
          ].map((s) => (
            <li key={s.n} className="rounded-2xl border border-sand-200 bg-white p-8 shadow-[var(--shadow-card)]">
              <span className="text-sm font-bold tracking-widest text-brand-600">{s.n}</span>
              <h3 className="mt-3 text-lg font-bold text-ink-900">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-10 max-w-3xl text-center leading-relaxed text-slate-600">
          Our office is at 6422 N Maplewood Ave, Chicago, IL 60645, and we place candidates across the
          Chicago metro and nationwide. What each verification step involves is set out on our{" "}
          <Link
            href="/resources/compliance"
            className="font-medium text-brand-700 underline decoration-brand-300 underline-offset-2 hover:text-brand-800"
          >
            compliance page
          </Link>
          ; the engagement itself — how fees, contracts and guarantees work — is covered in{" "}
          <Link
            href="/for-clients"
            className="font-medium text-brand-700 underline decoration-brand-300 underline-offset-2 hover:text-brand-800"
          >
            For Clients
          </Link>
          .
        </p>
      </Section>

      {/* Mission & Vision */}
      <Section id="mission" className="bg-sand-50">
        <SectionHeading align="center" title="What drives us forward" />
        <StaggerGroup className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          {missionVision.map((m) => (
            <MotionItem key={m.title} variants={staggerItem}>
              <div className="h-full rounded-2xl border border-sand-200 bg-white p-8 shadow-[var(--shadow-card)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
                  <Icon name={m.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-ink-900">{m.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{m.body}</p>
              </div>
            </MotionItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* Values */}
      <Section id="values">
        <SectionHeading
          align="center"
          title="The principles we hire by"
          description="Six commitments that shape every placement and every partnership."
        />
        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <MotionItem key={v.title} variants={staggerItem}>
              <div className="group h-full rounded-2xl border border-sand-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-[var(--shadow-card)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <Icon name={v.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-lg font-bold text-ink-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.description}</p>
              </div>
            </MotionItem>
          ))}
        </StaggerGroup>
      </Section>

      <CtaBanner
        title="Ready to work with a partner who cares about the outcome?"
        subtitle="Whether you're growing a team or growing your career, let's talk."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "For Clients", href: "/for-clients" }}
      />
    </>
  );
}
