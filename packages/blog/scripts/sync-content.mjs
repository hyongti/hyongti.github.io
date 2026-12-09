// 글 저장소(content/ 서브모듈)를 준비하고, 본문이 /uploads/... 로 참조하는 파일을 public/uploads 로 복사한다.
// CI 에서는 서브모듈을 글 저장소의 최신 커밋으로 올린다. 로컬에서는 쓰고 있는 글을 건드리지 않도록
// 서브모듈이 비어 있을 때만 받아 온다.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { CONTENT_DIR, REPO_ROOT, UPLOADS_SRC, UPLOADS_OUT } from "./paths.mjs";

const git = (args) =>
  execFileSync("git", args, { cwd: REPO_ROOT, stdio: ["ignore", "pipe", "pipe"] })
    .toString()
    .trim();

const hasContent = () => fs.existsSync(`${CONTENT_DIR}/posts`);

if (process.env.CI) {
  git(["submodule", "update", "--init", "--remote", "--depth", "1", "content"]);
} else if (!hasContent()) {
  git(["submodule", "update", "--init", "content"]);
}
if (!hasContent()) {
  throw new Error("content/posts 가 없습니다. `git submodule update --init content` 를 확인하세요.");
}
console.log(`[content] ${git(["-C", CONTENT_DIR, "log", "-1", "--format=%h %s"])}`);

fs.rmSync(UPLOADS_OUT, { recursive: true, force: true });
if (fs.existsSync(UPLOADS_SRC)) fs.cpSync(UPLOADS_SRC, UPLOADS_OUT, { recursive: true });
