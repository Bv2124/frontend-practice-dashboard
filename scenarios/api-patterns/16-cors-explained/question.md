# CORS explained

Your React app on `http://localhost:3000` calls an API on `https://api.example.com`. The browser console shows:

```
Access to fetch at 'https://api.example.com/orders' from origin 'http://localhost:3000'
has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present
on the requested resource.
```

The same URL works in Postman and `curl`.

## Explain
1. What is an **origin**, and what is the **same-origin policy**?
2. What is **CORS**, who enforces it and who configures it?
3. What is a **preflight** request and when does the browser send it?
4. Which response headers matter, and how do cookies change the rules?
5. How would you **fix** the error in development and in production?
6. What does CORS **not** protect against?

Answer as you would to an interviewer in about two minutes.
