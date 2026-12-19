# Env variables and NEXT_PUBLIC_

Your Next.js app uses these variables:

```
DATABASE_URL=postgres://user:pass@db:5432/app
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_API_BASE=https://api.example.com
NEXT_PUBLIC_ANALYTICS_ID=G-12345
```

## Questions
1. Which of these can code in the browser read, and why?
2. Where can you use `DATABASE_URL`?
3. What does `process.env.NEXT_PUBLIC_API_BASE` become in the built JavaScript?
4. Which `.env` files does Next.js load, and in which order do they win?
5. A teammate wants the same Docker image for staging and production, with a different API URL in each. What is the problem and how do you solve it?
