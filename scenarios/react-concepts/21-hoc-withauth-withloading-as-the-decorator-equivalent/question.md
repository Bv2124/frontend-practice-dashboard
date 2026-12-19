# HOC (withAuth, withLoading) as the decorator equivalent

A **higher-order component** is a function that takes a component and returns an enhanced component. It is React's version of a **decorator**: it adds behaviour without editing the original.

## Requirements
1. `withLoading(Component)`: if the `isLoading` prop is true, render `Loading...`; otherwise render `Component` with the other props.
2. `withAuth(Component)`: read the user from `AuthContext` (already provided by `App`). If there is no user, render `Please log in`. If there is one, render `Component` with an extra `user` prop.
3. Both HOCs must forward all other props, and set a helpful `displayName` (for example `withAuth(Dashboard)`).
4. Build `const SafeDashboard = withAuth(withLoading(Dashboard))` and use it in `App`.
5. `App` has buttons to log in / out and to toggle `isLoading`.

## Expected behaviour
| Logged in | isLoading | Result |
|---|---|---|
| no | any | `Please log in` |
| yes | true | `Loading...` |
| yes | false | `Dashboard for Ada` with the list of items |

> Bonus: write a generic `compose(...hocs)` helper so you can write `compose(withAuth, withLoading)(Dashboard)`.
