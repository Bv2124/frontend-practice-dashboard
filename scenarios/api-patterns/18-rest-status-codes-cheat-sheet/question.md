# REST status codes cheat sheet

You are building a REST API for `/api/todos` and the frontend that uses it. In an interview you are asked:

> "Which HTTP status code would you return in each of these cases, and how should the frontend react?"

| Situation |
|---|
| A todo was created |
| A todo was updated, the body is returned |
| A todo was deleted, nothing to return |
| The JSON body is malformed |
| The title is empty (validation failed) |
| The user is not signed in |
| The user is signed in but may not delete this todo |
| The todo id does not exist |
| Creating a todo with a title that already exists |
| Too many requests from one client |
| The server crashed or the database is down |
| The client already has the latest version of a resource (conditional GET) |

Also explain the **families** (1xx to 5xx), and say which codes a client may **retry**.
