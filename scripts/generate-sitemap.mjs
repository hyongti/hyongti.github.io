import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { SITE_URL } from "./site.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const POSTS_DIR = path.join(__dirname, "..", "posts");
// public/ 에 써 두면 개발 서버와 배포 양쪽에서 그대로 서빙된다 (git 제외).
const OUT_DIR = path.join(__dirname, "..", "public");

const slugs = fs
  .readdirSync(POSTS_DIR)
  .filter((f) => f.endsWith(".mdx"))
  .map((f) => f.replace(/\.mdx$/, ""));

const staticPages = ["", "/series", "/about", "/work"];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPages.map((p) => `  <url>\n    <loc>${SITE_URL}${p}</loc>\n  </url>`).join("\n")}
${slugs.map((s) => `  <url>\n    <loc>${SITE_URL}/posts/${s}</loc>\n  </url>`).join("\n")}
</urlset>
`;

fs.writeFileSync(path.join(OUT_DIR, "sitemap.xml"), sitemap);

const robots = `User-agent: *
Allow: /
Sitemap: ${SITE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(OUT_DIR, "robots.txt"), robots);
console.log(`Generated sitemap.xml (${slugs.length} posts) and robots.txt`);
