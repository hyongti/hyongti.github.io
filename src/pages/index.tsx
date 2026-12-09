import SEO from "components/SEO";
import PostList from "components/PostList";
import { getAllPosts } from "lib/getAllPosts";
import { InferGetStaticPropsType } from "next";

const Home = ({ posts }: InferGetStaticPropsType<typeof getStaticProps>) => {
  return (
    <>
      <SEO />
      <div className="pt-10 pb-6">
        <h1 className="sr-only">글</h1>
        <PostList title={`글 ${posts.length}`} posts={posts} showSeries />
      </div>
    </>
  );
};

export const getStaticProps = async () => {
  return { props: { posts: await getAllPosts() } };
};

export default Home;
