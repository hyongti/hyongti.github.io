# CLAUDE.md

개인 블로그 저장소. https://blog.shapetory.com (GitHub Pages)

## 구조

pnpm 모노레포. 코드는 이 저장소(공개), 글은 비공개 저장소에 따로 둔다.

```
.
├── content/            ← 서브모듈: hyongti/blog-content (비공개)
│   ├── posts/<slug>.mdx
│   └── uploads/        ← 본문이 /uploads/파일명 으로 참조
├── packages/blog/      ← Next.js 블로그 (자세한 내용은 packages/blog/CLAUDE.md)
├── pnpm-workspace.yaml
└── .github/workflows/main.yml
```

- 나중에 API 서버·관리자 페이지 같은 앱이 생기면 `packages/` 아래에 추가한다.

## 명령어 (루트에서)

```bash
git submodule update --init content   # 처음 한 번. 비공개 저장소라 hyongti 계정 권한 필요
pnpm install
pnpm dev            # localhost:3000. 초안(published: false)도 보인다
pnpm build          # packages/blog/out 에 정적 익스포트
pnpm publish-site   # 배포 워크플로 바로 실행 (gh CLI)
```

- pnpm 버전은 루트 `package.json`의 `packageManager`(pnpm 12)를 따른다. 버전이 다르면 lockfile이 통째로 바뀌므로 맞춰서 쓴다.
- 의존성 빌드 스크립트 허용 여부는 `pnpm-workspace.yaml`의 `allowBuilds`로 정한다. CI에서는 승인되지 않은 빌드 스크립트가 있으면 설치가 실패한다.

## 글 쓰기와 발행

1. `content/posts/<slug>.mdx` 작성. 파일 이름이 주소가 된다 (`/posts/<slug>`)
2. 프론트매터: `slug`, `title`, `date`('YYYY-MM-DD'), `description`, 선택 `series`·`seriesOrder`, `published`
   - `published: false`면 초안: 개발 서버에서만 보이고 배포·RSS·사이트맵에서 빠진다
3. 본문 컴포넌트: `<Callout>`, `<YouTube id="" />`, `<LinkCard url="" title="" description="" />`, `<Video src="" />`
4. `content/` 안에서 커밋하고 `blog-content`에 푸시
5. `pnpm publish-site`로 바로 배포하거나, 3시간마다 도는 정기 배포를 기다린다

배포는 항상 `blog-content`의 최신 커밋으로 빌드하므로, 글을 올릴 때마다 이 저장소의 `content` 서브모듈 포인터를 갱신할 필요는 없다.

## 배포

- `.github/workflows/main.yml`: main 푸시 / 3시간마다 / 수동 실행 때 빌드해서 gh-pages 브랜치로 올린다. 바뀐 게 없으면 gh-pages 커밋도 생기지 않는다.
- 비공개 `content`는 읽기 전용 배포 키로 받는다.
- GitHub Secrets: `CONTENT_DEPLOY_KEY`(blog-content 배포 키), `NEXT_PUBLIC_GA_ID`
- 도메인: `blog.shapetory.com`. DNS는 Cloudflare에서 `blog` CNAME → `hyongti.github.io` (DNS only). 커스텀 도메인을 켜면 GitHub이 `hyongti.github.io` 요청을 새 주소로 넘겨 준다.
- 댓글(giscus)이 이 저장소의 GitHub Discussions를 쓰므로 이 저장소는 공개로 둔다.
