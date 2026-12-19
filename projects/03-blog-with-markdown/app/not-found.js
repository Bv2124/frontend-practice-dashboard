import Link from "next/link";

export const metadata = { title: "Not found" };

// Shown when a page calls notFound() or the URL matches no route. Next.js sends a real 404 status.
export default function NotFound() {
  return (
    <>
      <h1>Post not found</h1>
      <p>
        That page does not exist. <Link href="/">Back to all posts</Link>.
      </p>
    </>
  );
}
