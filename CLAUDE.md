# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

개인 블로그. pnpm 모노레포이고, 블로그 앱(Next.js 15)은 `packages/blog`에 있다. 글과 이미지는 비공개 저장소 `hyongti/blog-content`에 있고 `content/` 서브모듈로 연결된다. 정적 사이트로 익스포트되어 GitHub Pages에 배포되고, https://blog.shapetory.com 에서 서비스된다.

```
.
├── content/            ← 서브모듈 (hyongti/blog-content, 비공개)
│   ├── posts/<slug>.mdx
│   └── uploads/        ← 본문이 /uploads/파일명 으로 참조
├── packages/blog/      ← Next.js 블로그
├── pnpm-workspace.yaml
└── .github/workflows/main.yml
```

## 명령어 (저장소 루트에서)

```bash
git submodule update --init content   # 처음 받았을 때 한 번 (비공개 저장소 접근 권한 필요)
pnpm install
pnpm dev            # 개발 서버 → localhost:3000 (초안도 보임)
pnpm build          # 프로덕션 빌드 → packages/blog/out
pnpm publish-site   # 배포 워크플로 실행 (gh CLI). 글 저장소에 푸시한 뒤 바로 반영할 때
```

`pnpm dev`/`pnpm build` 전에 `packages/blog/scripts/sync-content.mjs`가 돌아 `content/uploads`를 `packages/blog/public/uploads`로 복사하고, RSS·사이트맵을 만든다. CI(`CI` 환경 변수)에서는 서브모듈을 글 저장소의 최신 커밋으로 올린 뒤 빌드한다. 로컬에서는 쓰고 있는 글을 건드리지 않도록 서브모듈을 올리지 않는다.

## 글 쓰기와 발행

1. `content/posts/<slug>.mdx` 작성. 파일 이름이 주소가 된다 (`/posts/<slug>`)
2. 프론트매터: `slug`, `title`, `date`('YYYY-MM-DD'), `description`, 선택 `series`·`seriesOrder`, `published`
   - `published: false`면 초안: 개발 서버에서만 보이고 배포·RSS·사이트맵에서 빠진다
3. 본문 컴포넌트: `<Callout>`, `<YouTube id="" />`, `<LinkCard url="" title="" description="" />`, `<Video src="" />`
4. `content/` 안에서 커밋하고 글 저장소(`blog-content`)에 푸시
5. 반영: `pnpm publish-site`로 바로 배포하거나, 3시간마다 도는 정기 배포를 기다린다

코드 저장소의 `content` 서브모듈 포인터는 글을 올릴 때마다 갱신할 필요 없다(배포는 항상 글 저장소 최신을 쓴다). 가끔 맞춰 두려면 루트에서 `content` 변경을 커밋한다.

## 아키텍처 (packages/blog)

**기술 스택:** Next.js 15 (Pages Router), React 19, TypeScript 5, Tailwind CSS 4, next-mdx-remote + gray-matter (MDX), Prism.js (코드 하이라이팅), giscus (댓글)

**주요 디렉토리:**
- `src/pages/` - 페이지 라우트 (`index`, `posts/[id]`, `series`, `about`, `work`), `_document.tsx`(웹폰트 로드)
- `src/components/` - 컴포넌트
  - `layouts/` - `Layout`(720px 한 줄 칼럼), `Navbar`, `Footer`, `Content`
  - `SeriesCard.tsx`(`/series`의 시리즈 카드), `PostList.tsx`·`PostRow.tsx`(연도별 글 목록), `NoteTag.tsx`
  - `SEO.tsx`, `YouTube.tsx`, `LinkCard.tsx`, `Callout.tsx`, `Video.tsx`, `Giscus.tsx`(댓글·반응 — 이 저장소의 GitHub Discussions)
- `src/lib/content.ts` - `content/posts`의 MDX를 읽는 `getAllPosts`·`getPost`. fs를 쓰므로 `getStaticProps`/`getStaticPaths`에서만 사용
- `src/lib/posts.ts` - 타입, 시리즈 묶기, 날짜 포맷 등 순수 헬퍼 (컴포넌트에서 사용 가능)
- `src/lib/gtag.ts` - Google Analytics 헬퍼
- `src/const/navlinks.ts` - 내비게이션 링크, `src/const/series.ts` - 시리즈별 한 줄 설명
- `src/styles/globals.css` - Tailwind 테마 토큰 (`ink`, `muted`, `line`, `accent`, 폰트)
- `scripts/` - `paths.mjs`(경로), `site.mjs`(`SITE_URL` — `src/components/SEO.tsx`와 맞출 것), `sync-content.mjs`, `generate-rss.mjs`, `generate-sitemap.mjs`, `published-posts.mjs`
  - 생성물 `public/rss.xml`, `public/sitemap.xml`, `public/robots.txt`, `public/uploads/`는 git 제외

**라우팅:**
- `/` → 글 목록 (헤더의 "글"). 별도 `/posts` 목록 페이지는 없음
- `/posts/[id]` - 개별 글 (파일명이 slug)
- `/series` - 시리즈 모음
- `/about`, `/work` (메뉴 이름은 "작업" — 일 외로 만든 것들. 아직 내용 없음)

## 배포

- `packages/blog/next.config.js`의 `output: "export"`로 `packages/blog/out`에 정적 익스포트
- `.github/workflows/main.yml`: main 푸시, 3시간마다(글 저장소 반영), 수동 실행(`pnpm publish-site`) 때 빌드 후 gh-pages 브랜치로 배포
  - GitHub Secrets: `CONTENT_DEPLOY_KEY`(blog-content 읽기 전용 배포 키), `NEXT_PUBLIC_GA_ID`
  - pnpm 버전은 루트 `package.json`의 `packageManager`를 따른다. 로컬 pnpm과 버전이 다르면 lockfile이 크게 바뀌니 맞춰서 쓴다
- **도메인:** `blog.shapetory.com` (DNS는 Cloudflare에서 `blog` CNAME → `hyongti.github.io`, DNS only). 커스텀 도메인을 켜면 GitHub이 `hyongti.github.io`로 오는 요청을 새 주소로 넘겨 줌
- **댓글·반응:** giscus. 이 저장소는 공개여야 하고 Discussions가 켜져 있어야 함

## 설정 파일 (packages/blog)

- `next.config.js` - 정적 익스포트, 이미지 최적화 비활성화
- `postcss.config.mjs` - Tailwind CSS 4 PostCSS 설정
- `.env` - `NEXT_PUBLIC_GA_ID` (커밋 금지)
