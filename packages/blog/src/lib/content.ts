// getStaticProps / getStaticPaths 전용 — 글 저장소(content/ 서브모듈)의 MDX 파일을 직접 읽는다.
// fs 를 쓰므로 컴포넌트에서 import 하지 않는다.
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { PostSummary } from "lib/posts";

// next dev / next build 는 packages/blog 에서 실행된다.
const POSTS_DIR = path.join(process.cwd(), "..", "..", "content", "posts");

// 초안(published: false)은 개발 서버에서만 보인다.
const SHOW_DRAFTS = process.env.NODE_ENV !== "production";

type Frontmatter = {
  title: string;
  date: string;
  description?: string;
  series?: string;
  seriesOrder?: number;
  published?: boolean;
};

const readPost = (slug: string) => {
  const { data, content } = matter(
    fs.readFileSync(path.join(POSTS_DIR, `${slug}.mdx`), "utf-8"),
  );
  // 따옴표 없는 날짜는 YAML 이 Date 로 읽으므로 "YYYY-MM-DD" 문자열로 맞춘다.
  const date =
    data.date instanceof Date
      ? data.date.toISOString().slice(0, 10)
      : String(data.date);
  return { frontmatter: { ...data, date } as Frontmatter, content };
};

const toSummary = (slug: string, fm: Frontmatter): PostSummary => ({
  slug,
  title: fm.title,
  date: fm.date,
  description: fm.description ?? "",
  series: fm.series ?? null,
  seriesOrder: fm.seriesOrder ?? null,
});

// 전체 글 요약 (최신순). 같은 날짜면 시리즈 순서가 큰 글이 먼저.
export const getAllPosts = async (): Promise<PostSummary[]> =>
  fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      return { slug, frontmatter: readPost(slug).frontmatter };
    })
    .filter(({ frontmatter }) => SHOW_DRAFTS || frontmatter.published !== false)
    .map(({ slug, frontmatter }) => toSummary(slug, frontmatter))
    .sort(
      (a, b) =>
        b.date.localeCompare(a.date) ||
        (b.seriesOrder ?? 0) - (a.seriesOrder ?? 0),
    );

export const getPost = (slug: string) => {
  const { frontmatter, content } = readPost(slug);
  return { summary: toSummary(slug, frontmatter), content };
};
