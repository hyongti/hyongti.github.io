import { createClient } from "@supabase/supabase-js";

// .env가 없는 로컬 환경에서도 글 페이지가 뜨도록 자리표시 값을 쓴다.
// 이 경우 조회수·좋아요·댓글 요청은 실패하고 화면에는 빈 상태로 보인다.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "http://localhost:54321";
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "missing-anon-key";

export const supabase = createClient(url, anonKey);

// 서버에 닿지 않을 때 supabase 호출이 오래(또는 끝없이) 걸리는 경우가 있어서,
// 정해진 시간 안에 응답이 없으면 실패로 돌려준다.
export async function withTimeout<T>(
  request: PromiseLike<{ data: T; error: unknown }>,
  ms = 8000,
): Promise<{ data: T | null; error: unknown }> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<{ data: null; error: Error }>((resolve) => {
    timer = setTimeout(
      () => resolve({ data: null, error: new Error("timeout") }),
      ms,
    );
  });
  try {
    return await Promise.race([Promise.resolve(request), timeout]);
  } finally {
    clearTimeout(timer);
  }
}
