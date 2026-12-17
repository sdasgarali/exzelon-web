import { industries } from "@/content/industries";
import { cn } from "@/lib/utils";

/**
 * Hero marquee. It used to run ten named companies (Google, Microsoft, Amazon, Deloitte, …)
 * under "Opportunities with leading employers". Nothing in the repo or the live site evidenced
 * those relationships — the public board is off and the only employer records are seeded
 * Exzelon-posted roles — so the most-crawled page carried an unverifiable client claim, which
 * is an advertising-claim and E-E-A-T liability. It now shows the roles the site actually
 * places, read from the same `industries` data the sector pages and their Service entities use.
 */
export function LogoMarquee({ invert = false }: { invert?: boolean }) {
  // Three representative roles per sector, de-duplicated, mirrored once for the seamless loop.
  const roles = Array.from(new Set(industries.flatMap((i) => i.roles.slice(0, 3))));
  const items = [...roles, ...roles];
  return (
    <div className="mask-fade-x overflow-hidden">
      <div className="flex w-max animate-[var(--animate-marquee)] items-center gap-12 hover:[animation-play-state:paused]">
        {items.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className={cn(
              "shrink-0 text-lg font-semibold tracking-tight",
              invert ? "text-white/55" : "text-slate-400"
            )}
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
