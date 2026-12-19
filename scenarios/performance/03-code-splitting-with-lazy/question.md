# Code splitting with lazy

The app has three tabs: **Home**, **Reports** and **Settings**. Today all three pages are imported at the top of `App.js`, so the user downloads the heavy `Reports` and `Settings` code before they see Home.

Split them into separate chunks that load **only when the tab is opened**.

## Requirements
1. Home stays in the main bundle (it is the first screen).
2. `Reports` (default export) and `Settings` (**named** export) are loaded with `React.lazy`.
3. While a chunk loads, show a fallback (`Loading page...`) inside the tab area, not a blank screen. The tab buttons must stay visible and clickable.
4. A chunk loads once. Going back to a tab that was already opened shows it instantly, with no new fallback.
5. **Preload**: hovering or focusing a tab button starts loading that page's chunk early.
6. Check the console: the line `module: Reports evaluated` must appear only after you first open (or hover) the Reports tab, not on page load.

## Expected behaviour
| Action | Console | UI |
|---|---|---|
| Page load | no `Reports` or `Settings` line | Home shown |
| Click **Reports** | `module: Reports evaluated` | fallback, then chart |
| Click **Home**, then **Reports** | nothing new | chart appears instantly |
| Hover **Settings** | `module: Settings evaluated` | no visible change |

> The code in `Reports.js` and `Settings.js` is given. The demo adds an artificial 600 ms delay so the fallback is visible. In production the delay is just the network.
