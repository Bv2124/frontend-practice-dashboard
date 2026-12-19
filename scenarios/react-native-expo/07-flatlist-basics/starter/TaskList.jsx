import { useState } from "react";
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

// Starter: the list works, but it uses ScrollView + map. Swap it for a FlatList.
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

// TODO 3: ItemSeparatorComponent expects a COMPONENT. Return a thin line:
//         <View testID="separator" style={styles.separator} />
function Separator() {
  return null;
}

export default function TaskList() {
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

      {/* TODO 1: replace this ScrollView + map with a FlatList:
          <FlatList data={tasks} renderItem={({ item }) => <TaskRow title={item.title} />} ... />
          Hint: renderItem gets an OBJECT, so destructure { item }. */}
      <ScrollView>
        {tasks.map((task, index) => (
          // TODO 2: the key is the index here. With FlatList use keyExtractor={(item) => item.uid}.
          //         Hint: the index key makes a row's "done" state stay at its position when reversed.
          <TaskRow key={index} title={task.title} />
        ))}
      </ScrollView>

      {/* TODO 4: ItemSeparatorComponent={Separator} goes on the FlatList (between rows only). */}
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
