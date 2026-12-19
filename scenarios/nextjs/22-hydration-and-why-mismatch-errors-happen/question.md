# Hydration and why mismatch errors happen

You see this in the console of your Next.js app:

```
Error: Hydration failed because the server rendered HTML didn't match the client.
```

The component that causes it:

```tsx
"use client";

export function Greeting() {
  const hour = new Date().getHours();
  const saved = typeof window !== "undefined" ? localStorage.getItem("name") : null;
  return (
    <p>
      {hour < 12 ? "Good morning" : "Good afternoon"}, {saved ?? "guest"} ({Math.random().toFixed(2)})
    </p>
  );
}
```

## Questions
1. What is hydration?
2. Why does this component cause a mismatch? List every reason.
3. Fix it. Show the before and after code.
4. What other causes are common?
5. When is `suppressHydrationWarning` acceptable?
