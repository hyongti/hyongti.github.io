import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
export const BLOG_ROOT = path.resolve(here, "..");
export const REPO_ROOT = path.resolve(BLOG_ROOT, "../..");
export const CONTENT_DIR = path.join(REPO_ROOT, "content");
export const POSTS_DIR = path.join(CONTENT_DIR, "posts");
export const UPLOADS_SRC = path.join(CONTENT_DIR, "uploads");
export const UPLOADS_OUT = path.join(BLOG_ROOT, "public", "uploads");
export const PUBLIC_DIR = path.join(BLOG_ROOT, "public");
