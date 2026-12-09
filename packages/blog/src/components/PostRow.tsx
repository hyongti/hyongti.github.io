import Link from "next/link";
import NoteTag from "components/NoteTag";
import { PostSummary, splitNote } from "lib/posts";

interface Props {
  post: PostSummary;
  showDescription?: boolean;
  showSeries?: boolean;
}

// 글 목록의 한 줄: 날짜(월.일) · 제목 · (설명 / 시리즈 표시)
const PostRow = ({ post, showDescription, showSeries }: Props) => {
  const { title, isNote } = splitNote(post.title);

  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group flex flex-wrap gap-x-6 gap-y-1 border-b border-line py-[22px]"
    >
      <span className="w-16 pt-1 font-mono text-[13px] text-muted">
        {post.date.slice(5).replace("-", ".")}
      </span>
      <span className="min-w-0 flex-[1_1_320px]">
        {showSeries && post.series && (
          <span className="mb-1 block text-[13px] text-muted">
            {post.series}
            {post.seriesOrder ? ` · ${post.seriesOrder}편` : ""}
          </span>
        )}
        <span className="flex flex-wrap items-baseline gap-x-2 text-[19px] font-semibold tracking-tight group-hover:text-accent">
          {title}
          {isNote && <NoteTag />}
        </span>
        {showDescription && post.description && (
          <span className="mt-1.5 block text-[15px] leading-relaxed text-muted">
            {post.description}
          </span>
        )}
      </span>
    </Link>
  );
};

export default PostRow;
