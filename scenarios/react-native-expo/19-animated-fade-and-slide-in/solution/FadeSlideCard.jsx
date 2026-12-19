import { useEffect, useRef, useState } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";

/**
 * WHAT:  A card that fades in and slides up on mount, and animates out/in with a Hide/Show button.
 * WHY:   Animation is a standard React Native interview topic: Animated.Value in a ref,
 *        timing, parallel, interpolate and the useNativeDriver trade-off.
 * HOW:
 *   1. Keep two Animated.Value objects in useRef (fade and slide). They are not React state.
 *   2. In useEffect, run Animated.parallel of two timings toward 1 (visible) or 0 (hidden).
 *   3. interpolate the slide progress 0..1 into a translateY of 24..0 pixels.
 *   4. Render an Animated.View that reads the values in its style.
 * EDGE CASES: toggling mid-animation (the cleanup stops the old one); unmount (stop too).
 */
export default function FadeSlideCard() {
  const [visible, setVisible] = useState(true);

  // STEP 1: values live in refs. Analogy: two dimmer knobs bolted to the wall.
  // COMMON MISTAKE: `new Animated.Value(0)` in the body would be re-created on every render.
  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(0)).current;

  // STEP 2: animate whenever `visible` flips (also once on mount: it starts true).
  useEffect(() => {
    const target = visible ? 1 : 0;
    // Animated.parallel starts both timings at the same time.
    const animation = Animated.parallel([
      Animated.timing(fade, { toValue: target, duration: 200, useNativeDriver: false }),
      Animated.timing(slide, { toValue: target, duration: 200, useNativeDriver: false }),
    ]);
    animation.start();
    // INTERVIEW TIP: on a device use useNativeDriver: true for opacity and transform.
    // The animation then runs on the UI thread and ignores a busy JS thread.
    return () => animation.stop(); // a new toggle or an unmount stops the old animation
  }, [visible, fade, slide]);

  // STEP 3: interpolate maps progress 0..1 to pixels 24..0 (0 = in place, 24 = pushed down).
  const translateY = slide.interpolate({ inputRange: [0, 1], outputRange: [24, 0] });

  // STEP 4: only Animated.View reads Animated values from style.
  // COMMON MISTAKE: putting an Animated value on a plain <View />.
  return (
    <View style={styles.screen}>
      <Animated.View testID="card" style={[styles.card, { opacity: fade, transform: [{ translateY }] }]}>
        <Text style={styles.title}>Welcome back</Text>
        <Text>Your order has shipped.</Text>
      </Animated.View>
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
