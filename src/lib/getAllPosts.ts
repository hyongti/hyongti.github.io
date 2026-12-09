// getStaticProps 전용. Tina 클라이언트는 Node 모듈을 쓰므로 컴포넌트에서 import하면
// 프로덕션 빌드가 깨진다 — 페이지의 getStaticProps에서만 부른다.
import client from "../../tina/__generated__/client";
import { PostSummary } from "lib/posts";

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
