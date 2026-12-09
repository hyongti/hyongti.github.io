import fs from "node:fs";
import path from "node:path";
import { SITE_URL } from "./site.mjs";
import { PUBLIC_DIR } from "./paths.mjs";
import { publishedPosts } from "./published-posts.mjs";

const SITE_TITLE = "hyongti 블로그";
const SITE_DESCRIPTION = "개발 블로그 - 웹 개발, 프로그래밍에 대한 글을 씁니다.";

const escapeXml = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const posts = publishedPosts()
  .map((data) => ({
    slug: data.slug,
    title: data.series
      ? `${data.series}${data.seriesOrder ? ` (${data.seriesOrder})` : ""} — ${data.title}`
      : data.title,
    date: data.date,
    description: data.description ?? "",
    order: Number(data.seriesOrder ?? 0),
  }))
  .sort((a, b) => b.date.localeCompare(a.date) || b.order - a.order);

const items = posts
  .map((post) => {
    const url = `${SITE_URL}/posts/${post.slug}`;
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(`${post.date}T00:00:00+09:00`).toUTCString()}</pubDate>
      <description>${escapeXml(post.description)}</description>
    </item>`;
  })
  .join("\n");

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_TITLE)}</title>
    <link>${SITE_URL}</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>ko</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

fs.writeFileSync(path.join(PUBLIC_DIR, "rss.xml"), rss);
console.log(`RSS generated: ${posts.length} posts`);
