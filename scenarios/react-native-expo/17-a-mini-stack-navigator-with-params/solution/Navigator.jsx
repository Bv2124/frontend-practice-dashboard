import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

/**
 * WHAT:  A tiny stack navigator: a stack of { name, params } routes, a header with a Back
 *        button, and screens that get `navigation` and `route` props.
 * WHY:   It is the idea behind React Navigation / Expo Router. Interviewers ask how a
 *        navigator really works and how params reach the next screen.
 * HOW:
 *   1. `stack` state, last item = the visible route.
 *   2. navigate pushes { name, params }; goBack pops but never removes the root.
 *   3. Render screens[current.name] with navigation + route props.
 *   4. Header: title is the route name, Back only when the stack is longer than one.
 * EDGE CASES: goBack on the first screen, no mutation of the stack, params may be undefined.
 */
export default function Navigator({ screens, initialRoute }) {
  // STEP 1: the stack. Analogy: a pile of papers, you only read the top one.
  const [stack, setStack] = useState([{ name: initialRoute }]);
  const current = stack[stack.length - 1];

  // STEP 2: push. COMMON MISTAKE: stack.push(...) mutates state, React will not re-render.
  const navigate = (name, params) => setStack((s) => [...s, { name, params }]);

  // STEP 3: pop, but keep the root screen. An empty stack would leave nothing to render.
  // INTERVIEW TIP: the functional form (s => ...) is safe when several navigations happen fast.
  const goBack = () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));

  // STEP 4: components are plain values, so pick the screen by name.
  const Screen = screens[current.name];
  const canGoBack = stack.length > 1;

  return (
    <View style={styles.container}>
      {/* STEP 5: header. Back exists only when there is something to go back to. */}
      <View style={styles.header}>
        {canGoBack ? (
          <Pressable accessibilityRole="button" onPress={goBack}>
            <Text>Back</Text>
          </Pressable>
        ) : null}
        <Text accessibilityRole="header" style={styles.title}>
          {current.name}
        </Text>
      </View>

      {/* STEP 6: the screen gets the same props React Navigation gives: navigation + route.
          INTERVIEW TIP: params should be small, serialisable data (an id), not functions. */}
      <Screen navigation={{ navigate, goBack }} route={current} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", padding: 12, borderBottomWidth: 1, borderColor: "#ccc" },
  title: { fontWeight: "bold", marginLeft: 12 },
});
