# SectionList: grouped contacts

**`SectionList` is a `FlatList` for grouped data: `sections` is an array of `{ title, data }`, and you render a header per section plus a row per item.** It is virtualised like FlatList, and it can pin the current section header to the top (sticky).

## Analogy
A **dictionary**. Words (items) are grouped under a letter heading (section). As you scroll through the "B" words, the big "B" stays at the top of the page so you always know where you are. That pinned heading is `stickySectionHeadersEnabled`.

## Key points
- Shape: `sections={[{ title: "A", data: [...] }, ...]}`. Extra fields on a section (`color`, `key`) are allowed and reach `renderSectionHeader({ section })`.
- `renderItem({ item, index, section })`, `renderSectionHeader({ section })`, optional `renderSectionFooter`, `SectionSeparatorComponent`, `ItemSeparatorComponent`.
- `keyExtractor(item, index)` must be unique across the whole list, not just within a section.
- Group and sort **outside** render, e.g. in `useMemo`, so a new `sections` array is not rebuilt on every keystroke.
- `stickySectionHeadersEnabled`: default `true` on iOS, `false` on Android. Set it explicitly for the same behaviour on both.
- `initialNumToRender` counts headers and footers as cells. In the vitest + jsdom runner the default (~10) cuts the list short, so the starter sets it.
- `scrollToLocation({ sectionIndex, itemIndex })` lets you build an A-Z side index.
- Expo Go runs this as is; no extra package.

## What to say in the interview
"For grouped data I use SectionList: I derive `sections` from my flat array once with `useMemo`, a `renderSectionHeader` for the letter and a `renderItem` for the row, with a `keyExtractor` that returns the item id. I turn on `stickySectionHeadersEnabled` explicitly because its default differs between iOS and Android. If I only need a few header rows, a FlatList is enough; for real groups SectionList gives me sticky headers and `scrollToLocation` for free."

## Common mistakes
- Passing `data` instead of `sections` (the list stays empty).
- Forgetting the `data` key inside a section (`items`, `rows`...).
- A `keyExtractor` that returns the index: not unique across sections.
- Sorting or grouping inside `renderItem` or in the component body without `useMemo`.
- Mutating the incoming array with `.sort()` (copy first: `[...contacts].sort(...)`).
- Assuming headers are sticky on Android by default.

## Syntax cheat sheet
```jsx
const sections = useMemo(() => {
  const groups = {};
  for (const c of [...contacts].sort((a, b) => a.name.localeCompare(b.name))) {
    (groups[c.name[0].toUpperCase()] ??= []).push(c);
  }
  return Object.keys(groups).sort().map((title) => ({ title, data: groups[title] }));
}, [contacts]);

<SectionList
  sections={sections}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <Row item={item} />}
  renderSectionHeader={({ section }) => <Text>{section.title}</Text>}
  stickySectionHeadersEnabled
/>
```
Why: the grouping is plain JavaScript; SectionList only needs the final shape.

## Common follow-up questions
- When is a FlatList with a mixed header row type better than a SectionList?
- How would you filter the book with a search box without losing the grouping?
- How do you build a quick-jump A-Z index?
- Why does SectionList feel slow with thousands of rows, and what are the alternatives (FlashList)?
