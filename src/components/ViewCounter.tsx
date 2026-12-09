import { useEffect, useState } from "react";
import { supabase, withTimeout } from "lib/supabase";

export function ViewCounter({ slug }: { slug: string }) {
  const [count, setCount] = useState<number | null>(null);
  // 서버에 닿지 않으면(프로젝트 중지 등) 조회수 자체를 숨긴다.
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const key = `viewed:${slug}`;

    // ?owner=1 로 한 번 접속하면 이 브라우저를 "주인"으로 표시 → 이후 조회수 미집계
    // ?owner=0 으로 접속하면 해제
    const owner = new URLSearchParams(window.location.search).get("owner");
    if (owner === "1") localStorage.setItem("owner", "1");
    if (owner === "0") localStorage.removeItem("owner");
    const isOwner = localStorage.getItem("owner") === "1";

    async function readOnly() {
      const { data, error } = await withTimeout(
        supabase
          .from("post_views")
          .select("count")
          .eq("post_slug", slug)
          .maybeSingle(),
      );
      if (cancelled) return;
      if (error) setFailed(true);
      else setCount(data?.count ?? 0);
    }

    async function run() {
      // 주인 브라우저이거나, 같은 세션에서 이미 본 글이면 → 집계 안 하고 숫자만 읽기
      if (isOwner || sessionStorage.getItem(key)) {
        await readOnly();
        return;
      }

      const { data, error } = await withTimeout(
        supabase.rpc("increment_view", { slug }),
      );
      if (cancelled) return;
      if (error) {
        setFailed(true);
        return;
      }
      sessionStorage.setItem(key, "1");
      setCount(data as number);
    }

    setFailed(false);
    run();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (failed) return null;
  return (
    <>
      <span>·</span>
      <span>조회 {count ?? "–"}</span>
    </>
  );
}
