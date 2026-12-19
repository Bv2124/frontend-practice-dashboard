# next/image and next/font

A marketing page scores badly on Lighthouse:

- the large hero photo is a 3 MB JPEG and shows up late (bad **LCP**),
- text jumps when the web font arrives and when images load (bad **CLS**),
- the font is loaded from a third party CDN.

## Questions
1. What does `next/image` do that a plain `<img>` does not?
2. Which props are required, and why?
3. How do you make the hero image load as fast as possible?
4. How does `next/font` remove layout shift and the extra network request?
5. How do you use a Google font and a local font?

Explain with small code snippets.
