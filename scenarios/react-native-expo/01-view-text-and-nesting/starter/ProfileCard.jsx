import { StyleSheet, Text, View } from "react-native";

export default function ProfileCard({ name, role, bio, joined }) {
  return (
    <View testID="card" style={styles.card}>
      {/* TODO 1: the name is a bare string inside a View. Wrap it: <Text style={styles.name}>{name}</Text> */}
      {name}

      {/* TODO 2: give the role its grey style: style={styles.role} */}
      <Text>{role}</Text>

      {/* TODO 3: cut the bio after two lines: numberOfLines={2} */}
      <Text style={styles.bio}>{bio}</Text>

      {/* TODO 4: make only the year bold with a NESTED Text:
          Member since <Text style={styles.bold}>{joined}</Text> */}
      <Text style={styles.meta}>Member since {joined}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, backgroundColor: "#ffffff", borderRadius: 12 },
  name: { fontSize: 20, fontWeight: "bold" },
  role: { fontSize: 14, color: "#6b7280", marginBottom: 8 },
  bio: { fontSize: 14, color: "#111827" },
  meta: { fontSize: 12, color: "#374151", marginTop: 8 },
  bold: { fontWeight: "bold" },
});
