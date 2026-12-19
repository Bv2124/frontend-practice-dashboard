# Internationalisation

**Internationalisation (i18n) is designing the code so it can adapt to any language and region without code changes, and localisation (l10n) is supplying the translations and regional adaptations for a specific market.** The code must never assume English word order, plural rules, left-to-right layout, date formats or currency.

## Analogy
A **power adapter system**. i18n is building the device with a universal socket and a replaceable plug (the code is locale-agnostic). l10n is choosing the right plug for each country (German strings, euro formatting). If you hard-wired the English plug into the casing, every new country means opening the device.

## Architecture

```mermaid
flowchart TD
  A["Request"] --> B["Detect locale: URL prefix, cookie, Accept-Language"]
  B --> C["Negotiate against supported locales, fall back to default"]
  C --> D["Load messages for the locale and route namespace"]
  D --> E["Render on server with lang and dir set"]
  E --> F["Hydrate with the same messages"]
  F --> G["Switch locale: navigate to new prefix, remember in cookie"]
```

**Library choice**

| Option | Notes |
|---|---|
| `next-intl` | App Router friendly, server components, ICU messages, typed keys |
| `react-i18next` / `i18next` | Mature, plugins, namespaces, lazy loading, large ecosystem |
| `FormatJS` / `react-intl` | ICU message syntax, strong `Intl` integration, extraction tooling |
| Lingui | Compile-time extraction, small runtime |
| DIY with `Intl` | Fine for tiny apps, painful at scale |

Pick one based on framework support and ICU support. The important design choices are the same for all.

**Locale routing:** use a URL prefix or domain (`/de/`, `/fr/`, `/ja/`, `example.de`). It is cacheable, shareable and indexable by search engines. Detect the first-visit locale from `Accept-Language` in middleware, redirect once, then remember the choice in a cookie. Never rely on IP geolocation alone: a German user in Japan still wants German. Always offer a visible language switcher.

**Messages:** JSON catalogues per locale and per namespace (`common`, `search`, `checkout`), loaded per route so the Japanese bundle does not carry every string in the product. Load server-side and pass to the client provider, or import dynamically (`import(`./messages/${locale}.json`)`), so only the active locale is shipped.

```json
// en.json
{
  "cart.title": "Your cart",
  "cart.items": "{count, plural, =0 {Your cart is empty} one {# item} other {# items}}",
  "booking.greeting": "Hi {name}, your trip to {city} starts on {date, date, long}.",
  "host.invited": "{gender, select, female {She invited you} male {He invited you} other {They invited you}}"
}
```

```tsx
const t = useTranslations();
<h1>{t("cart.title")}</h1>
<p>{t("cart.items", { count: cart.length })}</p>
```

## Messages: rules that prevent bugs
- **Whole sentences as keys with placeholders.** Never concatenate (`"Hello " + name + ", you have " + n + " messages"`): word order differs across languages. Use `{name}` and `{count}` placeholders inside one message.
- **Plurals via ICU.** English has two forms (one, other), but Russian and Polish have several (one, few, many, other), Arabic has six (zero, one, two, few, many, other), Japanese has one. Never write `n === 1 ? "item" : "items"`.
- **Select** for gender and variants, and rich text via tags in the message (`"Read our <link>terms</link>"`) so translators can reorder the link.
- **Key naming:** by feature and meaning (`checkout.payButton`), not by English text or location. Give translators context: a description, character limits, screenshots.
- **Do not reuse a string** where context differs. "Save" (a file) and "Save" (money saved) translate differently.
- **Fallbacks:** `fr-CA` falls back to `fr`, then to `en`. Missing keys log an error in dev and CI but never show raw keys to users in production.
- **No text in images** and no text in code constants. Even `alt` text, `aria-label`, `title`, placeholders and error messages must be translated.

## Formatting with `Intl`

```ts
const locale = "de-DE";
new Intl.NumberFormat(locale, { style: "currency", currency: "EUR" }).format(1234.5);
// "1.234,50 €"
new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "Europe/Berlin" }).format(date);
// "5. März 2026"
new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(-1, "day"); // "gestern"
new Intl.ListFormat("fr", { type: "conjunction" }).format(["a", "b", "c"]); // "a, b et c"
["ä", "z", "a"].sort(new Intl.Collator("de").compare); // locale aware sorting
```

| Concern | Guidance |
|---|---|
| Dates | Store and transmit **UTC ISO 8601** timestamps. Format at the edge with the user's locale and **time zone** (`Intl.DateTimeFormat().resolvedOptions().timeZone`). Be careful with server versus client time zones to avoid hydration mismatches: pass the time zone explicitly |
| Calendar | Some locales use other calendars (Buddhist in Thailand, Islamic in Saudi Arabia, Japanese eras). `Intl` handles this via `-u-ca-` |
| Numbers | Decimal and grouping separators differ (`1,234.5` vs `1.234,5` vs `1 234,5`), and some locales use different numerals. Do not parse formatted strings, keep numbers as numbers |
| Currency | The **currency is data from the product** (what the price is in), the **locale controls the formatting**. Do not assume locale implies currency. Store prices as integer minor units. Never convert by multiplying in the UI without a server rate |
| Units | `Intl.NumberFormat` with `style: "unit"` (km, kilometer-per-hour, celsius) and regional preferences (miles vs km) |
| Sorting and search | `Intl.Collator` for sort, with `sensitivity: "base"` for accent-insensitive search. Do not use `toUpperCase` comparisons for Turkish (`i` and `I`), use `toLocaleUpperCase(locale)` |
| Names and addresses | Do not assume first name, last name. Use one "full name" field or flexible parts, and address formats per country (postal code optional, order varies). Phone numbers: `libphonenumber` |
| Text segmentation | `Intl.Segmenter` for character and word counting (emoji, CJK) |

## Layout and design
- **Text expansion:** German and Finnish can be 30 to 40 percent longer than English, and short English labels in Chinese or Japanese may be narrower. Avoid fixed width buttons, allow wrapping, test with pseudo-locales.
- **RTL (Arabic, Hebrew, Persian, Urdu):** set `<html lang="ar" dir="rtl">`. Use **CSS logical properties**: `margin-inline-start`, `padding-inline`, `inset-inline-end`, `text-align: start`, `border-start-start-radius` instead of left and right. Flexbox and Grid follow `dir` automatically. Mirror directional icons (arrows, back chevrons, progress) but **not** logos, media controls, or numbers and phone numbers. Use `dir="auto"` or `<bdi>` for user generated text of unknown direction. Test every screen in RTL.
- **Fonts:** include fonts covering the needed scripts (Noto Sans JP, Noto Naskh Arabic), subset them, and use `font-display: swap`. CJK line breaking and no italic synthesis. `line-height` and font size may need tuning per script.
- **Content that is not just text:** images with culture specific content, colours with different meanings, examples, humour, legal text, VAT display, payment methods, and address and phone fields differ per market.
- **Avoid hardcoded assumptions:** week starts on Monday or Sunday or Saturday, 12 or 24 hour clock, first-name-first ordering.

## Workflow
1. Developers add keys to the **source locale** (English) only.
2. A CI step **extracts and validates** messages (`formatjs extract`, i18next-parser): fails on missing placeholders, unused keys, and untranslated keys beyond a threshold.
3. A **translation management system** (Crowdin, Lokalise, Phrase) syncs the catalogue, translators work with context and glossary, and a PR with updated files returns automatically.
4. **Pseudo-localisation** (`[Ĥéľľö wöŕľð !!!]`, with expanded length and accents) catches hardcoded strings, truncation and encoding bugs before real translations exist.
5. Typed keys (TypeScript) catch typos and missing keys at compile time.
6. Review translations in context via screenshots or a staging environment per locale. Machine translation is a draft, not a final.

## SEO and accessibility
- Separate crawlable URLs per language, a self-referencing canonical, and `<link rel="alternate" hreflang="de" href="...">` for each version plus `x-default`. Localised `<title>`, meta description, structured data and `sitemap.xml` entries.
- `lang` on `<html>` (screen readers choose pronunciation by it) and on inline foreign phrases.
- Language switcher links use `hreflang` and the language's own name ("Deutsch", "日本語"), not flags (flags are countries, not languages).

## Testing
- Unit tests for formatters and message rendering with several locales.
- Visual or e2e tests in a long language (German), an RTL language (Arabic) and a CJK language (Japanese).
- Lint for hardcoded strings (`eslint-plugin-i18next`, `formatjs/no-literal-string-in-jsx`).
- Check time zone and locale in tests explicitly (`TZ=UTC`, pass the locale) so results do not depend on the machine.

## Key points
- i18n is architecture, l10n is content. Do the first early, it is cheap then and very expensive later.
- ICU messages handle plurals, gender and ordering. Never concatenate.
- Use `Intl` for dates, numbers, currencies, lists and sorting. Store UTC and minor units.
- Locale in the URL is cacheable and SEO friendly. Persist the choice, never trap users in a geo-guessed locale.
- Logical CSS properties make RTL nearly free.
- Automate extraction, validation and translation sync, and pseudo-localise.

## What to say in the interview
"First I separate i18n from l10n. For i18n I pick a library with ICU message support, like next-intl or react-i18next with FormatJS, put the locale in the URL prefix, and negotiate it from the path, then a cookie, then Accept-Language, with a visible language switcher. Messages live in per-locale, per-namespace JSON files loaded on the server or dynamically, so a user downloads only their language. Every string is a full ICU message with placeholders, so plurals and word order are the translators' job and not hardcoded in components. Dates, numbers and currencies go through `Intl` with explicit locale and time zone, prices are stored in minor units with their own currency, and sorting uses `Intl.Collator`. For layout I use CSS logical properties so RTL works, allow for 40 percent text expansion, and load script-appropriate fonts. Operationally, CI extracts and validates keys, a TMS syncs translations, pseudo-localisation catches hardcoded strings, and for SEO I use localised URLs with hreflang and `lang` on the html element."

## Common mistakes
- Concatenating strings or building plurals with `if (n === 1)`.
- Hardcoded `en-US` date and number formats, or `toFixed(2)` with a `$` sign.
- Using `left` and `right` in CSS, then bolting RTL on at the end.
- Fixed-width buttons and labels that break in German.
- Using flags to represent languages, or geo IP to force a locale.
- Translating strings but not `alt`, `aria-label`, errors, emails, PDFs, or validation messages.
- Server and client using different time zones or locales, causing hydration mismatches.
- Shipping every language in one bundle.
- Assuming every name has a first and last name, or that a postal code exists.
- Treating machine translation as final without review.

## Common follow-up questions
- How do you handle plurals in Arabic or Polish? (ICU plural categories such as one, few, many, other, supplied per locale by CLDR rules; translators write each form)
- How would you support right-to-left languages in CSS? (`dir="rtl"`, logical properties, mirror directional icons only, `dir="auto"` for user text, test each screen)
- How do you load translations without bloating the bundle? (per-locale and per-namespace files, load on the server or with dynamic import, cache by content hash)
- How do you keep translations in sync as developers add strings? (extraction in CI, a TMS, typed keys, fail on missing placeholders, fallback to the default locale)
