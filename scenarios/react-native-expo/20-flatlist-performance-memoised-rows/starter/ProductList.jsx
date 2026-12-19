import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

export const ROW_HEIGHT = 56;

// TODO 3: make these two stable list helpers (they are plain functions OUTSIDE the component):
//         keyExtractor(item) must return item.id
//         getItemLayout(_, index) must return { length: ROW_HEIGHT, offset: ROW_HEIGHT * index, index }
export const keyExtractor = () => "";
export const getItemLayout = () => ({ length: 0, offset: 0, index: 0 });

// TODO 1: wrap Row in React.memo so it skips re-rendering when its props did not change.
function Row({ item, selected, onPress, onRender }) {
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
}

export default function ProductList({ items, onRender }) {
  const [ticks, setTicks] = useState(0);
  const [selectedId, setSelectedId] = useState(null);

  // TODO 2: handlePress and renderItem are new functions on every render, so memo can never skip a row.
  //         Wrap both in useCallback. setSelectedId is already stable, so handlePress can have [] deps;
  //         renderItem depends on [selectedId, handlePress, onRender].
  const handlePress = (id) => setSelectedId(id);
  const renderItem = ({ item }) => (
    <Row item={item} selected={item.id === selectedId} onPress={handlePress} onRender={onRender} />
  );

  return (
    <View>
      <Pressable accessibilityRole="button" onPress={() => setTicks((t) => t + 1)}>
        <Text>Re-render parent</Text>
      </Pressable>
      <Text>Parent renders: {ticks}</Text>
      <Text>Selected: {selectedId ?? "none"}</Text>
      <FlatList data={items} renderItem={renderItem} keyExtractor={keyExtractor} extraData={selectedId} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { height: ROW_HEIGHT, justifyContent: "center", paddingHorizontal: 12 },
  selected: { backgroundColor: "#cde" },
});
