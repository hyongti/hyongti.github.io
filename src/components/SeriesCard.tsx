import Link from "next/link";
import NoteTag from "components/NoteTag";
import seriesDescriptions from "const/series";
import { SeriesGroup, formatDateRange, splitNote } from "lib/posts";

const SeriesCard = ({ series }: { series: SeriesGroup }) => {
  const first = series.posts[0];
  const description = seriesDescriptions[series.name];

  return (
    <section className="rounded-[14px] border border-line px-7 pt-7 pb-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs">
        <p className="tracking-wide text-accent">
          시리즈 · {series.posts.length}편
        </p>
        <p className="text-muted">{formatDateRange(series.from, series.to)}</p>
      </div>
      <h2 className="mt-2.5 text-2xl font-semibold tracking-tight">
        {series.name}
      </h2>
      {description && (
        <p className="mt-2 text-[15px] leading-7 text-muted">{description}</p>
      )}
      <ol className="mt-[18px] columns-1 gap-10 border-t border-line pt-2 sm:columns-2">
        {series.posts.map((post, i) => {
          const { title, isNote } = splitNote(post.title);
          return (
            <li key={post.slug} className="break-inside-avoid">
              <Link
                href={`/posts/${post.slug}`}
                className="flex items-baseline gap-3 py-[11px] text-[15px] leading-snug hover:text-accent"
              >
                <span className="min-w-[18px] font-mono text-xs text-muted">
                  {String(post.seriesOrder ?? i + 1).padStart(2, "0")}
                </span>
                <span>{title}</span>
                {isNote && <NoteTag />}
              </Link>
            </li>
          );
        })}
      </ol>
      <Link
        href={`/posts/${first.slug}`}
        className="mt-2.5 inline-block py-3 text-[15px] font-semibold text-accent hover:underline"
      >
        1편부터 읽기 →
      </Link>
    </section>
  );
};

export default SeriesCard;
