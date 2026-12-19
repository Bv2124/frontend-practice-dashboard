import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

/**
 * WHAT:  An Avatar (Image with a fallback) and a horizontally scrolling Gallery (ScrollView).
 * WHY:   Interviewers check that you know a network Image needs a size, that accessibility
 *        labels replace alt text, and that a View never scrolls.
 * HOW:
 *   1. Avatar: with a uri render <Image source={{ uri }}> with width, height and resizeMode.
 *   2. Avatar: without a uri render the initials inside a View + Text.
 *   3. Gallery: wrap the people in <ScrollView horizontal>.
 *   4. Each person is a View with an Avatar and the name.
 * EDGE CASES: no uri; very long names should not break the row (they live in a fixed width View).
 *
 * Expo side: for a bundled picture use source={require("./assets/a.png")}. For caching and
 * placeholders install expo-image with `npx expo install expo-image`.
 */
const SIZE = 48;

export function Avatar({ name, uri }) {
  // STEP 1: no uri -> no Image. Show the initials in a round View.
  if (!uri) {
    const initials = name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    return (
      <View style={[styles.avatar, styles.fallback]}>
        <Text style={styles.initials}>{initials}</Text>
      </View>
    );
  }

  // STEP 2: network image. source is an OBJECT with uri, and the size is required.
  // COMMON MISTAKE: forgetting width and height on a network Image: it renders 0 x 0.
  // INTERVIEW TIP: accessibilityLabel is the alt text of React Native.
  return (
    <Image
      source={{ uri }}
      style={styles.avatar}
      resizeMode="cover"
      accessibilityLabel={`${name}'s avatar`}
    />
  );
}

export default function Gallery({ people = [] }) {
  // STEP 3: a View never scrolls. ScrollView does. `horizontal` flips the direction to row.
  // COMMON MISTAKE: use ScrollView for long lists. It renders every child; use FlatList there.
  return (
    <ScrollView
      testID="gallery"
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {/* STEP 4: the children are just normal elements. Remember the key. */}
      {people.map((person) => (
        <View key={person.id} style={styles.person}>
          <Avatar name={person.name} uri={person.uri} />
          <Text style={styles.name}>{person.name}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  avatar: { width: SIZE, height: SIZE, borderRadius: SIZE / 2 },
  fallback: { backgroundColor: "#6366f1", alignItems: "center", justifyContent: "center" },
  initials: { color: "#ffffff", fontWeight: "bold" },
  content: { padding: 16, gap: 16 },
  person: { alignItems: "center", width: 80 },
  name: { marginTop: 4, fontSize: 12, textAlign: "center" },
});
