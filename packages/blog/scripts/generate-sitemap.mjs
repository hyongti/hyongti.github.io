import fs from "node:fs";
import path from "node:path";
import { SITE_URL } from "./site.mjs";
import { PUBLIC_DIR } from "./paths.mjs";
import { publishedPosts } from "./published-posts.mjs";

const slugs = publishedPosts().map((post) => post.slug);
const staticPages = ["", "/series", "/about", "/work"];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPages.map((p) => `  <url>\n    <loc>${SITE_URL}${p}</loc>\n  </url>`).join("\n")}
${slugs.map((s) => `  <url>\n    <loc>${SITE_URL}/posts/${s}</loc>\n  </url>`).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap.xml"), sitemap);

const robots = `User-agent: *
Allow: /
Sitemap: ${SITE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(PUBLIC_DIR, "robots.txt"), robots);
console.log(`Generated sitemap.xml (${slugs.length} posts) and robots.txt`);
