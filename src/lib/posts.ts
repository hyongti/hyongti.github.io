import client from "../../tina/__generated__/client";

export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  description: string;
  series: string | null;
  seriesOrder: number | null;
};

export type SeriesGroup = {
  name: string;
  posts: PostSummary[]; // seriesOrder 오름차순
  from: string;
  to: string;
};

// 전체 글 요약 (최신순). 같은 날짜면 시리즈 순서가 큰 글이 먼저.
export const getAllPosts = async (): Promise<PostSummary[]> => {
  const res = await client.queries.postConnection({ sort: "date", first: 1000 });
  const posts = (res.data.postConnection.edges ?? [])
    .map((edge) => edge?.node)
    .filter(Boolean)
    .map((node) => ({
      slug: node!._sys.filename,
      title: node!.title,
      date: node!.date,
      description: node!.description ?? "",
      series: node!.series ?? null,
      seriesOrder: node!.seriesOrder ?? null,
    }));

  return posts.sort(
    (a, b) =>
      b.date.localeCompare(a.date) ||
      (b.seriesOrder ?? 0) - (a.seriesOrder ?? 0),
  );
};

export const groupSeries = (posts: PostSummary[]): SeriesGroup[] => {
  const map = new Map<string, PostSummary[]>();
  for (const post of posts) {
    if (!post.series) continue;
    map.set(post.series, [...(map.get(post.series) ?? []), post]);
  }
  return [...map.entries()].map(([name, items]) => {
    const sorted = [...items].sort(
      (a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0),
    );
    const dates = sorted.map((p) => p.date).sort();
    return { name, posts: sorted, from: dates[0], to: dates[dates.length - 1] };
  });
};

// "(참고) 제목" → { title: "제목", isNote: true }
export const splitNote = (title: string) => {
  const match = title.match(/^\(참고\)\s*(.+)$/);
  return match
    ? { title: match[1], isNote: true }
    : { title, isNote: false };
};

// "2026-07-01" → "2026.07.01"
export const formatDate = (date: string) => date.replaceAll("-", ".");

// 같은 해면 뒤쪽 연도를 생략: "2026.07.01 – 07.10"
export const formatDateRange = (from: string, to: string) => {
  if (from === to) return formatDate(from);
  const sameYear = from.slice(0, 4) === to.slice(0, 4);
  return `${formatDate(from)} – ${formatDate(sameYear ? to.slice(5) : to)}`;
};
