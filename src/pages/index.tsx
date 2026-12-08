import SEO from "components/SEO";
import PostList from "components/PostList";
import SeriesCard from "components/SeriesCard";
import { getAllPosts, groupSeries } from "lib/posts";
import { InferGetStaticPropsType } from "next";

const Home = ({ posts }: InferGetStaticPropsType<typeof getStaticProps>) => {
  const seriesGroups = groupSeries(posts);
  const ramblings = posts.filter((post) => !post.series);

  return (
    <>
      <SEO />
      <h1 className="sr-only">hyongti 블로그</h1>

      {seriesGroups.length > 0 && (
        <div className="flex flex-col gap-6 pt-10">
          {seriesGroups.map((series) => (
            <SeriesCard key={series.name} series={series} />
          ))}
        </div>
      )}

      {ramblings.length > 0 && (
        <div className="pt-14 pb-6">
          <PostList title="주절주절" posts={ramblings} showDescription />
        </div>
      )}
    </>
  );
};

export const getStaticProps = async () => {
  return { props: { posts: await getAllPosts() } };
};

export default Home;
