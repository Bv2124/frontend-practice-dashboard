# ISR with revalidate

Your blog has 5,000 posts. Server rendering every request is wasteful, but rebuilding the whole site for every typo fix is too slow.

Explain **Incremental Static Regeneration (ISR)** in the Next.js App Router:

1. How do you enable it (code)?
2. What exactly happens on the first request, a request within the revalidate window, and a request after it? Draw the sequence.
3. How is time based revalidation different from on demand revalidation?
4. What happens for a post that was not generated at build time?
5. When is ISR the wrong choice?
