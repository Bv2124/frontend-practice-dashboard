# RTK Query fetch with caching

Use **RTK Query** to fetch a list of posts, a single post, and to create a post. The app uses a fake API (timers and an in-memory array) so it works offline. It also counts every "network call" so you can SEE the cache working.

## Files
| File | Your job |
|---|---|
| `fakeApi.js` | Given. Fake async functions and a `useNetworkCalls()` hook |
| `apiSlice.js` | `createApi` with three endpoints and tags |
| `store.js` | Register the API reducer and middleware |
| `App.js` | Given UI. It uses the generated hooks |

## Requirements
1. `getPosts` (query): returns all posts.
2. `getPost` (query, argument `id`): returns one post.
3. `addPost` (mutation, argument `title`): creates a post.
4. **Caching**: hiding and re-showing the posts list must NOT trigger a new network call (the data is cached).
5. **Invalidation**: after `addPost` succeeds, the posts list refreshes by itself (use tags: `providesTags` / `invalidatesTags`). Do not refetch by hand.
6. `store.js` must add the API middleware.
7. Export `useGetPostsQuery`, `useGetPostQuery`, `useAddPostMutation`.

## Expected behaviour
| Action | Network calls counter |
|---|---|
| Open the app (list loads) | `1` |
| Hide the list, show it again | still `1` (served from cache) |
| Click a post (detail loads) | `2` |
| Click the same post again later | still `2` |
| Add a post | `3` (the mutation) then `4` (the list refetch from invalidation) |

Look at the `refreshing` badge: `isLoading` is true only for the first load, `isFetching` is true for every request.
