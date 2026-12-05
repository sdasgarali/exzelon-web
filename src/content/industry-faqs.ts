/**
 * Sector Q&A for the /opportunities/<industry> pages.
 *
 * Why this exists: those twelve pages are the site's main commercial surface (they hold
 * positions 13-30 for queries like "electrical staffing" and "administrative staffing
 * agency" with a few hundred impressions a month between them) but they carried no Q&A at
 * all — the only FAQPage markup on the site is /resources/faq. Each entry here is a
 * genuine question a hiring manager or candidate asks on the phone, answered in the same
 * practitioner voice as the rest of the site.
 *
 * Rules for this file: no invented statistics, no fabricated credentials, no legal advice.
 * Licensing and credentialing vary by state and city, so answers describe what to check and
 * who sets it, never a blanket "you must have X". Keys must match `industries[].slug`; the
 * section is skipped when a slug has no entry.
 */
export type IndustryFaq = {
  question: string;
  answer: string;
};

export const industryFaqs: Record<string, IndustryFaq[]> = {
  healthcare: [
    {
      question: "What credentials do you check for a clinical placement?",
      answer:
        "The active licence for the state where the shift is worked, the certifications the unit requires (BLS is the baseline; ACLS, PALS and specialty certifications depend on the assignment), and the work authorisation documents for the hire. We verify each against the issuing body or registry before a candidate goes to a client, and we ask for the expiry dates so a placement does not lapse mid-contract.",
    },
    {
      question: "How is per-diem different from a travel or contract assignment?",
      answer:
        "Per-diem fills shifts as they come up, usually at a facility near the clinician's home, and the schedule changes week to week. Travel and contract assignments run for a fixed number of weeks at a specific facility, often outside the metro, and come with a housing or stipend arrangement instead of a local commute. They draw on different candidate pools and are priced differently, so it helps to say which one you actually need before a search starts.",
    },
    {
      question: "Why do clinical start dates slip after the offer?",
      answer:
        "Almost always credentialing: a licence verification that has to come back from a state board, an occupational-health screen, a background check with a county that is slow to respond, or a competency module the facility only opens once the contract is signed. A clinician who is otherwise ready can lose a week to paperwork. The fix is to start the document collection at offer rather than at start date, and to name the facility's own onboarding requirements in the requisition.",
    },
  ],
  construction: [
    {
      question: "What should a construction requisition specify?",
      answer:
        "The site and what access it requires, the trade and the level within it, the shift, whether the project is prevailing-wage or union, and the certifications the site demands before anyone walks on. A carpenter who is a perfect fit for a residential remodel is not automatically eligible for a hospital project with badging and safety-orientation requirements, and discovering that at the gate costs a day of crew time.",
    },
    {
      question: "How do union and open-shop projects change a search?",
      answer:
        "On a union project the crew usually comes through the hiring hall, so a direct search is either not applicable or limited to supervision and support roles. On an open-shop project you recruit directly and the candidates' own credentials carry the risk. It is worth telling a recruiter which side of that line the project sits on at the first call, because it decides where the candidates come from.",
    },
    {
      question: "How fast can a crew be filled?",
      answer:
        "General labour and single-trade roles can move in days when the rate, the shift and the site address are settled up front. Supervisory and specialist trades take longer, because the pool is smaller and the interview is usually a working conversation about past projects. The variable that most often slows a fill is a rate that is below what the local market pays for the same trade in the same conditions.",
    },
  ],
  electrical: [
    {
      question: "What licensing should an electrician hold?",
      answer:
        "Licensing for electricians is set locally, not nationally: the City of Chicago licenses electricians in its own right, and many surrounding jurisdictions license or register separately again. So the first question on any electrical requisition is where the work will be performed and under whose permit. An electrician licensed for one jurisdiction may still need a local licence or registration for another, which is why we ask for the licence and the jurisdiction before screening rather than after.",
    },
    {
      question: "What separates an industrial electrician from a commercial one?",
      answer:
        "Commercial work is mostly installation and fit-out inside buildings — conduit, panels, lighting, tenant improvements. Industrial work is maintenance and troubleshooting on live production equipment: motor controls, variable-frequency drives, PLC-connected systems, and the downtime pressure that comes with them. A commercial electrician can often move into industrial work, but the screening should test controls and troubleshooting experience, not just the licence.",
    },
    {
      question: "What does an employer need to give an electrician on day one?",
      answer:
        "The site rules and the safety programme, the PPE the site actually enforces, the lockout/tagout procedure, and a clear answer on who signs off on energised work. Electricians are used to being asked for their own hand tools; what they cannot supply is the site's arc-flash boundaries, its permit system, or knowledge of which panels are live. Briefing that on the first morning is the difference between a productive first week and a safety incident.",
    },
  ],
  "tax-legal": [
    {
      question: "What credentials matter for tax and legal roles?",
      answer:
        "It depends on the seat, and the brief should say which applies. Tax preparation and accounting work usually turns on CPA or Enrolled Agent status, or on demonstrable public-accounting experience. Paralegal work turns on the practice area and the state's rules for what a non-lawyer may do. Corporate counsel roles need admission to the bar of the relevant state. Screening against the wrong standard wastes everyone's time, so name the requirement rather than the years.",
    },
    {
      question: "When should seasonal tax hiring start?",
      answer:
        "Earlier than most firms expect. Tax season concentrates the work between January and April, which means the experienced preparers are committed well before then, and the good ones are usually re-engaged by the firm they worked for the previous year. A firm that starts looking in December is competing for the remainder of the pool. Starting the conversation in the autumn, with the rate and the hours agreed, is the practical answer.",
    },
    {
      question: "How do you screen for discretion in legal and tax work?",
      answer:
        "By asking about the work rather than about the person. A candidate who can describe a matter in the abstract — the shape of the problem, the constraints, the decision made — without naming the client is demonstrating the discretion the role needs. We also confirm references from a supervising attorney or partner where the role calls for it, and we are explicit with candidates about what may never be discussed outside the engagement.",
    },
  ],
  it: [
    {
      question: "Should an IT requisition ask for a stack or a problem?",
      answer:
        "Both, but in that order. The stack narrows the pool quickly and is what most job descriptions lead with; the problem is what predicts whether the hire works out. A backend seat that says \"we need someone to keep a payments service reliable at month-end\" attracts a different and usually better-matched candidate than one that lists nine frameworks. State the problem, then list the technologies the team actually runs today.",
    },
    {
      question: "How do contract and permanent IT hires differ in practice?",
      answer:
        "Contract work suits a defined piece of delivery — a migration, a compliance deadline, cover for a departure — and can start quickly because the candidate is usually available now. Permanent hires take longer because the candidate is weighing a career move rather than an engagement, and because the interview loop usually includes more people. The screening is similar; the timeline and the reasons a candidate says yes are not.",
    },
    {
      question: "What slows down an IT offer?",
      answer:
        "Work authorisation that has not been checked, an expected salary that was never tested against the budget, and interview loops with five stages where nobody owns the decision. The last one is the most common: by the fourth conversation a strong candidate usually has another offer. A short, decisive loop with the hiring manager in it early converts far better than a longer one that is meant to be thorough.",
    },
  ],
  engineering: [
    {
      question: "When does an engineering role need a licensed PE?",
      answer:
        "When the work product is stamped or sealed, or when a jurisdiction requires it for the work being performed — structural, civil and some mechanical and electrical design work most often. Many engineering roles do not require a licence at all: process, manufacturing, controls and design roles are typically hired on experience and portfolio. The requisition should say whether a PE is required, preferred, or irrelevant, because it changes the pool substantially.",
    },
    {
      question: "What should an employer look for beyond the degree?",
      answer:
        "The artefact the engineer actually produced and the constraints they worked under: the tolerance they had to hold, the budget they designed to, the standard they had to satisfy, the failure they had to diagnose. An engineering CV that lists software and coursework tells you very little. A short conversation about one project — what broke, what they changed, what it cost — tells you most of what an interview loop would.",
    },
    {
      question: "How do you fill an engineering role outside the metro?",
      answer:
        "By treating relocation as a recruiting problem rather than a formality. Candidates want to know the cost of living, the commute, the school situation and whether the employer will support the move before they will consider it seriously. Where relocation is not on the table, the search has to be built around the local or remote pool from the start — advertising nationally and hoping is the slowest possible route.",
    },
  ],
  manufacturing: [
    {
      question: "What does a manufacturing requisition need that other sectors do not?",
      answer:
        "The shift pattern and the equipment, stated precisely. A production role is defined by which line, which machines and which rotation the person will work, and a candidate who is strong on one cell may be a poor fit on another. Add the physical requirements and any site-specific safety training, because those decide eligibility before skill is even assessed.",
    },
    {
      question: "Why do production hires leave in the first month?",
      answer:
        "Usually the shift or the commute rather than the work. A candidate who accepts a rotating shift without having lived one, or a plant that is ninety minutes away on public transport, tends to leave once the reality sets in. Explaining the rotation honestly at interview, and confirming the commute, is the cheapest retention measure available — and it is much cheaper than replacing the hire.",
    },
    {
      question: "How is maintenance hiring different from production hiring?",
      answer:
        "Maintenance is a troubleshooting job, so it is screened like one: what broke, how they found it, what they did, what they would do differently. Multi-craft experience, electrical or controls capability, and the willingness to work on call all matter, and the pool is smaller. Production hiring is about reliability, pace and shift fit; maintenance hiring is about diagnostic skill and the ability to work unsupervised under time pressure.",
    },
  ],
  finance: [
    {
      question: "Does a finance hire need a CPA or CFA?",
      answer:
        "Only where the role genuinely requires it. Audit, tax and technical accounting seats usually do, because the credential is part of what the employer is selling. Corporate finance, FP&A, treasury and credit roles are more often hired on modelling skill, systems experience and the decisions a candidate has supported. Asking for a qualification that the job does not use narrows the pool without improving the hire.",
    },
    {
      question: "What should a finance brief include?",
      answer:
        "The close cycle and how much of it the seat owns, the systems the team runs (an ERP migration in progress is a different job from a stable stack), the reporting the role produces and who reads it, and whether the role is analysis or control. Those four answers decide the shortlist far more than a job title does, and they are exactly what a strong candidate will ask in the first conversation.",
    },
    {
      question: "How do you fill a finance role quickly without lowering the bar?",
      answer:
        "By separating what the role must have from what would be nice. Month-end availability, system experience and the ability to work with the auditors are usually non-negotiable; a specific industry background often is not. Where the must-haves are genuinely narrow, interim cover is a reasonable bridge — it keeps the close on schedule while the permanent search runs properly instead of being rushed into a bad hire.",
    },
  ],
  administrative: [
    {
      question: "What makes an administrative placement stick?",
      answer:
        "Clarity about what the seat is for. An executive assistant who supports one principal, an office manager who runs a building, and a coordinator who owns a process are three different jobs with three different candidates. When a brief says \"administrative support\" and nothing else, the first month is spent discovering what was actually needed — which is how a placement fails for reasons that have nothing to do with the person.",
    },
    {
      question: "Which software experience should the brief name?",
      answer:
        "Only the tools the team uses daily, and the level expected. Naming a long list of systems filters for people who have touched them rather than people who run them. It is usually more useful to say \"owns the calendar for two principals, runs the expense process in this tool, produces the board pack in these two\" than to list ten applications the role will never open.",
    },
    {
      question: "When does temp-to-hire make sense for an admin role?",
      answer:
        "When the need is real but the shape of the role is not settled, or when the team wants to see how someone handles the actual office before committing. It carries a cost: the person is on a contract until conversion, conversion has to be planned rather than assumed, and the best candidates will ask about it at interview. If the role is well defined and permanent, hiring directly is faster and usually cheaper.",
    },
  ],
  marketing: [
    {
      question: "What should a marketing brief say instead of a list of channels?",
      answer:
        "The outcome the seat owns and the constraints it works under. \"Owns paid acquisition for a five-person team with a fixed monthly budget\" is a brief that can be screened against; \"paid, organic, email and social\" is a list that half the market can claim. Name the channel, the budget authority, the reporting line and what success looks like in the first two quarters.",
    },
    {
      question: "How do you assess marketing work without taking the portfolio at face value?",
      answer:
        "By asking for one piece of work and walking through the decisions inside it: what the brief said, what was tried, what was cut, what the numbers did. A campaign deck shows what the work looked like; the conversation shows whether the candidate made the decisions or inherited them. That distinction is the whole difference between a doer and an owner in this field.",
    },
    {
      question: "What slows a marketing hire down?",
      answer:
        "Unclear ownership between marketing and sales, and a title that does not match the scope. Candidates who are strong in one channel are often being asked to cover four, and the mismatch only surfaces at offer stage when the expectations are finally written down. Getting the scope and the reporting line agreed before the search starts avoids most of the delay.",
    },
  ],
  distribution: [
    {
      question: "What should a warehouse requisition include?",
      answer:
        "The shift and the guaranteed hours, the equipment the role operates, the rate, and the physical demands of the site. Warehouse candidates screen themselves on those four things before they apply, so being vague about any of them reduces the pool to people who are willing to find out later — which is the group most likely not to turn up on day two.",
    },
    {
      question: "Which certifications matter for distribution roles?",
      answer:
        "Powered industrial truck operation is the common one, and it is site-specific: training and evaluation are the employer's responsibility, and a certificate from a previous site is not automatically valid at yours. Order-selector and reach-truck experience, hazmat awareness where relevant, and a clean record for roles that require driving all matter. Ask what the candidate has actually operated, not what their last employer's paperwork says.",
    },
    {
      question: "How do you improve attendance in a warehouse team?",
      answer:
        "By screening for the commute and the shift at the start, and by making the first two weeks predictable. A worker who lives ninety minutes away will miss shifts in bad weather regardless of how well they interview. Confirming the journey, the start time and the guaranteed hours before the offer removes most of the avoidable attrition — and no incentive scheme fixes a schedule the person cannot actually keep.",
    },
  ],
  accounting: [
    {
      question: "Public accounting or industry — how does that change the search?",
      answer:
        "Public practice is client-facing, deadline-driven and seasonal; industry accounting is month-end driven and process-oriented. The skills overlap heavily, which is why people move between them, but the screening differs: public hires are tested on technical breadth and client handling, industry hires on system ownership and the close. The brief should say which world the seat sits in, because candidates self-select strongly on it.",
    },
    {
      question: "When should a firm hire for busy season?",
      answer:
        "Late summer to early autumn for a January start. Experienced preparers and seniors are in demand from every firm at the same time, and the strongest candidates are usually re-engaged by their previous firm before the season begins. Waiting until December means recruiting from what is left, at a higher rate, with no time to train anyone on the firm's own process.",
    },
    {
      question: "What should an accounting brief include beyond the qualification?",
      answer:
        "The close calendar, the systems in use, what the role actually produces, and whether it reviews or prepares. A senior accountant who reviews a team's work is a different hire from one who prepares the same schedules alone, even though the qualifications match. Naming the reporting line and the review responsibility is what separates a usable shortlist from a stack of similar CVs.",
    },
  ],
};

export function getIndustryFaqs(slug: string): IndustryFaq[] | undefined {
  return industryFaqs[slug];
}
