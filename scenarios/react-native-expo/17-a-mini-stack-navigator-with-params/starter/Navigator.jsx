import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

// Fill in the TODOs. The tests in Navigator.test.jsx are the spec.
export default function Navigator({ screens, initialRoute }) {
  // TODO 1: the stack is an array of routes: useState([{ name: initialRoute }]). The last one is visible.
  const [stack, setStack] = useState([{ name: initialRoute }]);
  const current = stack[stack.length - 1];

  // TODO 2: navigate pushes a NEW array: setStack((s) => [...s, { name, params }]).
  const navigate = (name, params) => {
    void setStack;
    void name;
    void params;
  };

  // TODO 3: goBack pops but keeps the root: setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)).
  const goBack = () => {};

  const Screen = screens[current.name];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {/* TODO 4: render this Back button ONLY when stack.length > 1 */}
        <Text accessibilityRole="header" style={styles.title}>
          {current.name}
        </Text>
      </View>
      {/* TODO 5: also pass the route: route={current} */}
      <Screen navigation={{ navigate, goBack }} route={{ name: current.name }} />
      <BackButton onPress={goBack} hidden />
    </View>
  );
}

// Tiny helper so the Back button can be reused. Kept hidden in the starter.
function BackButton({ onPress, hidden }) {
  if (hidden) return null;
  return (
    <Pressable accessibilityRole="button" onPress={onPress}>
      <Text>Back</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", padding: 12, borderBottomWidth: 1, borderColor: "#ccc" },
  title: { fontWeight: "bold", marginLeft: 12 },
});
