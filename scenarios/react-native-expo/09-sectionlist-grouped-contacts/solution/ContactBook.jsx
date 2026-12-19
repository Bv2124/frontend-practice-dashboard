import { useMemo, useState } from "react";
import { Pressable, SectionList, StyleSheet, Text, View } from "react-native";

/**
 * WHAT:  A phone book grouped by the first letter, built with SectionList.
 * WHY:   SectionList is the answer to "how do you render grouped data in React Native?".
 *        Interviewers also ask about sticky headers and why the keys must be unique.
 * HOW:
 *   1. Turn the flat contacts array into sections: [{ title: "A", data: [...] }, ...].
 *   2. Do it once with useMemo (grouping is plain JavaScript, not a RN feature).
 *   3. renderSectionHeader draws the letter, renderItem draws a contact.
 *   4. keyExtractor returns the id (unique across ALL sections).
 *   5. stickySectionHeadersEnabled is driven by a piece of state.
 * EDGE CASES: names are copied before sorting (never mutate props); lower case first letters
 *             are grouped with upper case ones.
 */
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

  // STEP 1: group by first letter. COMMON MISTAKE: contacts.sort() mutates the prop, copy first.
  // STEP 2: useMemo so a new `sections` array is only built when `contacts` changes.
  const sections = useMemo(() => {
    const groups = {};
    const sorted = [...contacts].sort((a, b) => a.name.localeCompare(b.name));
    for (const contact of sorted) {
      const letter = contact.name[0].toUpperCase();
      (groups[letter] ??= []).push(contact);
    }
    return Object.keys(groups)
      .sort()
      .map((title) => ({ title, data: groups[title] }));
  }, [contacts]);

  return (
    <View style={styles.screen}>
      <Pressable accessibilityRole="button" onPress={() => setSticky((s) => !s)} style={styles.button}>
        <Text>Sticky headers: {sticky ? "on" : "off"}</Text>
      </Pressable>
      {selected && <Text>Selected: {selected}</Text>}

      <SectionList
        // INTERVIEW TIP: `sections` replaces `data`. Each section is { title, data }.
        sections={sections}
        // STEP 4: must be unique across the whole list, so use the id, never the index.
        keyExtractor={(item) => item.id}
        // STEP 3: `section` is the object from the sections array (so extra fields reach you).
        renderSectionHeader={({ section }) => (
          <Text testID="section-header" style={styles.header}>
            {section.title}
          </Text>
        )}
        renderItem={({ item }) => (
          <Pressable accessibilityRole="button" accessibilityLabel={item.name} onPress={() => setSelected(item.name)}>
            <Text testID="contact-name" style={styles.row}>
              {item.name}
            </Text>
          </Pressable>
        )}
        // STEP 5: pinned headers. Default is true on iOS and false on Android, so set it explicitly.
        stickySectionHeadersEnabled={sticky}
        // Headers and footers count as cells; the jsdom default (~10) would cut the list off.
        initialNumToRender={30}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16 },
  button: { padding: 8, marginBottom: 8, backgroundColor: "rgb(230, 230, 230)" },
  header: { fontWeight: "bold", backgroundColor: "rgb(240, 240, 240)", paddingVertical: 4, paddingHorizontal: 8 },
  row: { paddingVertical: 10, paddingHorizontal: 8 },
});
