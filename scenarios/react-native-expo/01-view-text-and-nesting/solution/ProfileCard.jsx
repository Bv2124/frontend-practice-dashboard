import { StyleSheet, Text, View } from "react-native";

/**
 * WHAT:  A profile card built only from View and Text, with a nested Text.
 * WHY:   "What is the React Native equivalent of div and span?" is the first RN question.
 *        It shows you know there is no DOM and that words must live in <Text>.
 * HOW:
 *   1. View is the container (the div). Children stack in a column by default.
 *   2. Every piece of copy is wrapped in its own <Text> with a StyleSheet style.
 *   3. numberOfLines={2} cuts the long bio with an ellipsis.
 *   4. A <Text> inside a <Text> styles just the year (like <b> inside <p>).
 * EDGE CASES: a long bio must not grow the card; text styles do not pass through View.
 *
 * Expo side: run it with `npx create-expo-app@latest`, `npx expo start` and the Expo Go app.
 */
export default function ProfileCard({ name, role, bio, joined }) {
  return (
    // STEP 1: View = div. testID becomes data-testid on web and is used by native UI tests too.
    <View testID="card" style={styles.card}>
      {/* STEP 2: every string goes inside a Text. */}
      {/* COMMON MISTAKE: writing {name} straight inside the View. On a phone that crashes. */}
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.role}>{role}</Text>

      {/* STEP 3: numberOfLines cuts the text after 2 lines and adds "...". */}
      <Text numberOfLines={2} style={styles.bio}>
        {bio}
      </Text>

      {/* STEP 4: nested Text. The inner Text keeps the outer style and only adds bold. */}
      {/* INTERVIEW TIP: nesting is how RN does inline formatting, like <b> inside <p>. */}
      <Text style={styles.meta}>
        Member since <Text style={styles.bold}>{joined}</Text>
      </Text>
    </View>
  );
}

// StyleSheet.create: plain objects, camelCase keys, numbers without units (dp, not px).
// INTERVIEW TIP: there is no cascade. Text styles go on Text, not on the View around it.
const styles = StyleSheet.create({
  card: { padding: 16, backgroundColor: "#ffffff", borderRadius: 12 },
  name: { fontSize: 20, fontWeight: "bold" },
  role: { fontSize: 14, color: "#6b7280", marginBottom: 8 },
  bio: { fontSize: 14, color: "#111827" },
  meta: { fontSize: 12, color: "#374151", marginTop: 8 },
  bold: { fontWeight: "bold" },
});
