import Content from "components/layouts/Content";
import SEO, { SITE_URL } from "components/SEO";
import { LinkCard } from "components/LinkCard";
import { YouTube } from "components/YouTube";
import { Video } from "components/Video";
import { Callout } from "components/Callout";
import { ScrubDemo } from "components/demos/ScrubDemo";
import { CameraDemo } from "components/demos/CameraDemo";
import { TransitionDemo } from "components/demos/TransitionDemo";
import { EffectDemo } from "components/demos/EffectDemo";
import { ProblemDemo } from "components/demos/ProblemDemo";
import { SeriesNav } from "components/SeriesNav";
import { PostNav } from "components/PostNav";
import { Giscus } from "components/Giscus";
import { getAllPosts, getPost } from "lib/content";
import { InferGetStaticPropsType, GetStaticPaths } from "next";
import { MDXRemote } from "next-mdx-remote";
import { serialize } from "next-mdx-remote/serialize";
import { isValidElement, useEffect, useRef } from "react";
import Head from "next/head";
import Prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-tsx";
import "prismjs/components/prism-css";
import "prismjs/components/prism-json";
import "prismjs/components/prism-bash";
import "prismjs/components/prism-python";
import "prismjs/components/prism-markdown";

const CodeBlock = (props: { lang?: string; value: string }) => {
  const codeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (codeRef.current) {
      Prism.highlightElement(codeRef.current);
    }
  }, [props.value]);

  return (
    <pre className="rounded-lg overflow-x-auto">
      <code ref={codeRef} className={`language-${props.lang || "text"}`}>
        {props.value}
      </code>
    </pre>
  );
};

// 펜스 코드 블록은 <pre><code class="language-xx">…</code></pre> 로 들어온다.
const Pre = ({ children }: { children?: React.ReactNode }) => {
  const code = isValidElement<{ className?: string; children?: React.ReactNode }>(children)
    ? children.props
    : { children };
  const lang = code.className?.replace(/^language-/, "");
  return <CodeBlock lang={lang} value={String(code.children ?? "").replace(/\n$/, "")} />;
};

const components = {
  pre: Pre,
  code: (props: { children: React.ReactNode }) => (
    <code className="bg-gray-200 text-red-600 px-1 py-0.5 rounded text-sm">
      {props.children}
    </code>
  ),
  LinkCard: (props: { url: string; title?: string; description?: string; image?: string }) => (
    <LinkCard url={props.url} title={props.title} description={props.description} image={props.image} />
  ),
  YouTube: (props: { id: string; start?: number; end?: number }) => (
    <YouTube id={props.id} start={props.start} end={props.end} />
  ),
  Video: (props: { src: string; caption?: string }) => (
    <Video src={props.src} caption={props.caption} />
  ),
  Callout: (props: { icon?: string; children?: any }) => (
    <Callout icon={props.icon}>{props.children}</Callout>
  ),
  ScrubDemo,
  CameraDemo,
  TransitionDemo,
  EffectDemo,
  ProblemDemo,
};

const Post = ({ post, source, slug, seriesPosts, prev, next }: InferGetStaticPropsType<typeof getStaticProps>) => {
  const url = `${SITE_URL}/posts/${slug}`;
  const fullTitle = post.series
    ? `${post.series}${post.seriesOrder ? ` (${post.seriesOrder})` : ""} — ${post.title}`
    : post.title;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: fullTitle,
    datePublished: post.date || undefined,
    description: post.description || "",
    author: {
      "@type": "Person",
      name: "hyongti",
    },
  };

  return (
    <Content>
      <SEO
        title={fullTitle}
        description={post.description || undefined}
        url={url}
        type="article"
        publishedAt={post.date || undefined}
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>
      <article className="prose mt-10 w-full max-w-none">
        <div className="not-prose mb-8">
          {post.series && (
            <p className="font-mono text-xs tracking-wide text-accent">
              {post.series}
              {post.seriesOrder ? ` (${post.seriesOrder})` : ""}
            </p>
          )}
          <h1 className="mt-2 text-3xl leading-snug font-semibold tracking-tight text-ink sm:text-[34px]">
            {post.title}
          </h1>
          <div className="mt-3 flex items-center gap-2 font-mono text-xs text-muted">
            <span>{post.date}</span>
          </div>
        </div>
        <MDXRemote {...source} components={components} />
        {post.series && (
          <SeriesNav
            series={post.series}
            posts={seriesPosts}
            currentSlug={slug}
          />
        )}
        <PostNav prev={prev} next={next} />
        <Giscus slug={slug} />
      </article>
    </Content>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getAllPosts();
  return {
    paths: posts.map((post) => ({ params: { id: post.slug } })),
    fallback: false,
  };
};

type SeriesItem = { title: string; slug: string; order: number };
type NavPost = { title: string; slug: string };

export const getStaticProps = async ({ params }: { params: { id: string } }) => {
  const { summary: post, content } = getPost(params.id);
  const source = await serialize(content);

  // 전체 글 (날짜 오름차순, 같은 날짜면 시리즈 순서대로)
  const all = (await getAllPosts()).reverse();

  // 같은 시리즈 목차
  const seriesPosts: SeriesItem[] = post.series
    ? all
        .filter((p) => p.series === post.series)
        .map((p) => ({ title: p.title, slug: p.slug, order: p.seriesOrder ?? 0 }))
        .sort((a, b) => a.order - b.order)
    : [];

  // 이전/다음 글 (시리즈 무관, 날짜순)
  const idx = all.findIndex((p) => p.slug === params.id);
  const toNav = (p?: (typeof all)[number]): NavPost | null =>
    p ? { title: p.title, slug: p.slug } : null;

  return {
    props: {
      post,
      source,
      slug: params.id,
      seriesPosts,
      prev: toNav(idx > 0 ? all[idx - 1] : undefined),
      next: toNav(idx >= 0 ? all[idx + 1] : undefined),
    },
  };
};

export default Post;
