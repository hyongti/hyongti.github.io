import PostRow from "components/PostRow";
import { PostSummary } from "lib/posts";

interface Props {
  title: string;
  posts: PostSummary[];
  showDescription?: boolean;
  showSeries?: boolean;
}

// 연도별로 묶은 글 목록. 첫 연도 줄에 섹션 제목을 함께 표시한다.
const PostList = ({ title, posts, showDescription, showSeries }: Props) => {
  const years = [...new Set(posts.map((post) => post.date.slice(0, 4)))];

  return (
    <div className="flex flex-col gap-10">
      {years.map((year, i) => (
        <section key={year}>
          <div className="flex items-baseline justify-between border-b border-ink pb-2.5">
            <h2 className="text-sm font-semibold">{i === 0 ? title : ""}</h2>
            <span className="font-mono text-xs text-muted">{year}</span>
          </div>
          {posts
            .filter((post) => post.date.startsWith(year))
            .map((post) => (
              <PostRow
                key={post.slug}
                post={post}
                showDescription={showDescription}
                showSeries={showSeries}
              />
            ))}
        </section>
      ))}
    </div>
  );
};

export default PostList;
