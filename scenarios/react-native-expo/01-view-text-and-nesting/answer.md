# View, Text and nesting

**`View` is the box and `Text` is the only element that can show words.** Styles are plain JS objects (`StyleSheet.create`), and a `Text` inside a `Text` is how you mix bold, colour or links in one sentence.

## Analogy
`View` is a **picture frame** and `Text` is the **printed card** you slide into it. The frame only holds and arranges things; if you write on the frame itself, the phone has nowhere to draw the letters. Nested `Text` is a highlighter pen used on part of the card: the sentence stays one sentence.

## Key points
- `View` ~ `div`, `Text` ~ `p`/`span`. Raw strings must always be inside a `Text` (on a device a bare string in a `View` crashes with "Text strings must be rendered within a `<Text>` component").
- `Text` children can be strings, numbers and other `Text` elements. A nested `Text` inherits the parent's font, size and colour and overrides only what it sets.
- `View` does **not** pass text styles to its children. Style the `Text`, not the `View`.
- `numberOfLines={n}` truncates with an ellipsis; `ellipsizeMode` picks where (`tail` default).
- Default layout is `flexDirection: "column"`, every `View` is already `display: flex`.
- No units: `fontSize: 16` is density independent pixels, not `16px`.
- Expo: `npx create-expo-app@latest`, then `npx expo start`. **Expo Go** on your phone runs it without Xcode or Android Studio.
- Accessibility: a `Text` is read by VoiceOver / TalkBack for free; a bare `View` is not.

## What to say in the interview
"In React Native there is no DOM. `View` is a layout container, `Text` is the only component that draws text, and I style both with `StyleSheet.create` objects. For mixed formatting inside a sentence I nest a `Text` in a `Text`, which inherits the outer style. Long copy gets `numberOfLines` so it cannot break the layout. Text styles do not cascade through `View`s, so I put them on the `Text` itself."

## Common mistakes
- A bare string or `{name}` directly inside a `View` (web habit).
- Using `<div>`, `<span>`, `<p>` or `<b>` (they do not exist outside the web).
- Putting `color` or `fontSize` on a `View` and expecting the text inside to change.
- Writing `fontSize: "16px"` or `fontWeight: 700` as a number (use `"700"` or `"bold"`).
- Using `<Text>` inside `<View>` inside `<Text>`: only `Text` can nest in `Text`.

## Syntax cheat sheet
```jsx
<View style={styles.card}>
  <Text style={styles.name}>{name}</Text>
  <Text numberOfLines={2}>{bio}</Text>
  <Text>Member since <Text style={styles.bold}>{joined}</Text></Text>
</View>
const styles = StyleSheet.create({ card: { padding: 16 }, name: { fontWeight: "bold" } });
```
Why: `StyleSheet.create` validates the keys and gives one place for all styles.

## Common follow-up questions
- Why does `Text` inside `Text` inherit styles but `View` does not?
- How would you make a line of text tappable? (`onPress` on `Text`, or wrap in `Pressable`)
- What is the difference between `numberOfLines` and `flexShrink`?
- Why is there no CSS cascade in React Native?
