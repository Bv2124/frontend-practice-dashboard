# View, Text and nesting

Finish `ProfileCard` in `ProfileCard.jsx`. You are a React web developer, so think `div` -> `View` and `p` / `span` -> `Text`. The tests in `ProfileCard.test.jsx` are given. They run on `react-native-web`, so the code you write is normal React Native.

| Requirement | Result |
|---|---|
| name | shown inside a `Text`, bold |
| role | shown inside a `Text`, grey (`#6b7280`) |
| bio | a `Text` that is cut after **2 lines** (`numberOfLines`) |
| member since | `Member since 2021` where only the year is bold: a **nested** `Text` inside a `Text` |
| text rule | no bare string directly inside a `View`: every word lives in a `Text` |
| layout | the card is a `View` (children stack in a column by default, no CSS needed) |

## What is different from the web

| Web | React Native |
|---|---|
| `<div>` | `<View>` |
| `<p>`, `<span>`, `<h1>` | `<Text>` (the only place words can go) |
| `className` / CSS file | `style={styles.x}` with `StyleSheet.create` |
| `font-weight: bold` | `fontWeight: "bold"` (camelCase, no units: `fontSize: 18`) |
| `<b>` inside `<p>` | a nested `<Text style={{ fontWeight: "bold" }}>` |

Try it on a real phone with Expo: `npx create-expo-app@latest`, `npx expo start`, then scan the QR code with **Expo Go**.

## Syntax you need

```jsx
import { View, Text, StyleSheet } from "react-native";

function Greeting({ name }) {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>Hello, {name}</Text>
      <Text numberOfLines={1}>A long line that ends with an ellipsis if it does not fit...</Text>
      <Text>
        Plain and <Text style={styles.bold}>bold</Text> in one sentence
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { padding: 16 },
  title: { fontSize: 20, fontWeight: "bold" },
  bold: { fontWeight: "bold" },
});
```

## How it is checked

- the name is a bold `Text`
- the role is a grey `Text`
- the bio is limited to 2 lines
- the year is a bold nested `Text` inside the "Member since" `Text`
- no `View` has a bare text node as a direct child
- the card is a column by default
