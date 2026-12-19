// Real Next.js file: app/blog/[slug]/page.tsx
// A page whose metadata depends on the URL exports an async function named `generateMetadata`.

// TODO: export an async function generateMetadata({ params }) that
//   1. awaits params to get { slug }
//   2. returns { title: `Post: ${slug}`, description: `Read the post "${slug}".` }
//   Syntax:  export async function generateMetadata({ params }) { ... }

export default async function PostPage({ params }) {
  const { slug } = await params;
  return <h1>Post: {slug}</h1>;
}
