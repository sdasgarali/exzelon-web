/**
 * Employer services — rendered on /for-clients (the commercial page) as six cards.
 *
 * The descriptions were recovered verbatim from the original site and read as generic
 * boilerplate ("a team of experienced recruiters who are experts in their fields"), which
 * added no substance to the page employers land on. Each one now says what the service
 * actually involves and what the client has to settle, in the same no-invented-claims
 * register as the sector guides and the compliance page. The `points` lists are unchanged.
 */

import { industryCountWord } from "@/content/industries";
import { jobsEnabled } from "@/lib/site";

export type Service = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  points: string[];
};

export const services: Service[] = [
  {
    slug: "recruitment",
    title: "Recruitment",
    description:
      "One specialist recruiter per discipline, working the search end to end: writing the brief with you, sourcing active and passive candidates, screening against the licence and systems the seat actually uses, and arranging the interviews.",
    icon: "users-round",
    points: ["Sector-specialist recruiters", "Pre-vetted talent pool", "Fast, efficient matching"],
  },
  {
    slug: "staffing",
    title: "Staffing",
    description:
      "Temporary and contract cover on our payroll: we employ the worker, carry the payroll, workers' compensation and employment paperwork, and invoice you for hours worked while you direct the work. Runs from a single shift to a multi-month project, with conversion terms agreed in writing first.",
    icon: "briefcase",
    points: ["Temp & temp-to-hire", "Seasonal surge cover", "Long-term contracts"],
  },
  {
    slug: "travelers",
    title: "Travelers",
    description:
      "For assignments that need people on site away from home — travel nurses, field engineers, commissioning and electrical crews. The assignment length, housing and per-diem arrangement and travel schedule are agreed before the start date, along with the licence the destination state requires.",
    icon: "plane",
    points: ["Nationwide mobility", "Housing & logistics support", "Flexible assignments"],
  },
  {
    slug: "direct-hire",
    title: "Direct Hire",
    description:
      "Permanent placements for a fee: we write the brief with you, source both applicants and people who are not looking, verify licences and credentials at the primary source, and manage the offer through to a start date. A replacement period is agreed as part of the engagement terms.",
    icon: "user-check",
    points: ["Permanent placements", "Culture-fit screening", "Guarantee period"],
  },
  {
    slug: "onboarding",
    title: "Onboarding",
    description:
      "What happens between an accepted offer and a productive first month: the paperwork pack before day one — I-9 documentation, licence and credential verification — and the site requirements such as badging, safety orientation and PPE, with a check-in through the first weeks.",
    icon: "clipboard-check",
    points: ["Structured orientation", "Training resources", "Day-one readiness"],
  },
  {
    slug: "administration",
    title: "Administration",
    description:
      "The back office behind a flexible workforce: payroll coordination across pay cycles, benefits administration for the people we employ, and the records an audit or a client's compliance team asks to see.",
    icon: "settings-2",
    points: ["Benefits administration", "Payroll coordination", "Compliance handling"],
  },
];

/** The 4-step job seeker process (recovered: Search Job / CV-Resume / Create Account / Apply). */
export const steps = [
  {
    n: "01",
    // The public board is flag-gated (`jobsEnabled`). While it is off, `/jobs` 307s to
    // /contact and there is no search or filter UI, so the old "Browse thousands of live
    // openings … filter by role, location, and type" line promised a product the home page
    // could not deliver — on the site's most-crawled page, and in a sentence a crawler reads
    // as page content. Describe the real first step in each state instead.
    title: jobsEnabled ? "Search Jobs" : "Tell Us What You Want",
    description: jobsEnabled
      ? `Browse open roles across ${industryCountWord} industries and filter by role, location, and type.`
      : `Tell a recruiter the role, shift and location you want. We work from live openings across ${industryCountWord} industries and bring you the ones that fit.`,
    icon: "search",
  },
  {
    n: "02",
    title: "Upload CV / Resume",
    description: "Add your resume once and let our recruiters match you to roles that fit your skills and goals.",
    icon: "file-text",
  },
  {
    n: "03",
    title: "Create Account",
    description: "Set up your profile to track applications, save jobs, and get personalized recommendations.",
    icon: "user-plus",
  },
  {
    n: "04",
    title: "Apply",
    description: "Apply in one click and get support from a dedicated recruiter through to your offer.",
    icon: "send",
  },
];
