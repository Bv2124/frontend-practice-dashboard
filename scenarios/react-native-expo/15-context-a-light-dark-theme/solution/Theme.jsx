import { createContext, useContext, useState } from "react";
import { Pressable, StyleSheet, Text, useColorScheme, View } from "react-native";

/**
 * WHAT:  A light/dark theme for React Native: a context, a Provider that starts from the
 *        OS setting, a useTheme hook, and themed View / Text / toggle components.
 * WHY:   Theming is the classic context exercise. In RN it is extra important because
 *        there is no CSS cascade: children do NOT inherit colours from their parent.
 * HOW:
 *   1. createContext(null) and two palettes.
 *   2. ThemeProvider keeps `mode` in state, initialised from useColorScheme().
 *   3. useTheme reads the context and throws when there is no Provider.
 *   4. ThemedView / ThemedText apply the palette colours; ThemeToggle flips the mode.
 * EDGE CASES: useColorScheme() can return null; useTheme outside a Provider; style overrides.
 */
export const palettes = {
  light: { background: "#ffffff", text: "#111111" },
  dark: { background: "#121212", text: "#f5f5f5" },
};

// STEP 1: the context. null means "no Provider", so useTheme can detect it.
export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // STEP 2: start from the phone's appearance. Analogy: the house starts in the OS "day or night" scene.
  // INTERVIEW TIP: useColorScheme() returns "light" | "dark" | null, so always give a fallback.
  const scheme = useColorScheme();
  const [mode, setMode] = useState(scheme ?? "light");
  const toggle = () => setMode((m) => (m === "light" ? "dark" : "light"));

  // STEP 3: share mode, the matching colours and the toggle.
  // COMMON MISTAKE: also storing `colors` in state. Derive it from `mode`, one source of truth.
  return (
    <ThemeContext.Provider value={{ mode, colors: palettes[mode], toggle }}>{children}</ThemeContext.Provider>
  );
}

// STEP 4: a hook that fails loudly instead of returning undefined.
export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used inside ThemeProvider");
  return value;
}

// STEP 5: themed building blocks. RN has no inheritance, so each one reads the theme itself.
// The style array lets the caller still override: later entries win.
export function ThemedView({ style, ...props }) {
  const { colors } = useTheme();
  return <View style={[{ backgroundColor: colors.background }, style]} {...props} />;
}

export function ThemedText({ style, ...props }) {
  const { colors } = useTheme();
  // COMMON MISTAKE: expecting the parent View's colour to reach this Text (that is CSS, not RN).
  return <Text style={[{ color: colors.text }, style]} {...props} />;
}

// STEP 6: the switch on the wall. Pressable replaces <button>.
export function ThemeToggle() {
  const { toggle } = useTheme();
  return (
    <Pressable accessibilityRole="button" style={styles.button} onPress={toggle}>
      <ThemedText>Toggle theme</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { padding: 8 },
});
