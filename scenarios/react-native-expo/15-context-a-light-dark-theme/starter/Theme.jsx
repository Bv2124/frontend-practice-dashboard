import { createContext, useContext, useState } from "react";
import { Pressable, StyleSheet, Text, useColorScheme, View } from "react-native";

export const palettes = {
  light: { background: "#ffffff", text: "#111111" },
  dark: { background: "#121212", text: "#f5f5f5" },
};

// TODO 1: create the context with `createContext(null)`.
export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // TODO 2: start from the OS setting: const scheme = useColorScheme(); useState(scheme ?? "light").
  void useColorScheme;
  const [mode, setMode] = useState("light");
  const toggle = () => setMode((m) => (m === "light" ? "dark" : "light"));
  // TODO 3: wrap children in <ThemeContext.Provider value={{ mode, colors: palettes[mode], toggle }}>.
  void toggle;
  return <>{children}</>;
}

export function useTheme() {
  // TODO 4: const value = useContext(ThemeContext); throw new Error("useTheme must be used inside ThemeProvider") when it is null.
  void useContext;
  return { mode: "light", colors: palettes.light, toggle: () => {} };
}

export function ThemedView({ style, ...props }) {
  const { colors } = useTheme();
  // TODO 5: apply the theme: style={[{ backgroundColor: colors.background }, style]}
  void colors;
  return <View style={style} {...props} />;
}

export function ThemedText({ style, ...props }) {
  const { colors } = useTheme();
  // TODO 6: apply the theme: style={[{ color: colors.text }, style]}
  void colors;
  return <Text style={style} {...props} />;
}

export function ThemeToggle() {
  const { toggle } = useTheme();
  // TODO 7: call `toggle` when pressed: onPress={toggle}
  void toggle;
  return (
    <Pressable accessibilityRole="button" style={styles.button}>
      <ThemedText>Toggle theme</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { padding: 8 },
});
