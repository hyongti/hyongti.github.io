import SEO, { SITE_URL } from "components/SEO";
import PostList from "components/PostList";
import { getAllPosts } from "lib/posts";
import { InferGetStaticPropsType } from "next";

const Blog = ({ posts }: InferGetStaticPropsType<typeof getStaticProps>) => {
  return (
    <>
      <SEO
        title="블로그"
        description="개발 블로그 글 목록"
        url={`${SITE_URL}/blog`}
      />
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

export default Blog;
