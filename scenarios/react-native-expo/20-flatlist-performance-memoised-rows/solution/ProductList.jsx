import { memo, useCallback, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

/**
 * WHAT:  A FlatList of products whose rows do not re-render when the parent re-renders.
 * WHY:   "Why is my list slow?" is the classic React Native performance question. The answer
 *        is memo + stable props + stable keys + getItemLayout, proven with a render counter.
 * HOW:
 *   1. keyExtractor and getItemLayout are plain functions outside the component (stable).
 *   2. Row is wrapped in React.memo and receives only primitive props plus stable callbacks.
 *   3. handlePress and renderItem use useCallback so their identity only changes when needed.
 *   4. FlatList gets extraData so it also updates when the selection changes.
 * EDGE CASES: selecting a row changes props of only two rows (old and new selected).
 */
export const ROW_HEIGHT = 56;

// STEP 1: stable helpers. Defined at module level, so they are never re-created.
// INTERVIEW TIP: getItemLayout works only for fixed-height rows. It lets the list compute
// offsets (offset = height * index) instead of measuring every row.
export const keyExtractor = (item) => item.id;
export const getItemLayout = (_, index) => ({ length: ROW_HEIGHT, offset: ROW_HEIGHT * index, index });

// STEP 2: memo skips the render when all props are === the previous ones.
// Analogy: a plate on the sushi belt is only remade if its own ingredients changed.
const Row = memo(function Row({ item, selected, onPress, onRender }) {
  onRender?.(item.id); // test spy: counts how many times this row rendered
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={() => onPress(item.id)}
      style={[styles.row, selected && styles.selected]}
    >
      <Text>{item.title}</Text>
    </Pressable>
  );
});

export default function ProductList({ items, onRender }) {
  const [ticks, setTicks] = useState(0);
  const [selectedId, setSelectedId] = useState(null);

  // STEP 3: stable callbacks.
  // COMMON MISTAKE: an inline `onPress={() => ...}` or inline renderItem is a new function
  // every render, so memo can never skip the row.
  const handlePress = useCallback((id) => setSelectedId(id), []); // setters never change: [] is safe
  const renderItem = useCallback(
    ({ item }) => <Row item={item} selected={item.id === selectedId} onPress={handlePress} onRender={onRender} />,
    [selectedId, handlePress, onRender],
  );

  // STEP 4: render. `selected` is a boolean, so only the old and the new selected row get new props.
  // INTERVIEW TIP: also mention windowSize, removeClippedSubviews and @shopify/flash-list.
  return (
    <View>
      <Pressable accessibilityRole="button" onPress={() => setTicks((t) => t + 1)}>
        <Text>Re-render parent</Text>
      </Pressable>
      <Text>Parent renders: {ticks}</Text>
      <Text>Selected: {selectedId ?? "none"}</Text>
      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        extraData={selectedId}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { height: ROW_HEIGHT, justifyContent: "center", paddingHorizontal: 12 },
  selected: { backgroundColor: "#cde" },
});
