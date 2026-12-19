import { StyleSheet, Text, useWindowDimensions, View } from "react-native";

/**
 * WHAT:  A product grid with one column on narrow windows and two on wide ones.
 * WHY:   "How do you make a React Native layout responsive?" Interviewers expect
 *        useWindowDimensions, and the difference to Dimensions.get (live vs snapshot).
 * HOW:
 *   1. Call useWindowDimensions() to get the live width.
 *   2. Derive the column count from a named breakpoint (no state, no effect).
 *   3. Render the cards in a wrapping row; the card width depends on the columns.
 *   4. Show the width and the columns so the behaviour is visible.
 * EDGE CASES: exactly 600 counts as wide; the layout follows size changes on every render.
 */
const BREAKPOINT = 600;

const PRODUCTS = [
  { id: "p1", name: "Backpack" },
  { id: "p2", name: "Water bottle" },
  { id: "p3", name: "Headphones" },
  { id: "p4", name: "Notebook" },
];

export default function ProductGrid() {
  // STEP 1: the live window size. The hook re-renders us on rotate, split screen, web resize.
  // COMMON MISTAKE: Dimensions.get("window") read once is a snapshot and never updates.
  const { width } = useWindowDimensions();

  // STEP 2: derive, do not store. `width` already triggers the re-render.
  // INTERVIEW TIP: use a named breakpoint, never device widths like 375 or 414.
  const columns = width >= BREAKPOINT ? 2 : 1;
  const cardWidth = columns === 1 ? "100%" : "50%";

  return (
    <View>
      {/* STEP 4: make the state of the layout visible. */}
      <Text>Width: {width}px</Text>
      <Text>Columns: {columns}</Text>

      {/* STEP 3: a wrapping row. 50% wide cards make two columns, 100% make one. */}
      <View testID="grid" style={styles.grid}>
        {PRODUCTS.map((product) => (
          <View key={product.id} testID="card" style={[styles.card, { width: cardWidth }]}>
            <Text>{product.name}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap" },
  card: { padding: 12 },
});
