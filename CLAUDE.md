# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

Next.js 15와 TinaCMS로 구축된 개인 블로그/포트폴리오 웹사이트. 정적 사이트로 익스포트되어 GitHub Pages에 배포되고, https://blog.shapetory.com 에서 서비스됨.

## 명령어

```bash
pnpm dev      # TinaCMS + Next.js 개발 서버 실행 (Turbopack)
              # → 사이트: localhost:3000, 관리자 UI: localhost:3000/admin
pnpm build    # TinaCMS 빌드 + Next.js 프로덕션 빌드 + 사이트맵·RSS 생성
pnpm start    # 빌드된 결과물 실행
pnpm lint     # ESLint 실행
```

## 아키텍처

**기술 스택:** Next.js 15 (Pages Router), React 19, TypeScript 5, Tailwind CSS 4, TinaCMS (MDX 콘텐츠 관리), Prism.js (코드 하이라이팅)

**주요 디렉토리:**
- `src/pages/` - Next.js 페이지 라우트 (`index`, `posts/[id]`, `series`, `about`, `work`), `_document.tsx`(웹폰트 로드)
- `src/components/` - 컴포넌트
  - `layouts/` - `Layout`(720px 한 줄 칼럼), `Navbar`, `Footer`, `Content`
  - `SeriesCard.tsx`(`/series`의 시리즈 카드), `PostList.tsx`·`PostRow.tsx`(연도별 글 목록), `NoteTag.tsx`
  - `SEO.tsx`, `YouTube.tsx`, `LinkCard.tsx`, `Callout.tsx`, `Video.tsx`, `Giscus.tsx`(댓글·반응 — GitHub Discussions)
- `src/lib/getAllPosts.ts` - 글 요약 조회. `getStaticProps`에서만 사용 (컴포넌트에서 import하면 프로덕션 빌드 실패)
- `src/lib/posts.ts` - 타입, 시리즈 묶기, 날짜 포맷 등 순수 헬퍼
- `src/lib/gtag.ts` - Google Analytics 헬퍼
- `src/const/navlinks.ts` - 내비게이션 링크 정의
- `src/const/series.ts` - 시리즈별 한 줄 설명
- `src/styles/globals.css` - Tailwind 테마 토큰 (`ink`, `muted`, `line`, `accent`, 폰트)
- `posts/` - MDX 형식의 블로그 글
- `tina/` - TinaCMS 설정 및 생성된 클라이언트/타입
- `scripts/site.mjs` - 사이트 주소(`SITE_URL`). `src/components/SEO.tsx`의 값과 맞춰 둘 것
- `scripts/generate-sitemap.mjs` - `dev`·`build` 시작 시 `public/sitemap.xml`, `public/robots.txt` 생성 (git 제외)
- `scripts/generate-rss.mjs` - `dev`·`build` 시작 시 `posts/` 프론트매터로 `public/rss.xml` 생성 (git 제외)

**콘텐츠 시스템 (TinaCMS):**
- 블로그 글은 `posts/` 디렉토리에 MDX 파일로 저장
- 프론트매터 필드: `slug`(파일명·URL로 사용), `title`, `date`, `description`
- 콘텐츠 스키마는 `tina/config.ts`의 `post` 컬렉션에 정의
- `tina/__generated__/client.ts`의 생성된 클라이언트로 글 조회
  - 목록: `client.queries.postConnection` (`src/lib/getAllPosts.ts` → 홈, `/series`)
  - 단일 글: `client.queries.post` + `useTina` + `<TinaMarkdown>` (`src/pages/posts/[id].tsx`)
- 본문에서 사용 가능한 커스텀 컴포넌트 (config의 `templates`에 정의):
  - `<YouTube id="..." />` - 유튜브 임베드
  - `<LinkCard url="..." />` - 링크 미리보기 카드
- 스키마 변경 시 `tina/__generated__/` 파일들이 재생성됨 (수동 편집 금지)

**글 작성 방법:**
1. **관리자 UI:** `pnpm dev` 실행 후 `localhost:3000/admin`에서 리치텍스트로 작성 (저장 시 `posts/*.mdx` 자동 생성)
2. **직접 작성:** `posts/`에 `.mdx` 파일 생성 후 프론트매터(`slug`, `title`, `date`, `description`) 작성

**라우팅:**
- `/` → 글 목록 (헤더의 "글"). 별도 `/posts` 목록 페이지는 없음
- `/posts/[id]` - 개별 글 (파일명이 slug)
- `/series` - 시리즈 모음
- `/about`, `/work` (메뉴 이름은 "작업" — 일 외로 만든 것들. 아직 내용 없음)

**배포:**
- `next.config.js`에서 `output: "export"`로 `out/` 디렉토리에 정적 익스포트
- **자동 배포:** main 브랜치 푸시 시 `.github/workflows/main.yml`이 빌드 후 gh-pages 브랜치로 배포 (GitHub Pages)
  - 필요한 GitHub Secrets: `TINA_CLIENT_ID`, `TINA_TOKEN`, `NEXT_PUBLIC_GA_ID`
- **도메인:** `blog.shapetory.com` (DNS는 Cloudflare에서 `blog` CNAME → `hyongti.github.io`). 커스텀 도메인을 켜면 GitHub이 `hyongti.github.io`로 오는 요청을 새 주소로 넘겨 줌
- **댓글·반응:** giscus (이 저장소의 GitHub Discussions). 저장소는 공개여야 함

## 설정 파일

- `next.config.js` - 정적 익스포트(`output: "export"`), 이미지 최적화 비활성화
- `tina/config.ts` - TinaCMS 스키마 및 미디어/빌드 설정 (`outputFolder: "admin"`)
- `postcss.config.mjs` - Tailwind CSS 4 PostCSS 설정
- `.env` - `NEXT_PUBLIC_TINA_CLIENT_ID`, `TINA_TOKEN` 등 (커밋 금지)
