import { createClient } from "@supabase/supabase-js";

// .env가 없는 로컬 환경에서도 글 페이지가 뜨도록 자리표시 값을 쓴다.
// 이 경우 조회수·좋아요·댓글 요청은 실패하고 화면에는 빈 상태로 보인다.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "http://localhost:54321";
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "missing-anon-key";

export const supabase = createClient(url, anonKey);
