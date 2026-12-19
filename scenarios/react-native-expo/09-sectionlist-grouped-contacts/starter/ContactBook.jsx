import { useState } from "react";
import { FlatList, Pressable, SectionList, StyleSheet, Text, View } from "react-native";

const DEFAULT_CONTACTS = [
  { id: "c1", name: "Bob" },
  { id: "c2", name: "Alice" },
  { id: "c3", name: "Daniel" },
  { id: "c4", name: "Aaron" },
  { id: "c5", name: "Carl" },
  { id: "c6", name: "Bella" },
  { id: "c7", name: "Dana" },
];

export default function ContactBook({ contacts = DEFAULT_CONTACTS }) {
  const [sticky, setSticky] = useState(true);
  const [selected, setSelected] = useState(null);

  // TODO 1: build the sections from the flat `contacts` array.
  //         Copy and sort by name, group by first letter (upper case), then map to { title, data }.
  //         Hint: const groups = {}; (groups[letter] ??= []).push(contact);
  //               return Object.keys(groups).sort().map((title) => ({ title, data: groups[title] }));
  //         Wrap it in useMemo(() => ..., [contacts]) and do NOT mutate `contacts`.
  const sections = [];

  return (
    <View style={styles.screen}>
      <Pressable accessibilityRole="button" onPress={() => setSticky((s) => !s)} style={styles.button}>
        <Text>Sticky headers: {sticky ? "on" : "off"}</Text>
      </Pressable>
      {selected && <Text>Selected: {selected}</Text>}

      {/* The starter shows a flat FlatList. TODO 2: replace it with a SectionList. */}
      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable accessibilityRole="button" accessibilityLabel={item.name} onPress={() => setSelected(item.name)}>
            <Text testID="contact-name" style={styles.row}>
              {item.name}
            </Text>
          </Pressable>
        )}
      />

      {/* TODO 3: <SectionList sections={sections} keyExtractor={(item) => item.id}
            renderSectionHeader={({ section }) => <Text testID="section-header" style={styles.header}>{section.title}</Text>}
            renderItem={...same row as above...}
            stickySectionHeadersEnabled={sticky}
            initialNumToRender={30} />
          Hint: SectionList takes `sections` (each { title, data }) instead of `data`. */}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16 },
  button: { padding: 8, marginBottom: 8, backgroundColor: "rgb(230, 230, 230)" },
  header: { fontWeight: "bold", backgroundColor: "rgb(240, 240, 240)", paddingVertical: 4, paddingHorizontal: 8 },
  row: { paddingVertical: 10, paddingHorizontal: 8 },
});
