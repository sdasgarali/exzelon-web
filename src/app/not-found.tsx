import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { jobsEnabled } from "@/lib/site";

// Next injects `<meta name="robots" content="noindex">` for a 404, but the root layout's
// robots metadata is rendered as well — the live 404 page emitted BOTH `noindex` and
// `index, follow, max-image-preview:large …` (measured 2026-12-20) and inherited the home
// page's title and description. A conflicting pair like that is a signal no crawler should
// have to resolve. Next 16 resolves `not-found` metadata as the last item in the tree
// (errorConvention), so declaring robots/title here replaces the inherited values and leaves
// one consistent noindex page.
export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The page you requested doesn't exist. Browse the sectors we staff, read the hiring guides, or contact the Exzelon team.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-ink-900 px-6 text-center text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
      <div className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-600/30 blur-3xl" />
      <div className="relative">
        <p className="display-1 font-extrabold text-gradient">404</p>
        <h1 className="display-2 mt-2 text-3xl font-bold">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-brand-100/80">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" variant="accent" size="lg">
            Back home <Icon name="arrow-right" className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href={jobsEnabled ? "/jobs" : "/opportunities"} variant="light" size="lg">
            {jobsEnabled ? "Browse jobs" : "Browse opportunities"}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
