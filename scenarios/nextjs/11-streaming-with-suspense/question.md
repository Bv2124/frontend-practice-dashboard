# Streaming with Suspense

A dashboard page needs three pieces of data:

| Section | Data source | Time |
|---|---|---|
| Header with the user name | auth service | 50 ms |
| Revenue chart | analytics service | 1,500 ms |
| Recent orders table | orders service | 800 ms |

Today the page waits for **everything** (about 2.3 s if fetched in sequence) and shows a blank screen.

1. Explain **streaming** and how React Suspense enables it in the App Router.
2. Show the page code so the header appears at once and the slow sections stream in as they finish.
3. Explain what the browser receives over time (a diagram helps).
4. How do you avoid a request waterfall?
5. What are the trade-offs and pitfalls?
