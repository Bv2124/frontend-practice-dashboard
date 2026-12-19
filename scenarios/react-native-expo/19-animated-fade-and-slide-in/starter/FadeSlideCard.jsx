import { useEffect, useRef, useState } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";

export default function FadeSlideCard() {
  const [visible, setVisible] = useState(true);

  // TODO 1: keep two Animated values in refs (they must survive re-renders):
  //         const fade = useRef(new Animated.Value(0)).current;
  //         const slide = useRef(new Animated.Value(0)).current;
  const fade = 0;
  const slide = { interpolate: () => 24 };

  // TODO 2: when `visible` changes, run Animated.parallel([...]) with two Animated.timing
  //         calls (fade and slide) going to 1 when visible, 0 when hidden.
  //         Use { duration: 200, useNativeDriver: false } and stop the animation in the cleanup.
  useEffect(() => {}, [visible]);

  // TODO 3: translateY should come from slide.interpolate({ inputRange: [0, 1], outputRange: [24, 0] })
  const translateY = 24;

  return (
    <View style={styles.screen}>
      {/* TODO 4: this must be an Animated.View (a plain View ignores Animated values) */}
      <View testID="card" style={[styles.card, { opacity: fade, transform: [{ translateY }] }]}>
        <Text style={styles.title}>Welcome back</Text>
        <Text>Your order has shipped.</Text>
      </View>
      <Pressable accessibilityRole="button" onPress={() => setVisible((v) => !v)} style={styles.button}>
        <Text style={styles.buttonText}>{visible ? "Hide" : "Show"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 16 },
  card: { padding: 16, borderRadius: 8, backgroundColor: "#eef" },
  title: { fontWeight: "bold", marginBottom: 4 },
  button: { marginTop: 12, padding: 12, backgroundColor: "#336" },
  buttonText: { color: "#fff", textAlign: "center" },
});
