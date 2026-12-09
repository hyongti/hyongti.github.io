// RSS·사이트맵이 함께 쓰는 공개 글 목록. published: false(초안)는 뺀다.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { POSTS_DIR } from "./paths.mjs";

export const publishedPosts = () =>
  fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const data = matter(fs.readFileSync(path.join(POSTS_DIR, file), "utf-8")).data;
      // 따옴표 없는 날짜는 YAML 이 Date 로 읽으므로 "YYYY-MM-DD" 문자열로 맞춘다.
      const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date;
      return { ...data, slug: file.replace(/\.mdx$/, ""), date };
    })
    .filter((post) => post.published !== false && post.title && post.date);
