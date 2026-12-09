import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_URL = "https://hyongti.github.io";
const SITE_TITLE = "hyongti 블로그";
const SITE_DESCRIPTION = "개발 블로그 - 웹 개발, 프로그래밍에 대한 글을 씁니다.";
const POSTS_DIR = path.join(__dirname, "..", "posts");
// public/ 에 써 두면 개발 서버에서도 열리고, 빌드 때 out/ 으로 복사된다.
const OUT_DIR = path.join(__dirname, "..", "public");

// 프론트매터의 `key: value` 줄만 읽는다 (값은 따옴표로 감싸져 있을 수 있음).
const parseFrontmatter = (source) => {
  const match = source.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  const data = {};
  for (const line of match[1].split("\n")) {
    const pair = line.match(/^([A-Za-z]+):\s*(.*)$/);
    if (!pair) continue;
    let value = pair[2].trim();
    if (/^'.*'$/.test(value)) value = value.slice(1, -1).replaceAll("''", "'");
    else if (/^".*"$/.test(value)) value = value.slice(1, -1).replaceAll('\\"', '"');
    data[pair[1]] = value;
  }
  return data;
};

const escapeXml = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const posts = fs
  .readdirSync(POSTS_DIR)
  .filter((file) => file.endsWith(".mdx"))
  .map((file) => {
    const data = parseFrontmatter(
      fs.readFileSync(path.join(POSTS_DIR, file), "utf-8"),
    );
    const title = data.series
      ? `${data.series}${data.seriesOrder ? ` (${data.seriesOrder})` : ""} — ${data.title}`
      : data.title;
    return {
      slug: file.replace(/\.mdx$/, ""),
      title,
      date: data.date,
      description: data.description ?? "",
      order: Number(data.seriesOrder ?? 0),
    };
  })
  .filter((post) => post.title && post.date)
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

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUT_DIR, "rss.xml"), rss);
console.log(`RSS generated: ${posts.length} posts`);
