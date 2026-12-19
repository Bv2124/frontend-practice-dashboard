/**
 * WHAT:  An RTK Query API slice: two query endpoints and one mutation, with a cache and tags.
 * WHY:   Interviewers want to hear that server data is NOT the same as client state. RTK Query
 *        gives caching, deduplication, loading flags and invalidation without hand written thunks.
 * HOW:
 *   1. createApi describes the endpoints once. It generates React hooks for each of them.
 *   2. Every query result is cached under "endpoint + argument".
 *   3. Queries providesTags, mutations invalidatesTags. A matching tag triggers a refetch.
 *   4. store.js registers api.reducer and api.middleware (the middleware runs the cache logic).
 * EDGE CASES: request failure (error shape), unknown id, blank title, the same list used by
 *             several components (one request), re-mounting a component (cache hit).
 */
import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { createPost, fetchPost, fetchPosts } from "./fakeApi";

// STEP 1: a helper that turns any promise into the { data } / { error } shape RTK Query expects.
// With a real backend you would use fetchBaseQuery({ baseUrl }) and skip queryFn entirely.
async function toResult(promise) {
  try {
    return { data: await promise };
  } catch (err) {
    return { error: { message: err.message } };
  }
}

export const api = createApi({
  // The reducer is mounted at state.api. The name must be unique in the store.
  reducerPath: "api",
  baseQuery: fakeBaseQuery(),
  // STEP 2: declare the tag types. Tags are labels stuck on cached data.
  // Analogy: sticky notes on library books so the librarian knows which ones to refresh.
  tagTypes: ["Post"],
  // Unused entries are dropped after 30 seconds (the default is 60).
  keepUnusedDataFor: 30,
  endpoints: (builder) => ({
    // STEP 3: a query endpoint. It auto generates useGetPostsQuery.
    getPosts: builder.query({
      queryFn: () => toResult(fetchPosts()),
      // One tag per post, plus a LIST tag that stands for "the whole collection".
      providesTags: (result) =>
        result
          ? [...result.map(({ id }) => ({ type: "Post", id })), { type: "Post", id: "LIST" }]
          : [{ type: "Post", id: "LIST" }],
    }),

    // A query with an argument. getPost(1) and getPost(2) are two separate cache entries.
    getPost: builder.query({
      queryFn: (id) => toResult(fetchPost(id)),
      providesTags: (result, error, id) => [{ type: "Post", id }],
    }),

    // STEP 4: a mutation. It auto generates useAddPostMutation.
    addPost: builder.mutation({
      queryFn: (title) => toResult(createPost(title)),
      // INTERVIEW TIP: this is the magic line. When the mutation succeeds, every active query
      // that provides { Post, LIST } is refetched. No manual refetch() call anywhere.
      invalidatesTags: [{ type: "Post", id: "LIST" }],
    }),
  }),
});

// COMMON MISTAKE: tag names must match exactly. "Posts" in one place and "Post" in another
// means nothing is ever invalidated, and the list silently goes stale.
export const { useGetPostsQuery, useGetPostQuery, useAddPostMutation } = api;
