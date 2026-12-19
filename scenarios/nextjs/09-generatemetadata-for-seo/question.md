# generateMetadata for SEO

You are building a blog at `/blog/[slug]`. Each post must have its own `<title>`, description, canonical URL and social share card (Open Graph and Twitter), and search engines should not index draft posts.

1. How do you define **static** metadata for the home page?
2. How do you generate **dynamic** metadata for `/blog/[slug]` from the post data?
3. How do you avoid fetching the post twice (once for metadata, once for the page)?
4. What do you do when the slug does not exist?
5. How do you share defaults (site name, title pattern, base URL) across pages?
