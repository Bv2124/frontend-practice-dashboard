# Countries list with select filter by capital (REST Countries API, TypeScript)

Build a typed React component that loads a list of countries from a public API and lets the user filter it with a `<select>` of capital cities.

## Public API used
**REST Countries** (free, no API key):
`https://restcountries.com/v3.1/all?fields=name,capital,flags,region`

Each item looks like this (fields you need only):
```json
{
  "name": { "common": "France" },
  "capital": ["Paris"],
  "region": "Europe",
  "flags": { "svg": "https://flagcdn.com/fr.svg", "alt": "The flag of France ..." }
}
```
Note: `capital` is an **array** and can be **missing or empty** for a few territories.

If the request fails (offline, rate limited, blocked by the sandbox), the app must still work using a small embedded `FALLBACK` array of about 8 countries, and tell the user that offline data is shown.

## Requirements
1. Define TypeScript types for the API response (`Country`) and use them everywhere. No `any`.
2. On mount fetch the countries. While loading show "Loading countries...". Abort the request on unmount.
3. Treat a non-2xx response as an error (`response.ok`), then fall back to `FALLBACK` and show a notice.
4. A `<select>` labelled "Capital" with a first option "All capitals" followed by every unique capital, **sorted alphabetically**.
5. Choosing a capital shows only the countries that have that capital. "All capitals" shows everyone.
6. Show a result count ("Showing 3 of 250 countries"). Each row shows the flag image, the name, the capital(s) and the region. Countries without a capital show "No capital".
7. The capital list and the filtered list are **derived** from state, not stored.
8. The solution must pass `tsc --noEmit` in strict mode.

## Expected behaviour
| Action | Result |
|---|---|
| Open the app | "Loading countries...", then the list |
| API fails | notice "Could not load live data, showing offline sample", 8 countries |
| Select "Paris" | only France is listed, "Showing 1 of N countries" |
| Select "All capitals" | all countries again |

## Acceptance checklist
- [ ] Types for the response and state, strict mode clean
- [ ] Loading state, error handling with `response.ok`, abort on cleanup
- [ ] Fallback data keeps the UI usable
- [ ] Capitals sorted, unique, and derived
- [ ] Missing capitals handled
