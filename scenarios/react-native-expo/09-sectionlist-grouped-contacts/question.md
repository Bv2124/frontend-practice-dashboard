# SectionList: grouped contacts

`ContactBook` in `ContactBook.jsx` receives a flat `contacts` array (`{ id, name }`). Show it as a phone book **grouped by the first letter** with a `SectionList`. The tests in `ContactBook.test.jsx` are given.

| Requirement | Detail |
|---|---|
| sections | one section per first letter, sorted A to Z, each `{ title, data }`; names sorted inside a section |
| `renderSectionHeader` | the letter, with `testID="section-header"` |
| `renderItem` | the name, with `testID="contact-name"`, in a `Pressable` named after the contact |
| `keyExtractor` | `item.id` |
| `stickySectionHeadersEnabled` | driven by state, starts `true`; a button toggles `Sticky headers: on` / `Sticky headers: off` |
| selection | pressing a contact shows `Selected: <name>` above the list |

Default data: Bob, Alice, Daniel, Aaron, Carl, Bella, Dana (7 contacts, 4 letters).

## Syntax you need

```jsx
import { SectionList, Text } from "react-native";

const sections = [
  { title: "A", data: [{ id: "1", name: "Aaron" }, { id: "2", name: "Alice" }] },
  { title: "B", data: [{ id: "3", name: "Bob" }] },
];

<SectionList
  sections={sections}                                         // instead of `data`
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <Text>{item.name}</Text>}
  renderSectionHeader={({ section }) => <Text>{section.title}</Text>}
  stickySectionHeadersEnabled                                 // pinned headers
/>
```

`initialNumToRender` counts headers and footers as cells too. In jsdom the default ~10 would cut the list off, so the starter already sets `initialNumToRender={30}`. On a device you rarely need it.

**Expo:** same component from `react-native`, nothing to install. On iOS section headers are sticky by default; on Android you must opt in with `stickySectionHeadersEnabled`.

## How it is checked

- headers are `A B C D` in that order
- names appear sorted, grouped under the right letter
- `SectionList` receives `sections` with `{ title, data }` shapes and a `keyExtractor` that returns the id (the test wraps the real SectionList to read its props)
- the sticky prop is `true`, then `false` after pressing the toggle
- pressing a contact shows `Selected: <name>`
