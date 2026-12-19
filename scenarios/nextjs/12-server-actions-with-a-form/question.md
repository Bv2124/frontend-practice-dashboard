# Server Actions with a form

You are building a **guestbook** page in the Next.js App Router. Visitors type a name and a message and press **Sign**. The new entry must appear in the list without writing an API route.

## Tasks
1. Write a **Server Action** `addEntry` that reads `name` and `message` from a form submission.
2. Reject empty values and messages longer than 200 characters, and send the error back to the form.
3. On success, store the entry and make the page show it.
4. Show a **pending state** on the button while the action runs.

## Questions to answer
- Where does this code run: the browser or the server?
- What happens if the user has JavaScript disabled?
- Why is an action a public HTTP endpoint, even though you never wrote a route?
- Which cache function refreshes the list after the write?

Answer out loud, then compare with the answer.
