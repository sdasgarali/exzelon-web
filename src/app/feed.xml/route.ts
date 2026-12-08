import { listPublishedPosts } from "@/lib/db/repo";
import { site } from "@/lib/site";

/**
 * RSS 2.0 feed for the blog.
 *
 * The site had no feed at all (/feed.xml, /rss.xml and /resources/blog/feed.xml all 404ed), so
 * the only way to follow new guides was to return to the blog index and diff it by eye. A feed
 * gives feed readers, aggregators and AI crawlers a dated, machine-readable list of the published
 * posts — the same URLs the sitemap carries, with their real publication dates.
 *
 * Posts live in Mongo, so the feed is rendered per request rather than baked at build time. A
 * cached copy froze at its last render: measured live 2026-12-02, `/feed.xml` listed 30 items
 * while the sitemap (already `force-dynamic`) listed 33 — the newest three guides were missing
 * from the feed that aggregators and AI crawlers actually read.
 */
export const dynamic = "force-dynamic";

/** Publication date used for ordering and `pubDate` (falls back to the insert time). */
function publishedDate(post: Record<string, unknown>): Date {
  const value = (post.publishedAt ?? post.createdAt) as string | undefined;
  const date = value ? new Date(value) : new Date(0);
  return Number.isNaN(date.getTime()) ? new Date(0) : date;
}

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export async function GET() {
  // Newest first: `listPublishedPosts` pins `featured` posts to the top for the blog and home
  // page, which is a UI decision. In a feed it puts three August posts ahead of November ones,
  // so readers that trust item order (rather than sorting by pubDate) see a stale timeline.
  const posts = [...(await listPublishedPosts())].sort(
    (a, b) => publishedDate(b).getTime() - publishedDate(a).getTime(),
  );
  const feedUrl = `${site.url}/feed.xml`;
  // Only claim a build date when there is something in the channel — an unreachable
  // database would otherwise stamp the epoch and read as a broken feed.
  const lastBuild = posts[0] ? publishedDate(posts[0]).toUTCString() : null;

  const items = posts
    .map((post) => {
      const url = `${site.url}/resources/blog/${post.slug}`;
      const published = (post.publishedAt as string | null) ?? (post.createdAt as string);
      const date = new Date(published);
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        Number.isNaN(date.getTime()) ? null : `      <pubDate>${date.toUTCString()}</pubDate>`,
        post.category ? `      <category>${escapeXml(post.category)}</category>` : null,
        `      <description>${escapeXml(post.excerpt)}</description>`,
        "    </item>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${site.name} — Career & Hiring Insights`)}</title>
    <link>${site.url}/resources/blog</link>
    <description>${escapeXml(
      "Practical hiring and career guides from Exzelon's Chicago recruiters — how staffing works, what roles pay, and how to hire in the metro.",
    )}</description>
    <language>en-us</language>
    ${lastBuild ? `<lastBuildDate>${lastBuild}</lastBuildDate>` : ""}
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "content-type": "application/rss+xml; charset=utf-8",
      "cache-control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
