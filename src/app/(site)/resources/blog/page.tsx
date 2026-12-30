import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { Section, Badge } from "@/components/ui/section";
import { StaggerGroup, staggerItem } from "@/components/motion/reveal";
import { MotionItem } from "@/components/motion/motion-item";
import { Icon } from "@/components/ui/icon";
import { listPublishedPosts } from "@/lib/db/repo";
import { industryCountWord } from "@/content/industries";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

// Serve the index from the cache instead of rendering it from the database on every
// request: the route was `force-dynamic`, so live responses carried
// `cache-control: private, no-store` and `x-vercel-cache: MISS` (measured). 60s matches
// the homepage and industry pages, so a publish still surfaces within a minute.
export const revalidate = 60;

const blogMetadata = pageMetadata({
  // Was a bare "Blog" — no query signal at all on the hub that aggregates every guide.
  title: "Career & Hiring Insights",
  description:
    "Practical hiring and career guides from Exzelon's Chicago recruiters — resume and interview advice, salary context, and how staffing actually works.",
  path: "/resources/blog",
});

// Advertise /feed.xml so readers and aggregators can discover it from the page itself.
export const metadata: Metadata = {
  ...blogMetadata,
  alternates: {
    ...blogMetadata.alternates,
    types: { "application/rss+xml": `${site.url}/feed.xml` },
  },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default async function BlogPage() {
  const posts = await listPublishedPosts();

  // The Blog entity every article's `isPartOf` points at, plus a dated inventory of its
  // posts. Measured live before this: 33 BlogPosting nodes across the site and no collection
  // behind any of them, so answer engines had no single page that claims the archive.
  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${site.url}/resources/blog#blog`,
    // `site.name`, not `site.brand` — the brand carries its own tagline, so the entity
    // was published as "Exzelon — NextGen Hires — Career & Hiring Insights". Every post's
    // `isPartOf` and the RSS channel use "Exzelon — Career & Hiring Insights".
    name: `${site.name} — Career & Hiring Insights`,
    description:
      "Practical hiring and career guides from Exzelon's Chicago recruiters — how staffing works, what roles pay, and how to hire in the metro.",
    url: `${site.url}/resources/blog`,
    publisher: { "@id": `${site.url}/#organization` },
    isPartOf: { "@id": `${site.url}/#website` },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${site.url}/resources/blog/${post.slug}#article`,
      url: `${site.url}/resources/blog/${post.slug}`,
      headline: post.title,
      ...(post.publishedAt || post.createdAt
        ? { datePublished: post.publishedAt ?? post.createdAt }
        : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHeader
        eyebrow="Blog"
        crumbs={[{ label: "Resources", href: "/resources" }, { label: "Blog" }]}
        title={<>Career &amp; hiring <span className="text-gradient">insights</span></>}
        description="Practical guides and perspective from the people who place talent every day."
      />

      <Section>
        {/* Hub intro: supplies the topical context the page lacked (it jumped straight from
            the header to the post grid) and passes internal equity to the hiring pages. */}
        <p className="mb-10 max-w-3xl text-lg leading-relaxed text-slate-600">
          Straight-talking guides from the recruiters who place talent across {industryCountWord}{" "}
          sectors — how staffing actually works, what roles pay, and how to move a career forward.
          Looking for a role instead?{" "}
          <Link
            href="/opportunities"
            className="font-medium text-brand-700 underline decoration-brand-300 underline-offset-2 hover:text-brand-800"
          >
            Browse opportunities by industry
          </Link>{" "}
          or{" "}
          <Link
            href="/contact"
            className="font-medium text-brand-700 underline decoration-brand-300 underline-offset-2 hover:text-brand-800"
          >
            send us your CV
          </Link>
          .
        </p>
        {posts.length === 0 ? (
          <div className="rounded-4xl border border-dashed border-sand-300 bg-sand-50 p-16 text-center">
            <Icon name="file-text" className="mx-auto h-10 w-10 text-slate-300" />
            <p className="mt-4 text-lg font-semibold text-ink-900">No posts yet</p>
            <p className="mt-1 text-slate-500">Check back soon for career and hiring insights.</p>
          </div>
        ) : (
          <BlogList posts={posts} />
        )}
      </Section>
    </>
  );
}

type PostCard = Awaited<ReturnType<typeof listPublishedPosts>>[number];

function BlogList({ posts }: { posts: PostCard[] }) {
  const [featured, ...rest] = posts;

  return (
    <>
      {/* Featured */}
      <Link
        href={`/resources/blog/${featured.slug}`}
        className="group grid overflow-hidden rounded-4xl border border-sand-200 bg-white shadow-[var(--shadow-card)] transition-all duration-300 hover:border-brand-300 lg:grid-cols-2"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-brand-600 to-brand-800 lg:aspect-auto">
          {featured.coverImageUrl ? (
            <Image src={featured.coverImageUrl} alt="" fill unoptimized className="object-cover transition-transform duration-500 group-hover:scale-105" />
          ) : (
            <>
              <div className="absolute inset-0 bg-grid opacity-30" />
              <Icon name="sparkles" className="absolute bottom-6 right-6 h-16 w-16 text-white/30" />
            </>
          )}
          <span className="absolute left-6 top-6">
            <Badge className="border-white/20 bg-white/15 text-white backdrop-blur">{featured.category}</Badge>
          </span>
        </div>
        <div className="flex flex-col justify-center p-8 lg:p-10">
          <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">Featured</span>
          <h2 className="mt-3 text-2xl font-bold text-ink-900 transition-colors group-hover:text-brand-700 sm:text-3xl">
            {featured.title}
          </h2>
          <p className="mt-3 leading-relaxed text-slate-600">{featured.excerpt}</p>
          <div className="mt-6 flex items-center gap-3 text-sm text-slate-500">
            <span>{featured.author}</span>
            <span>·</span>
            <span>{formatDate((featured.publishedAt as string | null) ?? (featured.createdAt as string))}</span>
            <span>·</span>
            <span>{featured.readingTime}</span>
          </div>
        </div>
      </Link>

      {/* Rest */}
      {/* The list ran H1 → H3 for 29 cards (only the featured post carried an H2), so the
          archive had no heading of its own. A group label restores the outline. */}
      {rest.length > 0 && (
        <h2 className="mt-16 text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
          More guides
        </h2>
      )}
      {rest.length > 0 && (
        <StaggerGroup className="mt-8 grid gap-6 md:grid-cols-3">
          {rest.map((post) => (
            <MotionItem key={post.slug} variants={staggerItem}>
              <Link
                href={`/resources/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-[var(--shadow-card)]"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-brand-500 to-brand-700">
                  {post.coverImageUrl ? (
                    <Image src={post.coverImageUrl} alt="" fill unoptimized className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="absolute inset-0 bg-grid opacity-30" />
                  )}
                  <span className="absolute left-4 top-4">
                    <Badge className="border-white/20 bg-white/15 text-white backdrop-blur">{post.category}</Badge>
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold text-ink-900 transition-colors group-hover:text-brand-700">{post.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                  <div className="mt-auto flex items-center gap-2 pt-6 text-xs text-slate-500">
                    <Icon name="clock" className="h-3.5 w-3.5" /> {post.readingTime}
                    <span>·</span>
                    <span>{formatDate((post.publishedAt as string | null) ?? (post.createdAt as string))}</span>
                  </div>
                </div>
              </Link>
            </MotionItem>
          ))}
        </StaggerGroup>
      )}
    </>
  );
}
