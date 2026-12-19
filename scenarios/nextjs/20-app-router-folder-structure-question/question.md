# App Router folder structure question

Here is the `app` folder of a shop:

```
app/
  layout.tsx
  page.tsx
  loading.tsx
  not-found.tsx
  (marketing)/
    about/page.tsx
    pricing/page.tsx
  (shop)/
    layout.tsx
    products/
      page.tsx
      [id]/
        page.tsx
        loading.tsx
        error.tsx
    cart/page.tsx
  blog/
    [...slug]/page.tsx
  dashboard/
    layout.tsx
    page.tsx
    @stats/page.tsx
    @activity/page.tsx
  api/
    orders/route.ts
    orders/[id]/route.ts
  _components/
    Button.tsx
  favicon.ico
```

## Questions
1. List every **URL** this tree creates.
2. What do `(marketing)` and `(shop)` do to the URL?
3. Which layouts wrap `/products/42`?
4. What does `[...slug]` match? What would `[[...slug]]` change?
5. What are `@stats` and `@activity`?
6. Why is `_components` not a route, and is `Button.tsx` publicly reachable?
7. What happens if `products/[id]/error.tsx` throws or the page calls `notFound()`?
