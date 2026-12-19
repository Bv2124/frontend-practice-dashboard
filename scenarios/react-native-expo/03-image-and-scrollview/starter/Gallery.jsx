import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export function Avatar({ name, uri }) {
  // TODO 1: when there is no uri, do NOT render an Image. Return a round View with the initials instead:
  //         <View style={[styles.avatar, styles.fallback]}><Text style={styles.initials}>AL</Text></View>
  //         (initials = first letter of each word, e.g. "Ada Lovelace" -> "AL")

  return (
    // TODO 2: the Image needs: style={styles.avatar} (it has the 48 x 48 size and the round border),
    //         resizeMode="cover" and accessibilityLabel={`${name}'s avatar`}
    <Image source={{ uri }} />
  );
}

export default function Gallery({ people = [] }) {
  // TODO 3: a View does not scroll. Replace this View with <ScrollView testID="gallery" horizontal ...>
  //         and pass contentContainerStyle={styles.content}.
  return (
    <View testID="gallery">
      {people.map((person) => (
        <View key={person.id} style={styles.person}>
          <Avatar name={person.name} uri={person.uri} />
          <Text style={styles.name}>{person.name}</Text>
        </View>
      ))}
    </View>
  );
}

const SIZE = 48;

const styles = StyleSheet.create({
  avatar: { width: SIZE, height: SIZE, borderRadius: SIZE / 2 },
  fallback: { backgroundColor: "#6366f1", alignItems: "center", justifyContent: "center" },
  initials: { color: "#ffffff", fontWeight: "bold" },
  content: { padding: 16, gap: 16 },
  person: { alignItems: "center", width: 80 },
  name: { marginTop: 4, fontSize: 12, textAlign: "center" },
});
