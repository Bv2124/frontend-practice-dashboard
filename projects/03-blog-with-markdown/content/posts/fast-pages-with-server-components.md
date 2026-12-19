---
title: Fast pages with server components
date: 2025-04-18
tags: react, nextjs, performance
summary: Server components read data on the server and send finished HTML, so the browser downloads less JavaScript.
---
A **server component** runs only on the server. It can read a file or a database and send the finished HTML to the browser.

## What you gain

- Less JavaScript in the browser.
- No loading spinner for the first view.
- Secrets such as database passwords never leave the server.

## What you give up

- No `useState` or `useEffect` in a server component.
- No browser events like `onClick`.

Add `"use client"` at the top of a file only for the small interactive parts, such as a search box or a like button.

---

Tip: start with server components and add client components only where you need them.
