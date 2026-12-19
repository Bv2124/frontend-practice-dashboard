// Real Next.js file: app/blog/[slug]/page.tsx  (this exercise uses .jsx so the test runner stays simple)
// The folder name [slug] becomes the key inside `params`, so /blog/hello gives { slug: "hello" }.

// TODO: make this function `async` so it may `await` the params.
export default function Page({ params }) {
  // TODO: unwrap the Promise:  const { slug } = await params;
  void params;

  return (
    <main>
      {/* TODO: show the slug:  <h1>Post: {slug}</h1> */}
      <h1>Post: ?</h1>
      {/* TODO: add a paragraph with the path:  <p>Path: /blog/{slug}</p> */}
    </main>
  );
}
