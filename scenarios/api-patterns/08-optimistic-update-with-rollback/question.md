# Optimistic update with rollback

A favourites list saves each star click to a fake server. The server takes **800 ms** and sometimes fails. Right now the star only changes after the server answers, so the app feels slow.

## Your task
Edit `toggle` in `App.js` to make the update **optimistic**:

1. Flip the star in state **immediately** when clicked.
2. Send `saveFavourite(id, next)` in the background.
3. If the request fails, **roll back** that item to its previous value and show an error message (`role="alert"`).
4. Disable the button of an item while its request is running, and always enable it again (success or failure).
5. A rollback must change **only the failed item**. A different item that the user changed meanwhile must stay as it is.
6. Clear the old error message when a new click starts.

## Try it
- Click the star of "Learn closures": it fills at once, "saving..." shows for 800 ms.
- Click the star of **Item 3**: it fills, then after 800 ms it goes back and the error appears (the server always rejects id 3).
- Tick **Make the server fail**, click any star: same rollback.
- Click item 1, then quickly item 4 while 3 fails: only item 3 rolls back.

## Expected behaviour
| Action | After 0 ms | After 800 ms |
|---|---|---|
| Click star on item 1 (server ok) | filled, "saving..." | still filled, no message |
| Click star on item 3 | filled, "saving..." | empty again, error "Server could not save item 3. Your change was undone." |
| Click star on item 2 (was filled) with server failing | empty | filled again, error shown |
