import { Dimensions, StyleSheet, Text, useWindowDimensions, View } from "react-native";

const BREAKPOINT = 600;

const PRODUCTS = [
  { id: "p1", name: "Backpack" },
  { id: "p2", name: "Water bottle" },
  { id: "p3", name: "Headphones" },
  { id: "p4", name: "Notebook" },
];

// BUG: this is read ONCE when the file loads. It is a snapshot and never updates.
const snapshotWidth = Dimensions.get("window").width;

export default function ProductGrid() {
  // TODO 1: call the hook instead: const { width } = useWindowDimensions();
  //         Then delete `snapshotWidth` and the `Dimensions` import.
  const width = snapshotWidth;

  // TODO 2: one column below BREAKPOINT, two from BREAKPOINT up (600 counts as wide).
  //         Hint: derive it, no useState / useEffect: const columns = width >= BREAKPOINT ? 2 : 1;
  const columns = 1;

  // TODO 3: the card width follows the columns: "100%" for one column, "50%" for two.
  const cardWidth = "100%";

  return (
    <View>
      <Text>Width: {width}px</Text>
      <Text>Columns: {columns}</Text>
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
