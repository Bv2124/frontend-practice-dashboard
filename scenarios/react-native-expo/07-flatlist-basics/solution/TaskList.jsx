import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

/**
 * WHAT:  A to-do list rendered with FlatList (data, renderItem, keyExtractor, separators).
 * WHY:   "Why FlatList and not map inside a ScrollView?" is one of the first React Native
 *        questions. The key question (index vs id) is the follow up.
 * HOW:
 *   1. Keep the tasks in state so we can reverse them.
 *   2. Give FlatList the array through `data`.
 *   3. renderItem gets { item } and returns one TaskRow.
 *   4. keyExtractor returns a stable string id (item.uid).
 *   5. ItemSeparatorComponent draws a thin line between rows.
 * EDGE CASES: with an index key, a row's own "done" state would stay at the position
 *             when the list is reversed. A stable key moves the state with the task.
 */
const INITIAL_TASKS = [
  { uid: "t1", title: "Buy milk" },
  { uid: "t2", title: "Call mum" },
  { uid: "t3", title: "Fix bug 42" },
  { uid: "t4", title: "Water plants" },
  { uid: "t5", title: "Plan trip" },
];

// One row. It owns a small piece of state, which makes the key matter.
function TaskRow({ title }) {
  const [done, setDone] = useState(false);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Toggle ${title}`}
      onPress={() => setDone((d) => !d)}
      style={styles.row}
    >
      <Text testID="task-title" style={[styles.title, done && styles.titleDone]}>
        {title}
      </Text>
      {done && <Text testID="done-mark">✓</Text>}
    </Pressable>
  );
}

// ItemSeparatorComponent is a COMPONENT. FlatList draws it between rows, not after the last one.
function Separator() {
  return <View testID="separator" style={styles.separator} />;
}

export default function TaskList() {
  // STEP 1: the data lives in state so the Reverse button can change it.
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  return (
    <View style={styles.screen}>
      <Pressable
        accessibilityRole="button"
        onPress={() => setTasks((list) => [...list].reverse())}
        style={styles.button}
      >
        <Text>Reverse order</Text>
      </Pressable>

      {/* STEP 2: FlatList replaces ScrollView + tasks.map(). It is virtualised:
          only rows near the screen are mounted. */}
      <FlatList
        data={tasks}
        // STEP 3: renderItem receives an OBJECT, so destructure { item }.
        // COMMON MISTAKE: renderItem={(item) => ...} gives you the wrapper object, not the task.
        renderItem={({ item }) => <TaskRow title={item.title} />}
        // STEP 4: a stable, unique STRING per row. The key decides which row keeps its state.
        // INTERVIEW TIP: never use the index as key when the list can reorder, filter or insert.
        keyExtractor={(item) => item.uid}
        // STEP 5: a component, not an element. Rendered between rows only.
        ItemSeparatorComponent={Separator}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16 },
  button: { padding: 8, marginBottom: 8, backgroundColor: "rgb(230, 230, 230)" },
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 12 },
  title: { fontSize: 16 },
  titleDone: { textDecorationLine: "line-through" },
  separator: { height: 1, backgroundColor: "rgb(200, 200, 200)" },
});
