/**
 * WHAT:  Reads blog posts from content/posts/*.md. Each file = front matter + markdown body.
 * WHY:   Files-as-content is how many blogs work (the "git is the CMS" idea). It needs no database.
 * HOW:
 *   1. The file name (without .md) is the slug, so the URL is /posts/<slug>.
 *   2. Front matter (between two --- lines) holds title, date, tags and summary.
 *   3. listPosts() reads every file, sorts newest first. getPost(slug) reads one file.
 * EDGE CASES: slug with "../" (path traversal), missing file, missing front matter, bad date.
 * COMPLEXITY: listPosts reads every file on each call, O(n). Fine for a blog, cache it for thousands.
 */
import { promises as fs } from "node:fs";
import path from "node:path";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

// COMMON MISTAKE: building a file path from a URL value without checking it.
// A slug like "../../package" could read files outside the posts folder.
// INTERVIEW TIP: allow-list the characters instead of trying to block bad ones.
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Split "---\nkey: value\n---\nbody" into { data, body }.
function parseFrontMatter(raw) {
  const text = raw.replace(/\r\n/g, "\n");
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(text);
  if (!match) return { data: {}, body: text };
  const data = {};
  for (const line of match[1].split("\n")) {
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    data[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
  }
  return { data, body: match[2] };
}

function toPost(slug, raw) {
  const { data, body } = parseFrontMatter(raw);
  const words = body.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: data.title || slug,
    date: data.date || "1970-01-01",
    summary: data.summary || "",
    tags: (data.tags || "").split(",").map((t) => t.trim().toLowerCase()).filter(Boolean),
    readingMinutes: Math.max(1, Math.round(words / 200)), // 200 words per minute is the usual guess
    body,
  };
}

// All posts, newest first. ISO dates (YYYY-MM-DD) sort correctly as plain strings.
export async function listPosts({ tag } = {}) {
  let files = [];
  try {
    files = (await fs.readdir(POSTS_DIR)).filter((f) => f.endsWith(".md"));
  } catch {
    return []; // no content folder yet
  }
  const posts = await Promise.all(
    files.map(async (file) => toPost(file.replace(/\.md$/, ""), await fs.readFile(path.join(POSTS_DIR, file), "utf8")))
  );
  return posts
    .filter((p) => !tag || p.tags.includes(tag))
    .sort((a, b) => b.date.localeCompare(a.date));
}

// One post by slug, or null when it does not exist (the page then calls notFound()).
export async function getPost(slug) {
  if (!SLUG.test(slug)) return null; // reject anything that is not a plain slug
  try {
    return toPost(slug, await fs.readFile(path.join(POSTS_DIR, `${slug}.md`), "utf8"));
  } catch {
    return null;
  }
}

// Every tag with the number of posts that use it, most used first.
export async function listTags() {
  const counts = new Map();
  for (const post of await listPosts()) {
    for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

// Format a YYYY-MM-DD date the same way on the server and in every time zone.
export function formatDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });
}
