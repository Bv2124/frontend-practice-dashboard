// This component is finished and not part of the exercise. Do not edit it: write the tests in CartRow.test.jsx.
import { Pressable, StyleSheet, Text, View } from "react-native";

/**
 * One row of a shopping cart. This component is FINISHED: your job is to test it.
 * Props:
 *   item        { id, name, price }
 *   quantity    number
 *   onIncrement / onDecrement / onRemove   called with item.id
 *   disabled    locks every button
 */
export default function CartRow({ item, quantity, onIncrement, onDecrement, onRemove, disabled = false }) {
  const total = (item.price * quantity).toFixed(2);
  const cannotDecrease = disabled || quantity <= 1;

  return (
    <View testID={`cart-row-${item.id}`} style={styles.row}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text>{`Qty: ${quantity}`}</Text>
      </View>
      <Text testID="line-total">{`$${total}`}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Decrease ${item.name}`}
        accessibilityState={{ disabled: cannotDecrease }}
        disabled={cannotDecrease}
        onPress={() => onDecrement(item.id)}
      >
        <Text>-</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Increase ${item.name}`}
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={() => onIncrement(item.id)}
      >
        <Text>+</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Remove ${item.name}`}
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={() => onRemove(item.id)}
      >
        <Text>Remove</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12 },
  info: { flex: 1 },
  name: { fontWeight: "bold" },
});
