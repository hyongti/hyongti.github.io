# CLAUDE.md — packages/blog

Next.js 블로그 앱. 저장소 구조, 글 발행, 배포는 루트 `CLAUDE.md` 참고.

## 스택

Next.js 15 (Pages Router, `output: "export"` 정적 익스포트), React 19, TypeScript, Tailwind CSS 4, next-mdx-remote + gray-matter (MDX), Prism.js (코드 하이라이팅), giscus (댓글·반응)

## 글 데이터 흐름

- 글은 `../../content/posts/*.mdx` (서브모듈)에 있다.
- `src/lib/content.ts`가 fs로 읽는다 (`getAllPosts`, `getPost`). **`getStaticProps`/`getStaticPaths`에서만** 쓴다. 컴포넌트에서 import하면 브라우저 번들에 fs가 들어가 빌드가 깨진다.
- `src/lib/posts.ts`는 타입과 순수 헬퍼(시리즈 묶기, 날짜 포맷)만 둔다. 컴포넌트에서 써도 된다.
- 글 페이지(`src/pages/posts/[id].tsx`)는 `serialize` → `<MDXRemote components={...}>`로 그린다. 본문 커스텀 컴포넌트를 추가하면 여기 `components`에 등록하고, 글 저장소 README의 컴포넌트 목록도 맞춘다.
- 초안(`published: false`)은 `NODE_ENV !== "production"`일 때만 목록과 페이지에 나온다.

## 빌드 전 스크립트 (`predev`/`prebuild`)

- `scripts/sync-content.mjs`: `content/uploads` → `public/uploads` 복사. CI에서는 서브모듈을 글 저장소 최신으로 올린다. 로컬에서는 쓰는 중인 글을 건드리지 않도록 올리지 않는다.
- `scripts/generate-rss.mjs`, `scripts/generate-sitemap.mjs`: 공개 글(`scripts/published-posts.mjs`)로 `public/rss.xml`, `public/sitemap.xml`, `public/robots.txt` 생성
- 생성물(`public/uploads/`, rss, sitemap, robots)은 git 제외
- 경로는 `scripts/paths.mjs`, 사이트 주소는 `scripts/site.mjs`. **`SITE_URL`을 바꾸면 `src/components/SEO.tsx`의 값도 같이 바꾼다.**

## 디렉토리

- `src/pages/` - `index`(글 목록, 헤더의 "글"), `posts/[id]`, `series`, `about`, `work`("작업" — 일 외로 만든 것들, 아직 비어 있음), `_document.tsx`(웹폰트), `_app.tsx`
- `src/components/layouts/` - `Layout`(720px 한 줄 칼럼), `Navbar`, `Footer`, `Content`
- `src/components/` - `PostList`·`PostRow`(연도별 목록), `SeriesCard`, `SeriesNav`, `PostNav`, `NoteTag`, `SEO`, `Giscus`, 본문용 `Callout`·`YouTube`·`LinkCard`·`Video`
- `src/const/navlinks.ts` - 헤더 메뉴 (현재 경로가 `link`와 같거나 `match`로 시작하면 활성)
- `src/const/series.ts` - 시리즈별 한 줄 설명
- `src/styles/globals.css` - Tailwind `@theme` 토큰: `ink`, `muted`, `line`, `accent`, 폰트(IBM Plex Sans KR / Mono)

## 주의할 점

- `SEO` 컴포넌트는 `Layout`이 기본값으로 한 번, 각 페이지가 한 번 더 렌더한다. 태그마다 `key`가 있어 페이지 쪽이 덮어쓴다. 새 메타 태그를 추가할 때도 `key`를 단다.
- `Giscus`는 글 slug로 토론을 찾는다(`data-mapping="specific"`). slug(파일 이름)를 바꾸면 기존 댓글과 연결이 끊긴다.
- 화면 확인은 개발 서버(`pnpm dev`)로 충분하다. 배포와 똑같이 보려면 `pnpm build` 후 `out/`을 정적 서버로 띄운다(`/posts/x` → `x.html` 매핑 필요).
