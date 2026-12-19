# JWT vs cookies and XSS / CSRF

A teammate says: "We should store the JWT in `localStorage`, it is simpler than cookies." Another says: "Cookies are insecure because of CSRF."

## Explain
1. What is a **JWT**, and what is a **session cookie**? Are they really alternatives?
2. Where can the browser **store** a token (`localStorage`, `sessionStorage`, memory, `HttpOnly` cookie) and what is each good and bad at?
3. What is **XSS** and what does it do to each storage option?
4. What is **CSRF**, which option does it affect, and how do you defend against it?
5. What setup would you recommend for a normal web app, and why?

Answer in about three minutes, with a comparison you could draw on a whiteboard.
