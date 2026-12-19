// Real Next.js file: app/posts/[id]/page.tsx  (.jsx here so the test runner stays simple)
// TODO: import Link from "next/link";
// TODO: import { notFound, redirect } from "next/navigation";

const posts = { 1: "Hello Next.js", 2: "Server Components" };

export default async function Page({ params }) {
  const { id } = await params;

  // TODO: when id is "old", call redirect("/posts/1"). (It throws, so no `return` is needed.)

  const title = posts[id];
  // TODO: when there is no title, call notFound().

  return (
    <main>
      <h1>{title}</h1>
      {/* TODO: replace this plain <a> with <Link href="/posts">Back to all posts</Link> */}
      <a>Back to all posts</a>
    </main>
  );
}
