# Internationalisation

Your product (a travel booking site built with Next.js and React) currently ships in English only. The business wants to launch in Germany, France, Japan, Brazil and Saudi Arabia within six months, with more markets later. Prices, dates and times appear everywhere, and some marketing copy and legal text differ by country.

## Task
Design the i18n and l10n approach for the frontend.

1. Explain the difference between **i18n** and **l10n** and what you must change in the code base.
2. Choose a **library and architecture**: message catalogues, ICU message syntax (plurals, select, gender), namespaces, lazy loading, SSR, and how the **locale is detected and routed** (URL prefix, cookie, `Accept-Language`).
3. Handle **formatting**: dates, times, time zones, numbers, currency, units, lists, relative time, sorting and search (`Intl`).
4. Handle **layout**: text expansion, **RTL** languages with CSS logical properties, fonts and scripts, vertical or CJK text.
5. Handle **content**: translation workflow, keys, context for translators, pseudo-localisation, fallbacks, missing keys.
6. Cover **SEO** (hreflang, localised URLs), **accessibility** (`lang`) and **testing**.
7. List common pitfalls.

## What a strong answer covers
- A concrete setup, not just "use a library".
- Knowledge of plural rules, ICU and `Intl`.
- RTL and text expansion handled by design, not patched.
- A workable translation pipeline for a team.
