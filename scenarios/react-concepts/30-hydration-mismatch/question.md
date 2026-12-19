# Hydration mismatch

You server render a React page and the browser console shows:

> `Hydration failed because the server rendered HTML didn't match the client.`
> `Warning: Text content did not match. Server: "10:41:07" Client: "10:41:08"`

## Questions
1. What is hydration, and what exactly must match?
2. List the most common causes of a mismatch.
3. Show a component that causes it and fix it in at least two different ways.
4. What are the consequences for users and for performance?
5. When is `suppressHydrationWarning` the right tool?

```jsx
function Clock() {
  return <p>Now: {new Date().toLocaleTimeString()}</p>;
}

function Greeting() {
  const name = localStorage.getItem("name") ?? "guest"; // also breaks SSR
  return <h1>Hello {name}</h1>;
}
```

> Explain it as you would to an interviewer: what happens on the server, what happens in the browser, and why the two disagree.
