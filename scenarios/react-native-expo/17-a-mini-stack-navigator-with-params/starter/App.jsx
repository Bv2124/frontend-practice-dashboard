import { Pressable, StyleSheet, Text, View } from "react-native";
import Navigator from "./Navigator";

// Given screens (do not edit). They only use `navigation` and `route`, exactly like
// screens in React Navigation do.
const PRODUCTS = [
  { id: 1, name: "Keyboard", price: 49 },
  { id: 2, name: "Mouse", price: 25 },
];

export function ProductList({ navigation }) {
  return (
    <View>
      {PRODUCTS.map((p) => (
        <Pressable
          key={p.id}
          accessibilityRole="button"
          style={styles.row}
          onPress={() => navigation.navigate("Detail", { id: p.id })}
        >
          <Text>{p.name}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export function ProductDetail({ navigation, route }) {
  // Params are plain data: the screen looks the product up by id.
  const product = PRODUCTS.find((p) => p.id === route.params.id);
  const other = PRODUCTS.find((p) => p.id !== product.id);
  return (
    <View>
      <Text>{`Product: ${product.name}`}</Text>
      <Text>{`Price: $${product.price}`}</Text>
      <Pressable accessibilityRole="button" style={styles.row} onPress={() => navigation.navigate("Detail", { id: other.id })}>
        <Text>{`See ${other.name}`}</Text>
      </Pressable>
    </View>
  );
}

export default function App() {
  return <Navigator screens={{ List: ProductList, Detail: ProductDetail }} initialRoute="List" />;
}

const styles = StyleSheet.create({
  row: { padding: 12, borderBottomWidth: 1, borderColor: "#ddd" },
});
