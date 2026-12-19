# Expo Router: file-based routing vs React Navigation

Your team is starting a new Expo app with a tab bar (Home, Orders, Profile), a product detail screen, and a login flow. A teammate used React Navigation on a previous project and asks why you want **Expo Router** instead.

**Your task:** explain how Expo Router works, compare it with React Navigation, and show how you would lay out the files for this app including a protected area.

## What a good answer covers
- The `app/` directory as the route map; `index.tsx`, `_layout.tsx`, `(groups)`, `[id].tsx` dynamic routes.
- How a layout defines a navigator (Stack / Tabs) and how groups organise routes without changing the URL.
- Navigation with `<Link>`, `router.push`, `router.replace`, and reading params with `useLocalSearchParams`.
- **Typed routes** and what they buy you.
- **Protected routes** (redirect from a layout based on session).
- That deep links and web URLs come for free, and that Expo Router is built on React Navigation.
- Trade-offs, and when plain React Navigation is still fine.
