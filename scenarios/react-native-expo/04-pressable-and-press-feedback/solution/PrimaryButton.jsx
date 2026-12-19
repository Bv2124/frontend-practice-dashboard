import { Pressable, StyleSheet, Text } from "react-native";

/**
 * WHAT:  A reusable button built with Pressable, with press feedback and a disabled state.
 * WHY:   "How do you handle taps in React Native?" Interviewers want Pressable, onPress
 *        (not onClick), the pressed style function and accessibility props.
 * HOW:
 *   1. Pressable wraps a Text label. onPress replaces onClick.
 *   2. accessibilityRole="button" + accessibilityState describe it to screen readers.
 *   3. style is a function of { pressed }: darker blue while the finger is down.
 *   4. disabled stops onPress and adds a faded style.
 * EDGE CASES: disabled must not fire onPress; pressed feedback must go away on release.
 *
 * Expo side: add haptics with `npx expo install expo-haptics` and call it inside onPress.
 */
export default function PrimaryButton({ title, onPress, disabled = false }) {
  return (
    <Pressable
      // STEP 1: onPress is the React Native onClick. It fires after a full tap.
      onPress={onPress}
      // STEP 2: disabled blocks every press event.
      disabled={disabled}
      // STEP 3: accessibility. Role says "button", state says "disabled".
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      // STEP 4: style as a function of `pressed`. No useState needed.
      // INTERVIEW TIP: this is the Pressable answer to TouchableOpacity's fixed fade.
      style={({ pressed }) => [styles.button, pressed && styles.pressed, disabled && styles.disabled]}
    >
      {/* COMMON MISTAKE: a string directly inside Pressable. The label must be a Text. */}
      <Text style={styles.label}>{title}</Text>
    </Pressable>
  );
}

// COMMON MISTAKE: onClick does nothing on a phone. Also avoid new code with TouchableOpacity.
const styles = StyleSheet.create({
  button: { backgroundColor: "#2563eb", paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8, alignItems: "center" },
  pressed: { backgroundColor: "#1d4ed8" },
  disabled: { opacity: 0.4 },
  label: { color: "#ffffff", fontWeight: "bold" },
});
