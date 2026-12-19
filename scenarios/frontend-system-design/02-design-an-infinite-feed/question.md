# Design an infinite feed

Design the **home feed of a social app**: a vertical list of posts (text, images, short videos) that keeps loading as the user scrolls, similar to a timeline. Users can like a post and open its detail page, then come back.

You have about 45 minutes.

## Requirements

**Functional**
- Initial page of posts loads fast; more load automatically as the user nears the end.
- Likes update instantly and survive a failure with rollback.
- New posts can arrive while the user is reading, without jumping the layout.
- Going to a post and pressing Back returns to the same scroll position.
- Loading skeletons, empty state, error with retry, and an end-of-feed state.

**Non-functional**
- Smooth 60 fps scrolling on a mid-range phone, even after 1000+ posts.
- Memory must stay bounded in a long session.
- Cumulative Layout Shift near zero (images must not push content).
- Accessible: keyboard, screen reader, reduced motion.

## What to cover

1. Pagination strategy and API contract.
2. Component tree and state ownership (server state versus UI state).
3. Loading trigger and the virtualisation approach.
4. Optimistic updates, new-post handling, scroll restoration.
5. Media performance (lazy images, video autoplay rules).
6. Failure modes and accessibility.
7. Trade-offs.

## Example scenarios

| Situation | Expected behaviour |
|---|---|
| User scrolls to 80 percent of the loaded list | Next page is requested before they hit the bottom |
| Two fast scroll events at the end | Only one request is in flight |
| Network fails while loading page 4 | Existing posts stay, a "Retry" row appears at the bottom |
| 5 new posts are published while the user is on post 30 | A "5 new posts" button appears, the viewport does not move |
| User opens post 42 and presses Back | Feed is at post 42 again with the same offset |
