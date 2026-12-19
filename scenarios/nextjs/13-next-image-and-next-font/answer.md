# next/image and next/font

**`next/image` and `next/font` are built in components and helpers that optimize images and fonts automatically.** They resize and compress images, reserve layout space, and self host fonts so there is no layout shift and no third party request.

## Analogy
A **tailor and a packing service**. `next/image` cuts the picture to the exact size each device needs and packs it light. `next/font` delivers the font in the same parcel as your page, so nothing arrives late and shifts the room.

## Key points

### next/image
- Serves modern formats (WebP, AVIF) when the browser supports them, resized per device through the image optimizer.
- **Lazy loads** by default (images below the fold load when needed).
- Needs `width` and `height` (or `fill` with a sized parent) so the browser reserves space: **no CLS**. Static imports (`import hero from "./hero.jpg"`) give the size automatically.
- Use `priority` (Next.js 15; named `preload` in Next.js 16 where `priority` is deprecated) on the **LCP image** only, so it is preloaded and not lazy.
- `sizes` tells the browser how wide the image will be (`"(max-width: 768px) 100vw, 50vw"`), so it picks a small file. Without it, large files may be downloaded.
- Remote images need to be allowed in `next.config` with `images.remotePatterns` (a security rule against abuse of the optimizer).
- Always write meaningful `alt` text (empty `alt=""` for decorative images).

### next/font
- Downloads Google fonts **at build time** and serves them from your own domain: no request to Google at runtime.
- Uses `font-display: swap` and a size adjusted fallback font, so text does not jump (**no CLS**).
- `next/font/local` loads font files from your repository.
- Gives you a `className` (or a CSS variable) to apply the font. Variable fonts are preferred.

## Example

```tsx
// app/layout.tsx
import { Inter } from "next/font/google";
import localFont from "next/font/local";

const inter = Inter({ subsets: ["latin"], display: "swap" });
const brand = localFont({ src: "./fonts/Brand.woff2", variable: "--font-brand" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={brand.variable}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
```

```tsx
// app/page.tsx
import Image from "next/image";
import hero from "./hero.jpg"; // static import: width and height are known

export default function Home() {
  return (
    <>
      {/* LCP image: preload it, describe its display size */}
      <Image src={hero} alt="Team at work" priority sizes="100vw" placeholder="blur" />

      {/* remote image: needs images.remotePatterns in next.config */}
      <Image src="https://cdn.example.com/a.jpg" alt="Product" width={600} height={400} />
    </>
  );
}
```

```ts
// next.config.ts
import type { NextConfig } from "next";

const config: NextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "cdn.example.com" }] },
};
export default config;
```

## Plain img versus next/image

| Topic | `<img>` | `next/image` |
|---|---|---|
| Format | whatever you upload | WebP or AVIF automatically |
| Size | one file for all screens | responsive `srcset` |
| Lazy loading | manual `loading="lazy"` | default |
| Layout shift | you must set size yourself | enforced by required size |
| Remote host rules | none | explicit allow list |

## What to say in the interview
"`next/image` gives me responsive, compressed images in modern formats, lazy loading and reserved space, so LCP and CLS improve. I mark only the hero image as `priority`, set `sizes` properly and allow remote hosts in `remotePatterns`. `next/font` self hosts fonts at build time with a matching fallback, so there is no layout shift and no request to a third party."

## Common mistakes
- Putting `priority` on every image (it removes the benefit).
- Missing `sizes` on responsive or `fill` images, which downloads oversized files.
- Using `fill` without a positioned parent that has a size.
- Forgetting `remotePatterns`, which throws an error for remote URLs.
- Loading fonts with a `<link>` to a CDN while also using `next/font`.

## Common follow-up questions
- What is LCP and how does the hero image affect it?
- How do you use a blur placeholder for remote images? (`blurDataURL`)
- When would you use `unoptimized`? (SVG, already optimized images, static export)
- Does image optimization work with `output: "export"`? (not by default, you need a custom loader)
