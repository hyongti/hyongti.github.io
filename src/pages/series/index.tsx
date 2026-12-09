import SEO, { SITE_URL } from "components/SEO";
import SeriesCard from "components/SeriesCard";
import { getAllPosts } from "lib/getAllPosts";
import { groupSeries } from "lib/posts";
import { InferGetStaticPropsType } from "next";

const Series = ({ posts }: InferGetStaticPropsType<typeof getStaticProps>) => {
  const seriesGroups = groupSeries(posts);

  return (
    <>
      <SEO
        title="시리즈"
        description="연재 글 모음"
        url={`${SITE_URL}/series`}
      />
      <div className="flex flex-col gap-6 pt-10 pb-6">
        <h1 className="sr-only">시리즈</h1>
        {seriesGroups.length === 0 ? (
          <p className="text-sm text-muted">아직 시리즈가 없습니다.</p>
        ) : (
          seriesGroups.map((series) => (
            <SeriesCard key={series.name} series={series} />
          ))
        )}
      </div>
    </>
  );
};

export const getStaticProps = async () => {
  return { props: { posts: await getAllPosts() } };
};

export default Series;
