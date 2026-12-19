import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { createPost, fetchPost, fetchPosts } from "./fakeApi";

// Small helper: turn a promise into the { data } / { error } shape RTK Query expects.
async function toResult(promise) {
  try {
    return { data: await promise };
  } catch (err) {
    return { error: { message: err.message } };
  }
}

export const api = createApi({
  reducerPath: "api",
  baseQuery: fakeBaseQuery(),
  // TODO: declare the tag types you will use, e.g. tagTypes: ["Post"].
  endpoints: (builder) => ({
    getPosts: builder.query({
      queryFn: () => toResult(fetchPosts()),
      // TODO: providesTags: the list provides { type: "Post", id: "LIST" } and one tag per post.
    }),
    getPost: builder.query({
      queryFn: (id) => toResult(fetchPost(id)),
      // TODO: providesTags: [{ type: "Post", id }]
    }),
    addPost: builder.mutation({
      queryFn: (title) => toResult(createPost(title)),
      // TODO: invalidatesTags: [{ type: "Post", id: "LIST" }] so the list refetches by itself.
    }),
  }),
});

export const { useGetPostsQuery, useGetPostQuery, useAddPostMutation } = api;
