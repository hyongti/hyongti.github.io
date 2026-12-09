import Head from "next/head";

const SITE_NAME = "hyongti 블로그";
// scripts/site.mjs의 SITE_URL과 맞춰 둘 것.
const SITE_URL = "https://blog.shapetory.com";
const DEFAULT_DESCRIPTION = "개발 블로그 - 웹 개발, 프로그래밍에 대한 글을 씁니다.";

interface SEOProps {
  title?: string;
  description?: string;
  url?: string;
  type?: "website" | "article";
  publishedAt?: string;
}

const SEO = ({
  title,
  description = DEFAULT_DESCRIPTION,
  url = SITE_URL,
  type = "website",
  publishedAt,
}: SEOProps) => {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;

  // key가 같은 태그는 나중에 렌더된 것(각 페이지의 SEO)이 Layout의 기본값을 덮어쓴다.
  return (
    <Head>
      <title key="title">{fullTitle}</title>
      <meta key="description" name="description" content={description} />
      <link key="canonical" rel="canonical" href={url} />

      <meta key="og:title" property="og:title" content={fullTitle} />
      <meta key="og:description" property="og:description" content={description} />
      <meta key="og:url" property="og:url" content={url} />
      <meta key="og:type" property="og:type" content={type} />
      <meta key="og:site_name" property="og:site_name" content={SITE_NAME} />
      <meta key="og:locale" property="og:locale" content="ko_KR" />

      <meta key="twitter:card" name="twitter:card" content="summary" />
      <meta key="twitter:title" name="twitter:title" content={fullTitle} />
      <meta key="twitter:description" name="twitter:description" content={description} />

      {type === "article" && publishedAt && (
        <meta key="article:published_time" property="article:published_time" content={publishedAt} />
      )}
    </Head>
  );
};

export default SEO;
export { SITE_NAME, SITE_URL, DEFAULT_DESCRIPTION };
