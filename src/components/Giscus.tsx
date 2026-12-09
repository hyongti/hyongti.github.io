import { useEffect, useRef } from "react";

// 댓글과 반응(좋아요)은 giscus — GitHub Discussions에 글마다 토론 하나를 만들어 저장한다.
// 저장소 설정: Discussions 켜기 + giscus 앱 설치 (https://giscus.app).
const REPO = "hyongti/hyongti.github.io";
const REPO_ID = "R_kgDOJFKnHw";
const CATEGORY = "Announcements";
// Discussions를 켠 뒤 Announcements 카테고리의 id를 넣는다. 비어 있으면 댓글 영역을 그리지 않는다.
const CATEGORY_ID = "";

// 토론은 글 slug로 찾는다(mapping "specific"). 도메인이나 경로가 바뀌어도 댓글이 따라온다.
export function Giscus({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container || !CATEGORY_ID) return;

    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.async = true;
    script.crossOrigin = "anonymous";
    const attrs: Record<string, string> = {
      "data-repo": REPO,
      "data-repo-id": REPO_ID,
      "data-category": CATEGORY,
      "data-category-id": CATEGORY_ID,
      "data-mapping": "specific",
      "data-term": slug,
      "data-strict": "1",
      "data-reactions-enabled": "1",
      "data-emit-metadata": "0",
      "data-input-position": "top",
      "data-theme": "light",
      "data-lang": "ko",
      "data-loading": "lazy",
    };
    for (const [key, value] of Object.entries(attrs)) {
      script.setAttribute(key, value);
    }
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, [slug]);

  if (!CATEGORY_ID) return null;
  return <div ref={ref} className="not-prose mt-16" />;
}
